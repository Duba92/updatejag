import { supabaseAdmin } from "@backend/integrations/supabase/client.server";
import {
  getAppBaseUrl,
  isTelegramBotEnabled,
  sendTelegramMessage,
  TelegramDeliveryError,
} from "@backend/telegram/telegram-api.server";

export function stripHtmlToExcerpt(html: string, maxLength = 220): string {
  const decoded = html
    .replace(/<\/(p|div|h1|h2|h3|h4|li|blockquote)>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();

  if (!decoded) return "";
  if (decoded.length <= maxLength) return decoded;
  const sliced = decoded.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const clean = lastSpace > Math.floor(maxLength * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${clean}…`;
}

export function formatPostPublishedTelegramMessage(input: {
  postId: string;
  title: string;
  excerpt: string;
  authorName: string | null;
  publishedAt: string;
}): string {
  const postUrl = `${getAppBaseUrl()}/posts/${input.postId}`;
  const dateLabel = input.publishedAt.slice(0, 10);
  const lines = ["🆕 New JAG Update!", "", `Title: ${input.title}`];

  if (input.excerpt) {
    lines.push("", input.excerpt);
  }

  lines.push("");
  if (input.authorName) {
    lines.push(`Author: ${input.authorName}`);
  }
  lines.push(`Published: ${dateLabel}`);
  lines.push("", "Read more:", postUrl, "", "Stay connected with JAG!");
  return lines.join("\n");
}

export async function enqueuePostPublishedNotification(postId: string): Promise<{
  enqueued: boolean;
  outboxId?: string;
  reason?: string;
}> {
  const { data: post, error: postError } = await supabaseAdmin
    .from("posts")
    .select("id, title, body, status, is_sample, author_id, sample_author, created_at, updated_at")
    .eq("id", postId)
    .maybeSingle();

  if (postError) throw new Error(postError.message);
  if (!post || post.status !== "published" || post.is_sample) {
    return { enqueued: false, reason: "not_publicly_published" };
  }

  let authorName: string | null = post.sample_author ?? null;
  if (post.author_id) {
    const { data: author } = await supabaseAdmin
      .from("profiles")
      .select("full_name")
      .eq("id", post.author_id)
      .maybeSingle();
    if (author?.full_name) authorName = author.full_name;
  }

  const eventKey = `post_published:${post.id}`;
  const excerpt = stripHtmlToExcerpt(post.body);
  const publishedAt = post.updated_at || post.created_at;

  const { data: inserted, error: insertError } = await supabaseAdmin
    .from("telegram_notification_outbox")
    .insert({
      event_key: eventKey,
      event_type: "post_published",
      post_id: post.id,
      payload: {
        postId: post.id,
        title: post.title,
        excerpt,
        authorName,
        publishedAt,
      },
      status: "PENDING",
      attempt_count: 0,
      max_attempts: 5,
      next_attempt_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (insertError) {
    if (
      (insertError as { code?: string }).code === "23505" ||
      insertError.message.toLowerCase().includes("duplicate")
    ) {
      return { enqueued: false, reason: "already_enqueued" };
    }
    throw new Error(insertError.message);
  }

  return { enqueued: true, outboxId: inserted.id };
}

export async function processSingleOutboxJob(outboxId: string): Promise<{
  sentCount: number;
  failedCount: number;
  blockedCount: number;
  skippedCount: number;
}> {
  const { data: job, error: jobErr } = await supabaseAdmin
    .from("telegram_notification_outbox")
    .select("*")
    .eq("id", outboxId)
    .maybeSingle();

  if (jobErr) throw new Error(jobErr.message);
  if (!job || job.status === "COMPLETED") {
    return { sentCount: 0, failedCount: 0, blockedCount: 0, skippedCount: 0 };
  }

  if (!isTelegramBotEnabled()) {
    return { sentCount: 0, failedCount: 0, blockedCount: 0, skippedCount: 0 };
  }

  if (!job.post_id) {
    await supabaseAdmin
      .from("telegram_notification_outbox")
      .update({
        status: "COMPLETED",
        processed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", job.id);
    return { sentCount: 0, failedCount: 0, blockedCount: 0, skippedCount: 0 };
  }

  const { data: post } = await supabaseAdmin
    .from("posts")
    .select("id, title, body, status, is_sample, author_id, sample_author, created_at, updated_at")
    .eq("id", job.post_id)
    .maybeSingle();

  if (!post || post.status !== "published" || post.is_sample) {
    await supabaseAdmin
      .from("telegram_notification_outbox")
      .update({
        status: "COMPLETED",
        last_error: "Post is no longer publicly published.",
        processed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", job.id);
    return { sentCount: 0, failedCount: 0, blockedCount: 0, skippedCount: 0 };
  }

  await supabaseAdmin
    .from("telegram_notification_outbox")
    .update({ status: "PROCESSING", updated_at: new Date().toISOString() })
    .eq("id", job.id);

  let authorName: string | null =
    typeof (job.payload as { authorName?: unknown })?.authorName === "string"
      ? (job.payload as { authorName: string }).authorName || null
      : (post.sample_author ?? null);

  if (!authorName && post.author_id) {
    const { data: author } = await supabaseAdmin
      .from("profiles")
      .select("full_name")
      .eq("id", post.author_id)
      .maybeSingle();
    authorName = author?.full_name ?? null;
  }

  const text = formatPostPublishedTelegramMessage({
    postId: post.id,
    title: post.title,
    excerpt: stripHtmlToExcerpt(post.body),
    authorName,
    publishedAt: post.created_at || post.updated_at,
  });

  const { data: subscribers, error: subErr } = await supabaseAdmin
    .from("telegram_subscribers")
    .select("*")
    .eq("is_active", true)
    .eq("bot_blocked", false);

  if (subErr) throw new Error(subErr.message);

  const { data: existingDeliveries, error: delErr } = await supabaseAdmin
    .from("telegram_post_deliveries")
    .select("*")
    .eq("outbox_id", job.id);

  if (delErr) throw new Error(delErr.message);

  const doneBySubId = new Map((existingDeliveries ?? []).map((d) => [d.subscriber_id, d]));

  let sentCount = 0;
  let failedCount = 0;
  let blockedCount = 0;
  let skippedCount = 0;
  let hasRetryableError = false;
  let lastError: string | null = null;

  for (const sub of subscribers ?? []) {
    const prior = doneBySubId.get(sub.id);
    if (prior && (prior.status === "SENT" || prior.status === "BLOCKED")) {
      skippedCount += 1;
      continue;
    }

    try {
      const sent = await sendTelegramMessage({
        chatId: sub.telegram_chat_id,
        text,
      });
      sentCount += 1;

      if (prior) {
        await supabaseAdmin
          .from("telegram_post_deliveries")
          .update({
            status: "SENT",
            telegram_message_id: sent.messageId,
            error_message: null,
            sent_at: new Date().toISOString(),
          })
          .eq("id", prior.id);
      } else {
        await supabaseAdmin.from("telegram_post_deliveries").insert({
          outbox_id: job.id,
          post_id: post.id,
          subscriber_id: sub.id,
          status: "SENT",
          telegram_message_id: sent.messageId,
        });
      }
    } catch (err) {
      const deliveryErr =
        err instanceof TelegramDeliveryError
          ? err
          : new TelegramDeliveryError(err instanceof Error ? err.message : "Delivery failed");

      lastError = deliveryErr.message;

      if (deliveryErr.isBlocked) {
        blockedCount += 1;
        await supabaseAdmin
          .from("telegram_subscribers")
          .update({
            bot_blocked: true,
            is_active: false,
            updated_at: new Date().toISOString(),
          })
          .eq("id", sub.id);
      } else {
        failedCount += 1;
        if (deliveryErr.isRetryable) hasRetryableError = true;
      }

      const status = deliveryErr.isBlocked ? "BLOCKED" : "FAILED";
      if (prior) {
        await supabaseAdmin
          .from("telegram_post_deliveries")
          .update({
            status,
            error_message: deliveryErr.message,
            sent_at: new Date().toISOString(),
          })
          .eq("id", prior.id);
      } else {
        await supabaseAdmin.from("telegram_post_deliveries").insert({
          outbox_id: job.id,
          post_id: post.id,
          subscriber_id: sub.id,
          status,
          error_message: deliveryErr.message,
        });
      }
    }
  }

  const nextAttemptCount = job.attempt_count + 1;
  const now = new Date();
  const shouldRetry = failedCount > 0 && hasRetryableError && nextAttemptCount < job.max_attempts;
  const finalStatus = shouldRetry
    ? "PENDING"
    : failedCount > 0 && sentCount === 0
      ? "FAILED"
      : "COMPLETED";
  const backoffSeconds = Math.min(3600, 60 * 2 ** nextAttemptCount);

  await supabaseAdmin
    .from("telegram_notification_outbox")
    .update({
      status: finalStatus,
      attempt_count: nextAttemptCount,
      next_attempt_at: shouldRetry
        ? new Date(now.getTime() + backoffSeconds * 1000).toISOString()
        : now.toISOString(),
      last_error: lastError,
      processed_at: finalStatus === "COMPLETED" ? now.toISOString() : null,
      updated_at: now.toISOString(),
    })
    .eq("id", job.id);

  return { sentCount, failedCount, blockedCount, skippedCount };
}

export async function processPendingOutboxJobs(limit = 5): Promise<{
  processedJobs: number;
  sentCount: number;
  failedCount: number;
  blockedCount: number;
}> {
  if (!isTelegramBotEnabled()) {
    return { processedJobs: 0, sentCount: 0, failedCount: 0, blockedCount: 0 };
  }

  const nowIso = new Date().toISOString();
  const { data: pendingJobs, error } = await supabaseAdmin
    .from("telegram_notification_outbox")
    .select("id")
    .eq("status", "PENDING")
    .lte("next_attempt_at", nowIso)
    .order("created_at", { ascending: true })
    .limit(limit);

  if (error) throw new Error(error.message);

  let processedJobs = 0;
  let sentCount = 0;
  let failedCount = 0;
  let blockedCount = 0;

  for (const job of pendingJobs ?? []) {
    processedJobs += 1;
    const res = await processSingleOutboxJob(job.id);
    sentCount += res.sentCount;
    failedCount += res.failedCount;
    blockedCount += res.blockedCount;
  }

  return { processedJobs, sentCount, failedCount, blockedCount };
}
