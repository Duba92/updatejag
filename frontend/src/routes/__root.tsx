import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { KeyRound } from "lucide-react";

import appCss from "@backend/styles.css?url";
import favicon from "@/assets/favicon.png";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthProvider, useAuth } from "@/lib/auth";
import { changeMyPassword, signOutAppUser } from "@/lib/auth.functions";
import { LanguageProvider, useLang } from "@/lib/i18n";
import {
  BottomNav,
  SiteFooter,
  SiteHeader,
  TelegramConnectBanner,
} from "@/components/jag/SiteChrome";

function NotFoundComponent() {
  const { t } = useLang();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          {t("error.notFound")}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("error.notFoundDesc")}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("error.goHome")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { t } = useLang();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t("error.failedLoad")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("error.notFoundDesc")}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("error.tryAgain")}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t("error.goHome")}
          </a>
        </div>
      </div>
    </div>
  );
}

function ForcePasswordChangeGate() {
  const { user, refresh } = useAuth();
  const { t } = useLang();
  const updatePassword = useServerFn(changeMyPassword);
  const signOut = useServerFn(signOutAppUser);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!user?.mustChangePassword) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (newPassword.length < 4) {
      setFormError(t("pw.tooShort"));
      return;
    }
    if (newPassword !== confirmPassword) {
      setFormError(t("pw.mismatch"));
      return;
    }
    setBusy(true);
    try {
      await updatePassword({ data: { currentPassword, newPassword } });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      toast.success(t("pw.updated"));
      await refresh();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Could not update password.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="force-pw-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-background/95 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-3xl border bg-card p-6 shadow-lift sm:p-8">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 id="force-pw-title" className="text-lg font-extrabold">
              {t("pw.forceTitle")}
            </h2>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {t("pw.forceDesc")}
        </p>

        <form onSubmit={submit} className="mt-5 space-y-4">
          <div>
            <Label htmlFor="force-cur-pw">{t("pw.current")}</Label>
            <Input
              id="force-cur-pw"
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="force-new-pw">{t("pw.new")}</Label>
            <Input
              id="force-new-pw"
              type="password"
              required
              minLength={4}
              maxLength={128}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="force-confirm-pw">{t("pw.confirm")}</Label>
            <Input
              id="force-confirm-pw"
              type="password"
              required
              minLength={4}
              maxLength={128}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {formError && (
            <p role="alert" className="text-sm text-destructive">
              {formError}
            </p>
          )}

          <Button
            type="submit"
            variant="brand"
            className="w-full"
            disabled={busy}
          >
            {busy ? t("pw.saving") : t("pw.submit")}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full"
            disabled={busy}
            onClick={async () => {
              await signOut();
              await refresh();
            }}
          >
            {t("nav.logout")}
          </Button>
        </form>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          title: "JAG Students Association — Your Experience Can Guide Someone",
        },
        {
          name: "description",
          content:
            "JAG iddoo barattoonni Yuunivarsiitii Haramayaa muuxannoo dhugaa, qajeelfama, suuraa fi viidiyoo walif qoodanii wal gargaaran.",
        },
        {
          property: "og:title",
          content: "JAG — Muuxannoon Kee Nama Tokkoof Qajeelfama Ta'a",
        },
        {
          property: "og:description",
          content:
            "Muuxannoo dhugaa barattootaa, dhaloota itti aanuuf qoodame.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "icon", href: favicon, type: "image/png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossOrigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap",
        },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <AuthProvider>
        <LanguageProvider>
          <div className="flex min-h-screen flex-col font-sans">
            <SiteHeader />
            <TelegramConnectBanner />
            <main className="flex-1">
              <Outlet />
            </main>
            <SiteFooter />
            <BottomNav />
          </div>
          <ForcePasswordChangeGate />
        </LanguageProvider>
        <Toaster richColors position="top-center" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
