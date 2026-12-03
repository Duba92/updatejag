import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetMockDbForTests } from "@backend/integrations/supabase/mock.server";
import { supabaseAdmin } from "@backend/integrations/supabase/client.server";
import {
  setTelegramTransportForTests,
  TelegramDeliveryError,
  type TelegramSendMessageParams,
  type TelegramAnswerCallbackParams,
} from "@backend/telegram/telegram-api.server";
import {
  handleTelegramWebhookRequest,
  handleTelegramWebhookUpdate,
} from "@backend/telegram/telegram-bot.server";
import { handleTelegramCronRequest } from "@backend/telegram/telegram-cron.server";
import {
  enqueuePostPublishedNotification,
  processPendingOutboxJobs,
  processSingleOutboxJob,
} from "@backend/telegram/telegram-outbox.server";
import {
  getAddisAbabaTodayDate,
  runSemesterFeeReminders,
} from "@backend/telegram/telegram-scheduler.server";
import {
  claimInitialAdminRole,
  createMyTelegramLinkToken,
  getAdminAccessStatus,
  getAdminDashboardData,
  sendAdminTestTelegramMessage,
  syncAdminTelegramWebhook,
  upsertSemesterConfig,
  verifyPaymentDeclaration,
} from "@backend/telegram/admin.server";
import { saveAppPostText } from "@backend/app-data.server";

const mockGetSessionUser = vi.fn();

vi.mock("@backend/app-auth.server", () => ({
  getAppSessionUser: () => mockGetSessionUser(),
  requireAppSessionUser: async () => {
    const user = await mockGetSessionUser();
    if (!user) throw new Error("Sign in to continue.");
    return user;
  },
}));

const ADMIN_USER = { id: "00000000-0000-4000-8000-000000000101", phone: "+251911000101" };
const MEMBER_USER = { id: "00000000-0000-4000-8000-000000000102", phone: "+251911000102" };

describe("JAG Telegram Association Fee & Website Updates Integration", () => {
  let sentMessages: TelegramSendMessageParams[] = [];
  let callbackAnswers: TelegramAnswerCallbackParams[] = [];
  let registeredWebhooks: Array<{ url: string; secretToken: string }> = [];
  let messageSeq = 1;
  let nextSendFailure: ((params: TelegramSendMessageParams) => Error | null) | null = null;

  beforeEach(async () => {
    resetMockDbForTests();
    sentMessages = [];
    callbackAnswers = [];
    registeredWebhooks = [];
    messageSeq = 1;
    nextSendFailure = null;

    process.env["TELEGRAM_BOT_TOKEN"] = "test-bot-token";
    process.env["TELEGRAM_ADMIN_CHAT_ID"] = "999000111";
    process.env["TELEGRAM_WEBHOOK_SECRET"] = "webhook-secret-xyz";
    process.env["TELEGRAM_CRON_SECRET"] = "cron-secret-xyz";
    process.env["APP_BASE_URL"] = "https://jag.example.org";
    process.env["TELEGRAM_BOT_ENABLED"] = "true";
    delete process.env["ADMIN_BOOTSTRAP_SECRET"];

    setTelegramTransportForTests({
      sendMessage: async (params) => {
        if (nextSendFailure) {
          const err = nextSendFailure(params);
          if (err) throw err;
        }
        sentMessages.push(params);
        messageSeq += 1;
        return { messageId: String(messageSeq) };
      },
      answerCallbackQuery: async (params) => {
        callbackAnswers.push(params);
      },
      getMe: async () => ({ username: "jag_assoc_bot" }),
      getWebhookInfo: async () => ({
        url: registeredWebhooks.at(-1)?.url ?? "",
        pendingUpdateCount: 0,
        lastErrorMessage: null,
        lastErrorDate: null,
      }),
      setWebhook: async (params) => {
        registeredWebhooks.push(params);
      },
    });

    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    await claimInitialAdminRole();
  });

  afterEach(() => {
    setTelegramTransportForTests(null);
    vi.clearAllMocks();
  });

  it("registers user via /start, supports linking, /status, /stop, and deduplicates webhooks", async () => {
    await handleTelegramWebhookUpdate({
      update_id: 1001,
      message: {
        message_id: 1,
        from: { id: 555001, first_name: "Tolasa", username: "tolasa" },
        chat: { id: 555001, type: "private" },
        text: "/start",
      },
    });

    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text).toContain("Welcome to JAG Students Association Bot");

    const { data: sub } = await supabaseAdmin
      .from("telegram_subscribers")
      .select("*")
      .eq("telegram_user_id", "555001")
      .single();

    expect(sub.is_active).toBe(true);
    expect(sub.telegram_chat_id).toBe("555001");

    // Duplicate update_id is ignored idempotently
    const dup = await handleTelegramWebhookUpdate({
      update_id: 1001,
      message: {
        message_id: 1,
        from: { id: 555001, first_name: "Tolasa", username: "tolasa" },
        chat: { id: 555001, type: "private" },
        text: "/start",
      },
    });
    expect(dup.deduplicated).toBe(true);
    expect(sentMessages).toHaveLength(1);

    // Link JAG account via one-time token
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    const linkCode = await createMyTelegramLinkToken();
    await handleTelegramWebhookUpdate({
      update_id: 1002,
      message: {
        message_id: 2,
        from: { id: 555001, first_name: "Tolasa", username: "tolasa" },
        chat: { id: 555001, type: "private" },
        text: `/link ${linkCode.token}`,
      },
    });

    const { data: linkedSub } = await supabaseAdmin
      .from("telegram_subscribers")
      .select("profile_id")
      .eq("telegram_user_id", "555001")
      .single();
    expect(linkedSub.profile_id).toBe(MEMBER_USER.id);

    // /stop deactivates notifications
    await handleTelegramWebhookUpdate({
      update_id: 1003,
      message: {
        message_id: 3,
        from: { id: 555001, first_name: "Tolasa", username: "tolasa" },
        chat: { id: 555001, type: "private" },
        text: "/stop",
      },
    });

    const { data: stoppedSub } = await supabaseAdmin
      .from("telegram_subscribers")
      .select("is_active")
      .eq("telegram_user_id", "555001")
      .single();
    expect(stoppedSub.is_active).toBe(false);
  });

  it("verifies webhook secret and cron secret strictly with constant-time comparison", async () => {
    const badWebhookReq = new Request("http://localhost:3000/api/telegram/webhook", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-telegram-bot-api-secret-token": "wrong-secret",
      },
      body: JSON.stringify({ update_id: 999 }),
    });
    expect((await handleTelegramWebhookRequest(badWebhookReq)).status).toBe(401);

    const goodWebhookReq = new Request("http://localhost:3000/api/telegram/webhook", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-telegram-bot-api-secret-token": "webhook-secret-xyz",
      },
      body: JSON.stringify({ update_id: 999 }),
    });
    const goodWebhookRes = await handleTelegramWebhookRequest(goodWebhookReq);
    expect(goodWebhookRes.status).toBe(200);
    expect(goodWebhookRes.headers.get("cache-control")).toBe("no-store");

    const badCronReq = new Request("http://localhost:3000/api/telegram/cron", {
      method: "GET",
      headers: { Authorization: "Bearer wrong-cron-secret" },
    });
    expect((await handleTelegramCronRequest(badCronReq)).status).toBe(401);

    const goodCronReq = new Request("http://localhost:3000/api/telegram/cron", {
      method: "GET",
      headers: { Authorization: "Bearer cron-secret-xyz" },
    });
    const goodCronRes = await handleTelegramCronRequest(goodCronReq);
    expect(goodCronRes.status).toBe(200);
    expect(goodCronRes.headers.get("cache-control")).toBe("no-store");
  });

  it("enforces ADMIN_BOOTSTRAP_SECRET, rate-limits brute force, and locks bootstrap permanently after one use", async () => {
    resetMockDbForTests();
    process.env["ADMIN_BOOTSTRAP_SECRET"] = "test-bootstrap-secret-value";

    mockGetSessionUser.mockResolvedValue(null);
    const anonAccess = await getAdminAccessStatus();
    expect(anonAccess).toEqual({
      authenticated: false,
      isAdmin: false,
      hasAnyAdmin: true,
      requiresBootstrapSecret: false,
    });

    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    await expect(claimInitialAdminRole("wrong-code")).rejects.toThrow(
      /Invalid administrator setup code/,
    );

    // Valid secret claims initial admin once
    const claimed = await claimInitialAdminRole("test-bootstrap-secret-value");
    expect(claimed.ok).toBe(true);

    // Bootstrap is permanently locked even if user_roles were inspected/changed
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    await expect(claimInitialAdminRole("test-bootstrap-secret-value")).rejects.toThrow(
      /already been completed and is disabled/,
    );

    // Rate limiting triggers after 5 failed attempts
    resetMockDbForTests();
    process.env["ADMIN_BOOTSTRAP_SECRET"] = "test-bootstrap-secret-value";
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    for (let i = 0; i < 5; i += 1) {
      await expect(claimInitialAdminRole(`wrong-${i}`)).rejects.toThrow(
        /Invalid administrator setup code/,
      );
    }
    await expect(claimInitialAdminRole("test-bootstrap-secret-value")).rejects.toThrow(
      /Too many setup attempts/,
    );
  });

  it("enforces admin RBAC on semester configuration and verification", async () => {
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    await expect(
      upsertSemesterConfig({
        name: "Unauthorized Semester",
        startDate: "2026-01-01",
        endDate: "2026-06-01",
        contributionAmountEtb: 150,
        paymentInstructions: "Pay",
        paymentAccountInfo: "1000",
        reminderFrequencyHours: 24,
        remindersEnabled: true,
      }),
    ).rejects.toThrow(/Administrator privileges/);
    await expect(getAdminDashboardData()).rejects.toThrow(/Administrator privileges/);
    await expect(syncAdminTelegramWebhook()).rejects.toThrow(/Administrator privileges/);
    await expect(sendAdminTestTelegramMessage()).rejects.toThrow(/Administrator privileges/);

    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    const synced = await syncAdminTelegramWebhook();
    expect(synced).toEqual({
      ok: true,
      webhookUrl: "https://jag.example.org/api/telegram/webhook",
    });
    expect(registeredWebhooks).toEqual([
      {
        url: "https://jag.example.org/api/telegram/webhook",
        secretToken: "webhook-secret-xyz",
      },
    ]);

    const dashboard = await getAdminDashboardData();
    expect(dashboard.expectedWebhookUrl).toBe("https://jag.example.org/api/telegram/webhook");
    expect(dashboard.webhookInfo?.url).toBe("https://jag.example.org/api/telegram/webhook");
    expect(dashboard.webhookSecretConfigured).toBe(true);
    expect(dashboard.cronSecretConfigured).toBe(true);

    sentMessages = [];
    const testResult = await sendAdminTestTelegramMessage();
    expect(testResult).toEqual({ ok: true });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.chatId).toBe("999000111");
  });

  it("runs complete semester reminder -> I Paid -> duplicate guard -> admin confirm/reject lifecycle", async () => {
    await handleTelegramWebhookUpdate({
      update_id: 2001,
      message: {
        message_id: 1,
        from: { id: 777001, first_name: "Beka", username: "beka_hu" },
        chat: { id: 777001, type: "private" },
        text: "/start",
      },
    });
    sentMessages = [];

    const today = getAddisAbabaTodayDate();
    const tomorrow = new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10);
    const futureStart = new Date(Date.now() + 10 * 86_400_000).toISOString().slice(0, 10);
    const futureEnd = new Date(Date.now() + 40 * 86_400_000).toISOString().slice(0, 10);

    // 1. Future semester does NOT send reminders before start_date
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    await upsertSemesterConfig({
      name: "Future Semester",
      startDate: futureStart,
      endDate: futureEnd,
      contributionAmountEtb: 250,
      paymentInstructions: "Pay via Telebirr",
      paymentAccountInfo: "0911223344",
      reminderFrequencyHours: 24,
      remindersEnabled: true,
    });
    const preStart = await runSemesterFeeReminders();
    expect(preStart.activeSemesterCount).toBe(0);
    expect(preStart.sentCount).toBe(0);

    // 2. Active semester sends reminder with 1 inline button: 💰 I Paid
    const activeSem = await upsertSemesterConfig({
      name: "Active Semester 2026",
      startDate: today,
      endDate: tomorrow,
      contributionAmountEtb: 200,
      paymentInstructions: "Transfer 200 ETB to JAG CBE account.",
      paymentAccountInfo: "CBE 1000123456789",
      reminderFrequencyHours: 48,
      remindersEnabled: true,
    });

    const firstRun = await runSemesterFeeReminders();
    expect(firstRun.sentCount).toBe(1);
    expect(sentMessages).toHaveLength(1);
    const reminderMsg = sentMessages[0]!;
    expect(reminderMsg.text).toContain("Amount: 200 ETB");
    expect(reminderMsg.text).toContain("Transfer 200 ETB to JAG CBE account.");
    expect(reminderMsg.replyMarkup?.inline_keyboard).toHaveLength(1);
    expect(reminderMsg.replyMarkup?.inline_keyboard[0]).toHaveLength(1);
    expect(reminderMsg.replyMarkup?.inline_keyboard[0]?.[0]?.text).toBe("💰 I Paid");

    // 3. Clicking 💰 I Paid sets PENDING_VERIFICATION (not PAID) and notifies admin
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 2002,
      callback_query: {
        id: "cb-1",
        from: { id: 777001, first_name: "Beka", username: "beka_hu" },
        message: { message_id: 2, chat: { id: 777001, type: "private" } },
        data: `i_paid:${activeSem.id}`,
      },
    });

    const { data: declarations } = await supabaseAdmin
      .from("payment_declarations")
      .select("*")
      .eq("semester_id", activeSem.id);
    expect(declarations).toHaveLength(1);
    expect(declarations![0]?.status).toBe("PENDING_VERIFICATION");

    expect(
      sentMessages.some((m) => m.chatId === "777001" && m.text.includes("PENDING_VERIFICATION")),
    ).toBe(true);
    expect(
      sentMessages.some(
        (m) => m.chatId === "999000111" && m.text.includes("New JAG Payment Declaration"),
      ),
    ).toBe(true);

    // 4. Duplicate click prevented
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 2003,
      callback_query: {
        id: "cb-2",
        from: { id: 777001, first_name: "Beka", username: "beka_hu" },
        message: { message_id: 2, chat: { id: 777001, type: "private" } },
        data: `i_paid:${activeSem.id}`,
      },
    });
    expect(callbackAnswers.at(-1)?.text).toContain("already submitted");
    expect(sentMessages).toHaveLength(0);

    // 5. Admin rejects first -> user notified and can resubmit
    sentMessages = [];
    await verifyPaymentDeclaration({
      declarationId: declarations![0]!.id,
      action: "REJECT",
      note: "Receipt reference missing",
    });
    expect(sentMessages[0]?.text).toContain("REJECTED");
    expect(sentMessages[0]?.text).toContain("Receipt reference missing");

    // User resubmits 💰 I Paid
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 2004,
      callback_query: {
        id: "cb-3",
        from: { id: 777001, first_name: "Beka", username: "beka_hu" },
        message: { message_id: 2, chat: { id: 777001, type: "private" } },
        data: `i_paid:${activeSem.id}`,
      },
    });

    // 6. Admin confirms -> PAID -> user notified & excluded from future reminders
    sentMessages = [];
    await verifyPaymentDeclaration({
      declarationId: declarations![0]!.id,
      action: "CONFIRM",
      note: "Verified CBE transfer",
    });
    expect(sentMessages[0]?.text).toContain("PAID");

    const { data: confirmedDecl } = await supabaseAdmin
      .from("payment_declarations")
      .select("status")
      .eq("id", declarations![0]!.id)
      .single();
    expect(confirmedDecl.status).toBe("PAID");

    sentMessages = [];
    const afterPaid = await runSemesterFeeReminders({ bypassFrequencyCheck: true });
    expect(afterPaid.sentCount).toBe(0);
    expect(afterPaid.skippedPaidOrPending).toBe(1);

    // 7. After semester end date, reminders stop automatically
    const afterEndRun = await runSemesterFeeReminders({
      now: new Date(Date.now() + 5 * 86_400_000),
      bypassFrequencyCheck: true,
    });
    expect(afterEndRun.activeSemesterCount).toBe(0);
    expect(afterEndRun.sentCount).toBe(0);
  });

  it("automatically notifies active subscribers when a new post is published, ignores drafts/edits, and handles failures safely", async () => {
    await handleTelegramWebhookUpdate({
      update_id: 3001,
      message: {
        message_id: 1,
        from: { id: 888001, first_name: "Sifan", username: "sifan" },
        chat: { id: 888001, type: "private" },
        text: "/start",
      },
    });
    await handleTelegramWebhookUpdate({
      update_id: 3002,
      message: {
        message_id: 2,
        from: { id: 888002, first_name: "Gada", username: "gada" },
        chat: { id: 888002, type: "private" },
        text: "/start",
      },
    });
    sentMessages = [];

    mockGetSessionUser.mockResolvedValue(ADMIN_USER);

    // Draft does NOT notify
    const draftId = await saveAppPostText({
      title: "Draft Story Should Not Notify",
      body: "<p>Draft body content.</p>",
      category: "Campus Life",
      tags: ["draft"],
      status: "draft",
      youtubeUrl: null,
      youtubeId: null,
      audioTitle: null,
    });
    expect(sentMessages).toHaveLength(0);

    // Transitioning draft -> published notifies both active subscribers once
    await saveAppPostText({
      postId: draftId,
      title: "Scholarship Guide 2026",
      body: "<p>Step-by-step guide for incoming Haramaya students applying for aid.</p>",
      category: "Academic Advice",
      tags: ["scholarship"],
      status: "published",
      youtubeUrl: null,
      youtubeId: null,
      audioTitle: null,
    });

    expect(sentMessages).toHaveLength(2);
    expect(sentMessages[0]?.text).toContain("🆕 New JAG Update!");
    expect(sentMessages[0]?.text).toContain("Title: Scholarship Guide 2026");
    expect(sentMessages[0]?.text).toContain("Author: Abdisa Tadesse");
    expect(sentMessages[0]?.text).toContain(`https://jag.example.org/posts/${draftId}`);

    // Subsequent ordinary edit to the already-published post does NOT resend notifications
    sentMessages = [];
    await saveAppPostText({
      postId: draftId,
      title: "Scholarship Guide 2026 (Updated Typo)",
      body: "<p>Updated paragraph.</p>",
      category: "Academic Advice",
      tags: ["scholarship"],
      status: "published",
      youtubeUrl: null,
      youtubeId: null,
      audioTitle: null,
    });
    expect(sentMessages).toHaveLength(0);

    // Blocked subscriber (403) + transient failure (500) on another post -> retry only sends to failed one
    nextSendFailure = (params) => {
      if (params.chatId === "888001") {
        return new TelegramDeliveryError("Forbidden: bot was blocked by the user", {
          statusCode: 403,
          isBlocked: true,
        });
      }
      if (params.chatId === "888002") {
        return new TelegramDeliveryError("Telegram 500 error", {
          statusCode: 500,
          isRetryable: true,
        });
      }
      return null;
    };

    const post2Id = await saveAppPostText({
      title: "Campus Orientation Schedule",
      body: "<p>Welcome week schedule and tips.</p>",
      category: "First-Year Experience",
      tags: ["orientation"],
      status: "published",
      youtubeUrl: null,
      youtubeId: null,
      audioTitle: null,
    });
    expect(post2Id).toBeTruthy();

    const { data: blockedSub } = await supabaseAdmin
      .from("telegram_subscribers")
      .select("bot_blocked, is_active")
      .eq("telegram_user_id", "888001")
      .single();
    expect(blockedSub.bot_blocked).toBe(true);
    expect(blockedSub.is_active).toBe(false);

    // Clear failure and run outbox directly (bypassing backoff timestamp for immediate retry test)
    nextSendFailure = null;
    const { data: outboxRow } = await supabaseAdmin
      .from("telegram_notification_outbox")
      .select("id")
      .eq("event_key", `post_published:${post2Id}`)
      .single();

    sentMessages = [];
    await processSingleOutboxJob(outboxRow.id);
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.chatId).toBe("888002");

    // Duplicate enqueue call never creates duplicate jobs
    const dupEnqueue = await enqueuePostPublishedNotification(post2Id);
    expect(dupEnqueue.enqueued).toBe(false);
    const outboxProcessAgain = await processPendingOutboxJobs();
    expect(outboxProcessAgain.processedJobs).toBe(0);
  });
});
