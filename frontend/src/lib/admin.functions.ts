import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const uuid = z.string().uuid();
const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format.");

export const getMyAdminAccess = createServerFn({ method: "GET" }).handler(
  async () => {
    const { getAdminAccessStatus } =
      await import("@backend/telegram/admin.server");
    return getAdminAccessStatus();
  },
);

export const claimInitialAdmin = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        bootstrapSecret: z.string().trim().max(200).optional(),
      })
      .parse(input ?? {}),
  )
  .handler(async ({ data }) => {
    const { claimInitialAdminRole } =
      await import("@backend/telegram/admin.server");
    return claimInitialAdminRole(data.bootstrapSecret);
  });

export const getAdminDashboard = createServerFn({ method: "GET" }).handler(
  async () => {
    const { getAdminDashboardData } =
      await import("@backend/telegram/admin.server");
    return getAdminDashboardData();
  },
);

export const saveSemesterConfig = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        id: uuid.optional(),
        name: z.string().trim().min(2).max(120),
        startDate: isoDate,
        endDate: isoDate,
        contributionAmountEtb: z.number().positive().max(1_000_000),
        paymentInstructions: z.string().trim().max(2000).optional(),
        paymentAccountInfo: z.string().trim().max(500).optional(),
        reminderFrequencyHours: z.number().int().min(1).max(720),
        remindersEnabled: z.boolean(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { upsertSemesterConfig } =
      await import("@backend/telegram/admin.server");
    return upsertSemesterConfig(data);
  });

export const savePaymentMethods = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        methods: z
          .array(
            z.object({
              methodName: z.string().trim().min(2).max(80),
              accountNumber: z.string().trim().min(2).max(120),
              accountHolder: z.string().trim().max(120).nullable().optional(),
            }),
          )
          .min(1)
          .max(10),
        paymentInstructions: z.string().trim().max(2000).optional(),
        contributionAmountEtb: z.number().positive().max(1_000_000).optional(),
        semesterId: uuid.optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { savePaymentMethodsConfig } =
      await import("@backend/telegram/admin.server");
    return savePaymentMethodsConfig(data);
  });

export const verifyPayment = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        declarationId: uuid,
        action: z.enum(["CONFIRM", "REJECT"]),
        note: z.string().trim().max(500).nullable().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { verifyPaymentDeclaration } =
      await import("@backend/telegram/admin.server");
    return verifyPaymentDeclaration(data);
  });

export const runRemindersNow = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        bypassFrequencyCheck: z.boolean().optional(),
      })
      .parse(input ?? {}),
  )
  .handler(async ({ data }) => {
    const { triggerAdminRemindersNow } =
      await import("@backend/telegram/admin.server");
    return triggerAdminRemindersNow(Boolean(data.bypassFrequencyCheck));
  });

export const runOutboxNow = createServerFn({ method: "POST" }).handler(
  async () => {
    const { triggerAdminOutboxNow } =
      await import("@backend/telegram/admin.server");
    return triggerAdminOutboxNow();
  },
);

export const syncTelegramWebhook = createServerFn({ method: "POST" }).handler(
  async () => {
    const { syncAdminTelegramWebhook } =
      await import("@backend/telegram/admin.server");
    return syncAdminTelegramWebhook();
  },
);

export const sendTestTelegramMessage = createServerFn({
  method: "POST",
}).handler(async () => {
  const { sendAdminTestTelegramMessage } =
    await import("@backend/telegram/admin.server");
  return sendAdminTestTelegramMessage();
});

export const resetMemberPassword = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        targetUserId: uuid,
        temporaryPassword: z.string().trim().max(128).optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { resetMemberPasswordViaTelegram } =
      await import("@backend/telegram/admin.server");
    return resetMemberPasswordViaTelegram(data);
  });

export const updateMemberAccount = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        targetUserId: uuid,
        fullName: z.string().trim().min(2).max(80),
        phone: z.string().trim().max(30).nullable().optional(),
        university: z.string().trim().max(120),
        department: z.string().trim().max(120),
        academicYear: z.string().trim().max(80),
        newPassword: z.string().trim().max(128).nullable().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { updateMemberAccountByAdmin } =
      await import("@backend/telegram/admin.server");
    return updateMemberAccountByAdmin(data);
  });

export const deleteMemberAccount = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        targetUserId: uuid,
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { deleteMemberAccountByAdmin } =
      await import("@backend/telegram/admin.server");
    return deleteMemberAccountByAdmin(data);
  });

export const setMemberAdminRole = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        targetUserId: uuid,
        makeAdmin: z.boolean(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { setMemberAdminRoleByAdmin } =
      await import("@backend/telegram/admin.server");
    return setMemberAdminRoleByAdmin(data);
  });

export const getMyTelegramStatus = createServerFn({ method: "GET" }).handler(
  async () => {
    const { getMyTelegramOverview } =
      await import("@backend/telegram/admin.server");
    return getMyTelegramOverview();
  },
);

export const createTelegramLinkCode = createServerFn({
  method: "POST",
}).handler(async () => {
  const { createMyTelegramLinkToken } =
    await import("@backend/telegram/admin.server");
  return createMyTelegramLinkToken();
});

export const unlinkTelegramAccount = createServerFn({ method: "POST" }).handler(
  async () => {
    const { unlinkMyTelegram } = await import("@backend/telegram/admin.server");
    return unlinkMyTelegram();
  },
);

export const recordWithdrawal = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        amountEtb: z.number().positive().max(10_000_000),
        reason: z.string().trim().min(2).max(240),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { recordAssociationWithdrawal } =
      await import("@backend/telegram/admin.server");
    return recordAssociationWithdrawal(data);
  });

export const deleteWithdrawal = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        withdrawalId: uuid,
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { deleteAssociationWithdrawal } =
      await import("@backend/telegram/admin.server");
    return deleteAssociationWithdrawal(data);
  });

export const addBannerImage = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        imageRef: z.string().trim().min(1).max(2048),
        caption: z.string().trim().max(140).nullable().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { addAdminBannerImage } =
      await import("@backend/telegram/admin.server");
    return addAdminBannerImage(data);
  });

export const deleteBannerImage = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        bannerId: uuid,
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { deleteAdminBannerImage } =
      await import("@backend/telegram/admin.server");
    return deleteAdminBannerImage(data);
  });

export const moveBannerImage = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        bannerId: uuid,
        direction: z.enum(["up", "down"]),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { moveAdminBannerImage } =
      await import("@backend/telegram/admin.server");
    return moveAdminBannerImage(data);
  });

export const saveBannerInterval = createServerFn({ method: "POST" })
  .validator((input) =>
    z
      .object({
        intervalSeconds: z.number().int().min(2).max(60),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { saveAdminBannerInterval } =
      await import("@backend/telegram/admin.server");
    return saveAdminBannerInterval(data);
  });
