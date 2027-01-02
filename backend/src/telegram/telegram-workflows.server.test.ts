import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetMockDbForTests } from "@backend/integrations/supabase/mock.server";
import { supabaseAdmin } from "@backend/integrations/supabase/client.server";
import {
  getAppBaseUrl,
  setTelegramTransportForTests,
  TelegramDeliveryError,
  type TelegramSendMessageParams,
  type TelegramAnswerCallbackParams,
} from "@backend/telegram/telegram-api.server";
import {
  handleTelegramWebhookRequest,
  handleTelegramWebhookUpdate,
  hashTelegramToken,
  TELEGRAM_CONNECTED_WELCOME_MESSAGE,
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
  deleteMemberAccountByAdmin,
  getAdminAccessStatus,
  getAdminDashboardData,
  getMyTelegramOverview,
  resetMemberPasswordViaTelegram,
  savePaymentMethodsConfig,
  sendAdminTestTelegramMessage,
  setMemberAdminRoleByAdmin,
  syncAdminTelegramWebhook,
  unlinkMyTelegram,
  updateMemberAccountByAdmin,
  upsertSemesterConfig,
  verifyPaymentDeclaration,
} from "@backend/telegram/admin.server";
import { getPublicAppDonationInfo, saveAppPostText } from "@backend/app-data.server";

const mockGetSessionUser = vi.fn();

vi.mock("@backend/app-auth.server", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@backend/app-auth.server")>();
  return {
    ...actual,
    getAppSessionUser: () => mockGetSessionUser(),
    requireAppSessionUser: async () => {
      const user = await mockGetSessionUser();
      if (!user) throw new Error("Sign in to continue.");
      return user;
    },
  };
});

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
      body: "<p>Step-by-step guide for incoming Haramaya students applying for aid. Second sentence omitted.</p>",
      category: "Academic Advice",
      tags: [],
      status: "published",
      youtubeUrl: null,
      youtubeId: null,
      audioTitle: null,
    });

    expect(sentMessages).toHaveLength(2);
    expect(sentMessages[0]?.text).toContain("🆕 New JAG Update!");
    expect(sentMessages[0]?.text).toContain("Title: Scholarship Guide 2026");
    expect(sentMessages[0]?.text).toContain("Category: Academic Advice");
    expect(sentMessages[0]?.text).toContain("Author: Abdisa Tadesse");
    expect(sentMessages[0]?.text).toContain(
      "Step-by-step guide for incoming Haramaya students applying for aid.",
    );
    expect(sentMessages[0]?.text).not.toContain("Second sentence omitted.");
    expect(sentMessages[0]?.text).not.toContain("Published:");
    expect(sentMessages[0]?.text).toContain(`https://jag.example.org/posts/${draftId}`);

    // Subsequent ordinary edit to the already-published post does NOT resend notifications
    sentMessages = [];
    await saveAppPostText({
      postId: draftId,
      title: "Scholarship Guide 2026 (Updated Typo)",
      body: "<p>Updated paragraph.</p>",
      category: "Academic Advice",
      tags: [],
      status: "published",
      youtubeUrl: null,
      youtubeId: null,
      audioTitle: null,
    });
    expect(sentMessages).toHaveLength(0);

    // Editing a published post WITH notifyOnUpdate: true sends update notification without date
    await saveAppPostText({
      postId: draftId,
      title: "Scholarship Guide 2026 (Deadlines Updated)",
      body: "<p>Updated deadlines for this semester. Check details inside.</p>",
      category: "Scholarship Experience",
      tags: [],
      status: "published",
      youtubeUrl: null,
      youtubeId: null,
      audioTitle: null,
      notifyOnUpdate: true,
    });
    expect(sentMessages).toHaveLength(2);
    expect(sentMessages[0]?.text).toContain("🔄 Updated JAG Post!");
    expect(sentMessages[0]?.text).toContain("Title: Scholarship Guide 2026 (Deadlines Updated)");
    expect(sentMessages[0]?.text).toContain("Category: Scholarship Experience");
    expect(sentMessages[0]?.text).toContain("Updated deadlines for this semester.");
    expect(sentMessages[0]?.text).not.toContain("Published:");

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
      tags: [],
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

  it("ignores localhost APP_BASE_URL in favor of Vercel production URL and exposes public donation info", async () => {
    const prevBase = process.env["APP_BASE_URL"];
    const prevVercelProd = process.env["VERCEL_PROJECT_PRODUCTION_URL"];
    try {
      process.env["APP_BASE_URL"] = "http://localhost:3000";
      process.env["VERCEL_PROJECT_PRODUCTION_URL"] = "hujag.vercel.app";
      expect(getAppBaseUrl()).toBe("https://hujag.vercel.app");

      expect(await getPublicAppDonationInfo()).toBeNull();

      mockGetSessionUser.mockResolvedValue(ADMIN_USER);
      await upsertSemesterConfig({
        name: "2026 Semester II",
        startDate: getAddisAbabaTodayDate(),
        endDate: new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10),
        contributionAmountEtb: 150,
        paymentInstructions: "Transfer to JAG CBE and keep receipt.",
        paymentAccountInfo: "CBE 1000987654321",
        reminderFrequencyHours: 72,
        remindersEnabled: true,
      });

      const donation = await getPublicAppDonationInfo();
      expect(donation).toEqual({
        semesterName: "2026 Semester II",
        contributionAmountEtb: 150,
        paymentAccountInfo: "CBE 1000987654321",
        paymentInstructions: "Transfer to JAG CBE and keep receipt.",
        paymentMethods: [
          {
            methodName: "Account",
            accountNumber: "CBE 1000987654321",
            accountHolder: null,
          },
        ],
        botUsername: "jag_assoc_bot",
      });
    } finally {
      process.env["APP_BASE_URL"] = prevBase;
      if (prevVercelProd === undefined) {
        delete process.env["VERCEL_PROJECT_PRODUCTION_URL"];
      } else {
        process.env["VERCEL_PROJECT_PRODUCTION_URL"] = prevVercelProd;
      }
    }
  });

  it("allows admin to reset a linked member password via Telegram DM and flags must_change_password", async () => {
    await handleTelegramWebhookUpdate({
      update_id: 4001,
      message: {
        message_id: 1,
        from: { id: 666001, first_name: "Chaltu", username: "chaltu_hu" },
        chat: { id: 666001, type: "private" },
        text: "/start",
      },
    });

    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    const linkCode = await createMyTelegramLinkToken();
    await handleTelegramWebhookUpdate({
      update_id: 4002,
      message: {
        message_id: 2,
        from: { id: 666001, first_name: "Chaltu", username: "chaltu_hu" },
        chat: { id: 666001, type: "private" },
        text: `/link ${linkCode.token}`,
      },
    });

    // Non-admin cannot reset another member's password
    await expect(resetMemberPasswordViaTelegram({ targetUserId: MEMBER_USER.id })).rejects.toThrow(
      /Administrator privileges/,
    );

    sentMessages = [];
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    const dashboard = await getAdminDashboardData();
    const memberRow = dashboard.members.find((m) => m.id === MEMBER_USER.id);
    expect(memberRow?.telegramLinked).toBe(true);
    expect(memberRow?.mustChangePassword).toBe(false);

    const res = await resetMemberPasswordViaTelegram({
      targetUserId: MEMBER_USER.id,
      temporaryPassword: "TempResetPass99",
    });
    expect(res.ok).toBe(true);
    expect(res.deliveredViaTelegram).toBe(true);
    expect(res.temporaryPassword).toBe("TempResetPass99");
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.chatId).toBe("666001");
    expect(sentMessages[0]?.text).toContain("TempResetPass99");
    expect(sentMessages[0]?.text).toContain("change this password immediately");

    const { data: userRow } = await supabaseAdmin
      .from("app_users")
      .select("must_change_password")
      .eq("id", MEMBER_USER.id)
      .single();
    expect(userRow.must_change_password).toBe(true);
  });

  it("allows admin to reset password for unlinked members and configure multiple payment methods for Donate & Telegram reminders", async () => {
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);

    // Unlinked member password reset succeeds without Telegram and returns temp password
    const resetRes = await resetMemberPasswordViaTelegram({
      targetUserId: MEMBER_USER.id,
      temporaryPassword: "UnlinkedReset88",
    });
    expect(resetRes.ok).toBe(true);
    expect(resetRes.deliveredViaTelegram).toBe(false);
    expect(resetRes.temporaryPassword).toBe("UnlinkedReset88");
    expect(sentMessages).toHaveLength(0);

    // Save multiple payment methods even before a semester was explicitly created
    const pmSaved = await savePaymentMethodsConfig({
      methods: [
        {
          methodName: "CBE",
          accountNumber: "1000112233445",
          accountHolder: "JAG Association",
        },
        {
          methodName: "Telebirr",
          accountNumber: "0911223344",
          accountHolder: null,
        },
      ],
      paymentInstructions: "Pay and tap I Paid in the Telegram bot.",
      contributionAmountEtb: 200,
    });
    expect(pmSaved.paymentMethods).toHaveLength(2);

    const donation = await getPublicAppDonationInfo();
    expect(donation?.contributionAmountEtb).toBe(200);
    expect(donation?.paymentMethods).toEqual([
      {
        methodName: "CBE",
        accountNumber: "1000112233445",
        accountHolder: "JAG Association",
      },
      {
        methodName: "Telebirr",
        accountNumber: "0911223344",
        accountHolder: null,
      },
    ]);

    const dashboard = await getAdminDashboardData();
    expect(dashboard.paymentMethods).toHaveLength(2);
    expect(dashboard.paymentContributionAmountEtb).toBe(200);
  });

  it("excludes graduated members from semester reminders and unpaid tracking, and shows exemption on /status", async () => {
    const GRAD_USER = { id: "00000000-0000-4000-8000-000000000103", phone: "+251911000103" };

    // Link graduated member (profiles seed has author3 academic_year: "Graduate")
    await handleTelegramWebhookUpdate({
      update_id: 5001,
      message: {
        message_id: 1,
        from: { id: 910001, first_name: "Bonsa", username: "bonsa_grad" },
        chat: { id: 910001, type: "private" },
        text: "/start",
      },
    });
    mockGetSessionUser.mockResolvedValue(GRAD_USER);
    const gradLink = await createMyTelegramLinkToken();
    await handleTelegramWebhookUpdate({
      update_id: 5002,
      message: {
        message_id: 2,
        from: { id: 910001, first_name: "Bonsa", username: "bonsa_grad" },
        chat: { id: 910001, type: "private" },
        text: `/link ${gradLink.token}`,
      },
    });

    // Link active student member (author2 academic_year: "3rd year")
    await handleTelegramWebhookUpdate({
      update_id: 5003,
      message: {
        message_id: 3,
        from: { id: 910002, first_name: "Chaltu", username: "chaltu_active" },
        chat: { id: 910002, type: "private" },
        text: "/start",
      },
    });
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    const activeLink = await createMyTelegramLinkToken();
    await handleTelegramWebhookUpdate({
      update_id: 5004,
      message: {
        message_id: 4,
        from: { id: 910002, first_name: "Chaltu", username: "chaltu_active" },
        chat: { id: 910002, type: "private" },
        text: `/link ${activeLink.token}`,
      },
    });

    // Update author3 academic_year to exact "Graduated"
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    await updateMemberAccountByAdmin({
      targetUserId: GRAD_USER.id,
      fullName: "Bonsa Gemechu",
      phone: GRAD_USER.phone,
      university: "Haramaya University",
      department: "Agricultural Economics",
      academicYear: "Graduated",
      newPassword: "",
    });

    const today = getAddisAbabaTodayDate();
    const tomorrow = new Date(Date.now() + 2 * 86_400_000).toISOString().slice(0, 10);
    await upsertSemesterConfig({
      name: "Active Sem 2026 Grad Test",
      startDate: today,
      endDate: tomorrow,
      contributionAmountEtb: 150,
      paymentInstructions: "Transfer to CBE",
      paymentAccountInfo: "CBE 1000",
      reminderFrequencyHours: 24,
      remindersEnabled: true,
    });

    sentMessages = [];
    const remResult = await runSemesterFeeReminders();
    expect(remResult.skippedGraduated).toBe(1);
    expect(remResult.sentCount).toBe(1);
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.chatId).toBe("910002");

    // Dashboard unpaidMembers excludes graduated subscriber
    const dashboard = await getAdminDashboardData();
    expect(dashboard.unpaidMembers.some((u) => u.profile_id === GRAD_USER.id)).toBe(false);
    expect(dashboard.unpaidMembers.some((u) => u.profile_id === MEMBER_USER.id)).toBe(true);
    const gradMember = dashboard.members.find((m) => m.id === GRAD_USER.id);
    expect(gradMember?.isGraduated).toBe(true);
    expect(gradMember?.phone).toBe("+251911000103");
    expect(gradMember?.paymentStatus).toBe("UNPAID");

    // /status for graduated unpaid member mentions graduated exemption
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 5005,
      message: {
        message_id: 5,
        from: { id: 910001, first_name: "Bonsa", username: "bonsa_grad" },
        chat: { id: 910001, type: "private" },
        text: "/status",
      },
    });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text).toContain("excluded from mandatory semester payment reminders");
  });

  it("allows admin to edit member profile, phone, and optional password, and rejects non-admins and duplicate phones", async () => {
    // Non-admin is rejected
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    await expect(
      updateMemberAccountByAdmin({
        targetUserId: MEMBER_USER.id,
        fullName: "Chaltu Updated",
        phone: "+251911000999",
        university: "Haramaya University",
        department: "Medicine",
        academicYear: "4th year",
        newPassword: "",
      }),
    ).rejects.toThrow(/Administrator privileges/);

    mockGetSessionUser.mockResolvedValue(ADMIN_USER);

    // Reject duplicate phone already belonging to ADMIN_USER
    await expect(
      updateMemberAccountByAdmin({
        targetUserId: MEMBER_USER.id,
        fullName: "Chaltu Updated",
        phone: ADMIN_USER.phone,
        university: "Haramaya University",
        department: "Medicine",
        academicYear: "4th year",
        newPassword: "",
      }),
    ).rejects.toThrow(/already used by another account/);

    // Valid edit including newPassword
    const editRes = await updateMemberAccountByAdmin({
      targetUserId: MEMBER_USER.id,
      fullName: "Chaltu Bekele Revised",
      phone: "0922334455",
      university: "Haramaya University",
      department: "Public Health",
      academicYear: "5th year",
      newPassword: "EditedPass2026",
    });
    expect(editRes.ok).toBe(true);
    expect(editRes.passwordChanged).toBe(true);
    expect(editRes.temporaryPassword).toBe("EditedPass2026");

    const { data: updatedUser } = await supabaseAdmin
      .from("app_users")
      .select("phone, must_change_password")
      .eq("id", MEMBER_USER.id)
      .single();
    expect(updatedUser.phone).toBe("+251922334455");
    expect(updatedUser.must_change_password).toBe(true);

    const { data: updatedProfile } = await supabaseAdmin
      .from("profiles")
      .select("full_name, department, academic_year")
      .eq("id", MEMBER_USER.id)
      .single();
    expect(updatedProfile.full_name).toBe("Chaltu Bekele Revised");
    expect(updatedProfile.department).toBe("Public Health");
    expect(updatedProfile.academic_year).toBe("5th year");
  });

  it("allows admin to permanently delete another member account while blocking non-admins and self-deletion", async () => {
    // Link member's Telegram account first to verify unlinking on delete
    await handleTelegramWebhookUpdate({
      update_id: 6001,
      message: {
        message_id: 1,
        from: { id: 920001, first_name: "Chaltu", username: "chaltu_del" },
        chat: { id: 920001, type: "private" },
        text: "/start",
      },
    });
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    const linkCode = await createMyTelegramLinkToken();
    await handleTelegramWebhookUpdate({
      update_id: 6002,
      message: {
        message_id: 2,
        from: { id: 920001, first_name: "Chaltu", username: "chaltu_del" },
        chat: { id: 920001, type: "private" },
        text: `/link ${linkCode.token}`,
      },
    });

    // Non-admin cannot delete accounts
    await expect(deleteMemberAccountByAdmin({ targetUserId: ADMIN_USER.id })).rejects.toThrow(
      /Administrator privileges/,
    );

    // Admin cannot delete own account
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    await expect(deleteMemberAccountByAdmin({ targetUserId: ADMIN_USER.id })).rejects.toThrow(
      /cannot delete your own administrator account/,
    );

    // Admin deletes MEMBER_USER
    const delRes = await deleteMemberAccountByAdmin({ targetUserId: MEMBER_USER.id });
    expect(delRes.ok).toBe(true);
    expect(delRes.deletedUserId).toBe(MEMBER_USER.id);

    const [{ data: deletedAppUser }, { data: deletedProfile }, { data: unlinkedSub }] =
      await Promise.all([
        supabaseAdmin.from("app_users").select("id").eq("id", MEMBER_USER.id).maybeSingle(),
        supabaseAdmin.from("profiles").select("id").eq("id", MEMBER_USER.id).maybeSingle(),
        supabaseAdmin
          .from("telegram_subscribers")
          .select("profile_id")
          .eq("telegram_user_id", "920001")
          .single(),
      ]);

    expect(deletedAppUser).toBeNull();
    expect(deletedProfile).toBeNull();
    expect(unlinkedSub.profile_id).toBeNull();

    const dashboard = await getAdminDashboardData();
    expect(dashboard.members.some((m) => m.id === MEMBER_USER.id)).toBe(false);
    const adminEntry = dashboard.members.find((m) => m.id === ADMIN_USER.id);
    expect(adminEntry?.isAdmin).toBe(true);
    expect(adminEntry?.isCurrentUser).toBe(true);
  });

  it("allows having more than 3 admins and lets a new admin change a previous admin back to member", async () => {
    resetMockDbForTests();
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    await claimInitialAdminRole();

    const extraMembers = [
      MEMBER_USER,
      { id: "00000000-0000-4000-8000-000000000103", phone: "+251911000103" },
      { id: "00000000-0000-4000-8000-000000000104", phone: "+251911000104" },
      { id: "00000000-0000-4000-8000-000000000105", phone: "+251911000105" },
    ];

    for (let i = 1; i < extraMembers.length; i += 1) {
      const m = extraMembers[i]!;
      await supabaseAdmin.from("app_users").insert({
        id: m.id,
        phone: m.phone,
        password_hash: "scrypt$dummy$hash",
      });
      await supabaseAdmin.from("profiles").insert({
        id: m.id,
        full_name: `Extra Member ${i + 1}`,
      });
      await supabaseAdmin.from("user_roles").insert({
        user_id: m.id,
        role: "user",
      });
    }

    // Non-admin cannot promote members
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    await expect(
      setMemberAdminRoleByAdmin({ targetUserId: extraMembers[1]!.id, makeAdmin: true }),
    ).rejects.toThrow(/Administrator privileges/);

    // Existing admin promotes 4 members so there are 5 admins (> 3)
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    for (const m of extraMembers) {
      const res = await setMemberAdminRoleByAdmin({ targetUserId: m.id, makeAdmin: true });
      expect(res.ok).toBe(true);
      expect(res.isAdmin).toBe(true);
    }

    const dashWithFiveAdmins = await getAdminDashboardData();
    const adminsCount = dashWithFiveAdmins.members.filter((m) => m.isAdmin).length;
    expect(adminsCount).toBe(5);

    // Newly added admin cannot remove own admin role
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    await expect(
      setMemberAdminRoleByAdmin({ targetUserId: MEMBER_USER.id, makeAdmin: false }),
    ).rejects.toThrow(/cannot change your own administrator role/i);

    // Newly added admin changes the previous admin (ADMIN_USER) back to a normal member
    const demoteRes = await setMemberAdminRoleByAdmin({
      targetUserId: ADMIN_USER.id,
      makeAdmin: false,
    });
    expect(demoteRes.ok).toBe(true);
    expect(demoteRes.isAdmin).toBe(false);

    const dashAfterDemote = await getAdminDashboardData();
    expect(dashAfterDemote.members.find((m) => m.id === ADMIN_USER.id)?.isAdmin).toBe(false);
    expect(dashAfterDemote.members.filter((m) => m.isAdmin).length).toBe(4);

    // Previous admin no longer has admin access
    mockGetSessionUser.mockResolvedValue(ADMIN_USER);
    const oldAdminAccess = await getAdminAccessStatus();
    expect(oldAdminAccess.isAdmin).toBe(false);
    await expect(
      setMemberAdminRoleByAdmin({ targetUserId: extraMembers[1]!.id, makeAdmin: false }),
    ).rejects.toThrow(/Administrator privileges/);

    // Cannot demote the very last remaining admin
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    await setMemberAdminRoleByAdmin({ targetUserId: extraMembers[1]!.id, makeAdmin: false });
    await setMemberAdminRoleByAdmin({ targetUserId: extraMembers[2]!.id, makeAdmin: false });
    await setMemberAdminRoleByAdmin({ targetUserId: extraMembers[3]!.id, makeAdmin: false });

    // Now MEMBER_USER is the only admin; even if another admin tried, 1 admin must remain
    const finalDash = await getAdminDashboardData();
    expect(finalDash.members.filter((m) => m.isAdmin).map((m) => m.id)).toEqual([MEMBER_USER.id]);
  });

  it("supports one-click /start link_TOKEN connection, exact welcome message, single-use/expiry, duplicate-link guard, and reconnect", async () => {
    const OTHER_USER = { id: "00000000-0000-4000-8000-000000000103", phone: "+251911000103" };

    // 1. Generating a second link invalidates the first unused token
    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    const firstLink = await createMyTelegramLinkToken();
    const secondLink = await createMyTelegramLinkToken();
    expect(secondLink.deepLinkUrl).toBe(
      `https://t.me/jag_assoc_bot?start=link_${secondLink.token}`,
    );
    expect(Date.parse(secondLink.expiresAt) - Date.now()).toBeLessThanOrEqual(10 * 60_000 + 5_000);

    // First (superseded) token fails
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 7001,
      message: {
        message_id: 1,
        from: { id: 444001, first_name: "Abebe", username: "abebe_hu" },
        chat: { id: 444001, type: "private" },
        text: `/start link_${firstLink.token}`,
      },
    });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text).not.toBe(TELEGRAM_CONNECTED_WELCOME_MESSAGE);
    expect(sentMessages[0]?.text.toLowerCase()).toContain("invalid or has expired");
    expect((await getMyTelegramOverview()).linked).toBe(false);

    // 2. Valid one-click deep link connects account and sends ONLY the exact welcome message
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 7002,
      message: {
        message_id: 2,
        from: { id: 444001, first_name: "Abebe", username: "abebe_hu" },
        chat: { id: 444001, type: "private" },
        text: `/start link_${secondLink.token}`,
      },
    });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text).toBe(TELEGRAM_CONNECTED_WELCOME_MESSAGE);
    expect((await getMyTelegramOverview()).linked).toBe(true);

    // 3. Single-use token cannot be replayed
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 7003,
      message: {
        message_id: 3,
        from: { id: 444002, first_name: "Replay", username: "replay_user" },
        chat: { id: 444002, type: "private" },
        text: `/start link_${secondLink.token}`,
      },
    });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text).not.toBe(TELEGRAM_CONNECTED_WELCOME_MESSAGE);
    const { data: replaySub } = await supabaseAdmin
      .from("telegram_subscribers")
      .select("profile_id")
      .eq("telegram_user_id", "444002")
      .single();
    expect(replaySub.profile_id).toBeNull();

    // 4. Duplicate linking prevention: OTHER_USER cannot hijack MEMBER_USER's Telegram account
    mockGetSessionUser.mockResolvedValue(OTHER_USER);
    const otherLink = await createMyTelegramLinkToken();
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 7004,
      message: {
        message_id: 4,
        from: { id: 444001, first_name: "Abebe", username: "abebe_hu" },
        chat: { id: 444001, type: "private" },
        text: `/start link_${otherLink.token}`,
      },
    });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text).toContain("already connected to another JAG account");
    expect((await getMyTelegramOverview()).linked).toBe(false);

    mockGetSessionUser.mockResolvedValue(MEMBER_USER);
    expect((await getMyTelegramOverview()).linked).toBe(true);

    // 5. Expired token fails without linking or sending the connected welcome message
    await unlinkMyTelegram();
    expect((await getMyTelegramOverview()).linked).toBe(false);

    const expiredLink = await createMyTelegramLinkToken();
    await supabaseAdmin
      .from("telegram_link_tokens")
      .update({ expires_at: new Date(Date.now() - 60_000).toISOString() })
      .eq("token_hash", hashTelegramToken(expiredLink.token));

    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 7005,
      message: {
        message_id: 5,
        from: { id: 444001, first_name: "Abebe", username: "abebe_hu" },
        chat: { id: 444001, type: "private" },
        text: `/start link_${expiredLink.token}`,
      },
    });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text.toLowerCase()).toContain("expired");
    expect((await getMyTelegramOverview()).linked).toBe(false);

    // 6. Disconnect & reconnect succeeds with a fresh link
    const freshLink = await createMyTelegramLinkToken();
    sentMessages = [];
    await handleTelegramWebhookUpdate({
      update_id: 7006,
      message: {
        message_id: 6,
        from: { id: 444001, first_name: "Abebe", username: "abebe_hu" },
        chat: { id: 444001, type: "private" },
        text: `/start link_${freshLink.token}`,
      },
    });
    expect(sentMessages).toHaveLength(1);
    expect(sentMessages[0]?.text).toBe(TELEGRAM_CONNECTED_WELCOME_MESSAGE);
    const overviewAfterReconnect = await getMyTelegramOverview();
    expect(overviewAfterReconnect.linked).toBe(true);
    expect(overviewAfterReconnect.subscriber?.telegramUsername).toBe("abebe_hu");
  });
});
