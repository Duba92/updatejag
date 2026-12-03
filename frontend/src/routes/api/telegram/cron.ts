import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/telegram/cron")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { handleTelegramCronRequest } =
          await import("@backend/telegram/telegram-cron.server");
        return handleTelegramCronRequest(request);
      },
      POST: async ({ request }) => {
        const { handleTelegramCronRequest } =
          await import("@backend/telegram/telegram-cron.server");
        return handleTelegramCronRequest(request);
      },
    },
  },
});
