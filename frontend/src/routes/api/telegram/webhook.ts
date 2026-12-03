import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/telegram/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleTelegramWebhookRequest } =
          await import("@backend/telegram/telegram-bot.server");
        return handleTelegramWebhookRequest(request);
      },
    },
  },
});
