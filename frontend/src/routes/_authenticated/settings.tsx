import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  Loader2,
  MessageCircle,
  Unlink,
} from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useAuth, useMyProfile } from "@/lib/auth";
import { uploadFile } from "@/lib/media";
import { saveMyProfile } from "@/lib/app.functions";
import { changeMyPassword } from "@/lib/auth.functions";
import {
  createTelegramLinkCode,
  getMyTelegramStatus,
  unlinkTelegramAccount,
} from "@/lib/admin.functions";
import { ACADEMIC_YEARS, IMAGE_TYPES, validateFile } from "@/lib/constants";
import { translateAcademicYear, useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UserAvatar } from "@/components/jag/UserAvatar";
import { BackButton } from "@/components/jag/BackButton";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({
    meta: [
      { title: "Your profile — JAG" },
      { name: "description", content: "Edit your JAG student profile." },
      { property: "og:title", content: "Your profile — JAG" },
      { property: "og:description", content: "Edit your JAG student profile." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Settings,
});

function Settings() {
  const { user, refresh } = useAuth();
  const { t, lang } = useLang();
  const { data: me, isLoading } = useMyProfile();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const saveProfile = useServerFn(saveMyProfile);
  const updatePassword = useServerFn(changeMyPassword);
  const loadTelegram = useServerFn(getMyTelegramStatus);
  const generateLinkCode = useServerFn(createTelegramLinkCode);
  const unlinkTelegram = useServerFn(unlinkTelegramAccount);

  const [f, setF] = useState({
    full_name: "",
    university: "",
    department: "",
    academic_year: "",
    bio: "",
    interests: "",
  });
  const [avatarRef, setAvatarRef] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [tgBusy, setTgBusy] = useState(false);
  const [pwForm, setPwForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [pwBusy, setPwBusy] = useState(false);
  const [pendingLink, setPendingLink] = useState<{
    deepLinkUrl: string;
    expiresAt: string;
  } | null>(null);
  const [tgError, setTgError] = useState<string | null>(null);

  const tgQuery = useQuery({
    queryKey: ["my-telegram", user?.id],
    enabled: !!user,
    queryFn: loadTelegram,
    refetchOnWindowFocus: true,
    refetchInterval: (query) =>
      pendingLink && !query.state.data?.linked ? 2500 : false,
  });

  const isTgLinked = !!tgQuery.data?.linked;
  const refetchTelegram = tgQuery.refetch;

  useEffect(() => {
    if (!pendingLink) return;
    if (isTgLinked) {
      setPendingLink(null);
      setTgError(null);
      toast.success(t("settings.tgConnectedToast"));
      return;
    }

    const remainingMs = Date.parse(pendingLink.expiresAt) - Date.now();
    if (remainingMs <= 0) {
      setPendingLink(null);
      setTgError(t("settings.tgExpired"));
      return;
    }

    const timer = window.setTimeout(() => {
      setPendingLink(null);
      setTgError(t("settings.tgExpired"));
    }, remainingMs);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void refetchTelegram();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [pendingLink, isTgLinked, refetchTelegram, t]);

  useEffect(() => {
    if (!me) return;
    const normalizedYear =
      me.academic_year === "Graduate" ? "Graduated" : (me.academic_year ?? "");
    setF({
      full_name: me.full_name,
      university: me.university ?? "Haramaya University",
      department: me.department ?? "",
      academic_year: normalizedYear,
      bio: me.bio ?? "",
      interests: me.interests.join(", "),
    });
    setAvatarRef(me.avatar_url);
    setPreview(me.avatar);
  }, [me]);

  const pick = async (file?: File) => {
    if (!file || !user) return;
    const err = validateFile(file, IMAGE_TYPES, 5);
    if (err) return void toast.error(err);
    setPreview(URL.createObjectURL(file));
    try {
      const r = await uploadFile("avatars", file, file.name);
      setAvatarRef(r.ref);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Photo upload failed. Try again.",
      );
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.full_name.trim().length < 2)
      return void toast.error("Please enter your full name.");
    setBusy(true);
    try {
      await saveProfile({
        data: {
          fullName: f.full_name.trim().slice(0, 80),
          university: f.university.trim(),
          department: f.department.trim(),
          academicYear: f.academic_year,
          bio: f.bio.trim().slice(0, 500),
          avatarRef,
          interests: f.interests
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 12),
        },
      });
      toast.success(t("settings.saved"));
      qc.invalidateQueries({ queryKey: ["my-profile"] });
      navigate({ to: "/profile/$id", params: { id: user!.id } });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Profile could not be saved.",
      );
    } finally {
      setBusy(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.newPassword.length < 4) {
      return void toast.error(t("pw.tooShort"));
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      return void toast.error(t("pw.mismatch"));
    }
    setPwBusy(true);
    try {
      await updatePassword({
        data: {
          currentPassword: pwForm.currentPassword,
          newPassword: pwForm.newPassword,
        },
      });
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      toast.success(t("pw.updated"));
      await refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Password could not be updated.",
      );
    } finally {
      setPwBusy(false);
    }
  };

  if (isLoading)
    return (
      <div className="mx-auto mt-10 h-96 max-w-xl animate-pulse rounded-3xl bg-muted" />
    );
  const set =
    (k: keyof typeof f) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setF({ ...f, [k]: e.target.value });

  const tg = tgQuery.data;

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <BackButton fallbackTo="/" />
      <h1 className="text-3xl font-extrabold">
        {me?.onboarded ? t("settings.editTitle") : t("settings.welcomeTitle")}
      </h1>
      {!me?.onboarded && (
        <p className="mt-1 text-muted-foreground">
          {t("settings.welcomeDesc")}
        </p>
      )}
      <form onSubmit={save} className="mt-8 space-y-5">
        <label className="flex cursor-pointer items-center gap-4">
          <span className="relative">
            <UserAvatar
              name={f.full_name || "Me"}
              src={preview}
              className="h-20 w-20 text-lg"
            />
            <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-brand text-brand-foreground">
              <Camera className="h-4 w-4" />
            </span>
          </span>
          <span className="text-sm font-semibold text-brand">
            {t("settings.changePhoto")}
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => pick(e.target.files?.[0])}
          />
        </label>
        <div>
          <Label htmlFor="n">{t("settings.fullName")}</Label>
          <Input
            id="n"
            required
            value={f.full_name}
            onChange={set("full_name")}
            maxLength={80}
          />
        </div>
        <div>
          <Label htmlFor="u">{t("settings.university")}</Label>
          <Input
            id="u"
            value={f.university}
            onChange={set("university")}
            placeholder="e.g. Haramaya University"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="d">{t("settings.department")}</Label>
            <Input id="d" value={f.department} onChange={set("department")} />
          </div>
          <div>
            <Label htmlFor="y">{t("settings.academicYear")}</Label>
            <select
              id="y"
              value={f.academic_year}
              onChange={set("academic_year")}
              className="h-9 w-full rounded-md border bg-background px-3 text-sm"
            >
              <option value="">{t("settings.selectYear")}</option>
              {ACADEMIC_YEARS.map((y) => (
                <option key={y} value={y}>
                  {translateAcademicYear(y, lang)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <Label htmlFor="b">{t("settings.bio")}</Label>
          <Textarea
            id="b"
            value={f.bio}
            onChange={set("bio")}
            maxLength={500}
            rows={3}
          />
        </div>
        <div>
          <Label htmlFor="i">{t("settings.interests")}</Label>
          <Input
            id="i"
            value={f.interests}
            onChange={set("interests")}
            placeholder="Coding, debate, photography"
          />
        </div>
        <Button
          type="submit"
          variant="brand"
          className="w-full"
          disabled={busy}
        >
          {busy ? t("settings.saving") : t("settings.saveProfile")}
        </Button>
      </form>

      <section
        id="telegram"
        className="mt-10 scroll-mt-20 rounded-2xl border bg-card p-6"
      >
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
            <MessageCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">{t("settings.tgTitle")}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {t("settings.tgDesc")}
            </p>
          </div>
        </div>

        {tg?.activeSemester && (
          <div className="mt-4 rounded-xl border bg-background p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold">{tg.activeSemester.name}</span>
              <span className="rounded-md border px-2 py-0.5 text-xs font-bold">
                {tg.paymentStatus}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {t("settings.tgContribution")}:{" "}
              {tg.activeSemester.contributionAmountEtb} ETB ·{" "}
              {tg.activeSemester.startDate} – {tg.activeSemester.endDate}
            </p>
            {tg.verificationNote && (
              <p className="mt-1 text-xs text-muted-foreground">
                {t("settings.tgAdminNote")}: {tg.verificationNote}
              </p>
            )}
          </div>
        )}

        <div className="mt-4 space-y-3">
          {tg?.linked && tg.subscriber ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4 text-sm">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{t("settings.tgLinked")}</span>
                </p>
                <p className="mt-0.5 text-xs font-medium">
                  {tg.subscriber.telegramUsername
                    ? `@${tg.subscriber.telegramUsername}`
                    : tg.subscriber.firstName || "Telegram account"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {tg.subscriber.botBlocked
                    ? t("settings.tgBlocked")
                    : tg.subscriber.isActive
                      ? t("settings.tgActive")
                      : t("settings.tgPaused")}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={tgBusy}
                onClick={async () => {
                  setTgBusy(true);
                  setTgError(null);
                  try {
                    await unlinkTelegram();
                    setPendingLink(null);
                    toast.success(t("settings.tgUnlinked"));
                    await qc.invalidateQueries({ queryKey: ["my-telegram"] });
                  } catch (error) {
                    const msg =
                      error instanceof Error
                        ? error.message
                        : "Failed to disconnect Telegram.";
                    setTgError(msg);
                    toast.error(msg);
                  } finally {
                    setTgBusy(false);
                  }
                }}
              >
                <Unlink className="h-4 w-4" /> {t("settings.tgUnlink")}
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {tgQuery.isError ? (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive"
                >
                  <span className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {t("settings.tgLoadError")}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => void tgQuery.refetch()}
                  >
                    {t("error.tryAgain")}
                  </Button>
                </div>
              ) : !tgQuery.isLoading ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-300/70 bg-amber-50 p-3.5 text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <p className="font-semibold">
                      {t("settings.tgNotConnectedTitle")}
                    </p>
                    <p className="mt-0.5 text-xs text-amber-900/80 dark:text-amber-200/80">
                      {t("settings.tgNotConnectedDesc")}
                    </p>
                  </div>
                </div>
              ) : null}

              <Button
                type="button"
                variant="brand"
                disabled={tgBusy}
                onClick={async () => {
                  setTgBusy(true);
                  setTgError(null);
                  try {
                    const res = await generateLinkCode();
                    if (!res.deepLinkUrl) {
                      const msg = t("settings.tgNotConfigured");
                      setTgError(msg);
                      toast.error(msg);
                      return;
                    }
                    setPendingLink({
                      deepLinkUrl: res.deepLinkUrl,
                      expiresAt: res.expiresAt,
                    });
                    toast.success(t("settings.tgGeneratedToast"));

                    // Trigger opening the bot via an anchor element instead of window.open
                    const anchor = document.createElement("a");
                    anchor.href = res.deepLinkUrl;
                    anchor.target = "_blank";
                    anchor.rel = "noopener noreferrer";
                    document.body.appendChild(anchor);
                    anchor.click();
                    anchor.remove();
                  } catch (error) {
                    const msg =
                      error instanceof Error
                        ? error.message
                        : "Could not connect Telegram. Please try again.";
                    setTgError(msg);
                    toast.error(msg);
                  } finally {
                    setTgBusy(false);
                  }
                }}
              >
                {tgBusy ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <MessageCircle className="h-4 w-4" />
                )}
                {tgBusy ? t("settings.tgGenerating") : t("settings.tgGenerate")}
              </Button>

              {pendingLink && (
                <div className="rounded-xl border bg-background p-4 text-sm">
                  <p className="flex items-center gap-2 font-semibold">
                    <Loader2 className="h-4 w-4 animate-spin text-brand" />
                    <span>{t("settings.tgStepTitle")}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {t("settings.tgStepDesc")}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={pendingLink.deepLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-md bg-brand px-3 text-xs font-bold text-brand-foreground hover:opacity-90"
                    >
                      {t("settings.tgOpenDirect")}{" "}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setPendingLink(null);
                        setTgError(null);
                      }}
                    >
                      {t("settings.tgCancel")}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {tgError && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
            >
              {tgError}
            </p>
          )}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border bg-card p-6">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">{t("pw.sectionTitle")}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {t("pw.sectionDesc")}
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordChange} className="mt-4 space-y-4">
          <div>
            <Label htmlFor="cur-pw">{t("pw.current")}</Label>
            <Input
              id="cur-pw"
              type="password"
              required
              autoComplete="current-password"
              value={pwForm.currentPassword}
              onChange={(e) =>
                setPwForm({ ...pwForm, currentPassword: e.target.value })
              }
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="new-pw">{t("pw.new")}</Label>
              <Input
                id="new-pw"
                type="password"
                required
                minLength={4}
                maxLength={128}
                autoComplete="new-password"
                value={pwForm.newPassword}
                onChange={(e) =>
                  setPwForm({ ...pwForm, newPassword: e.target.value })
                }
              />
            </div>
            <div>
              <Label htmlFor="confirm-pw">{t("pw.confirm")}</Label>
              <Input
                id="confirm-pw"
                type="password"
                required
                minLength={4}
                maxLength={128}
                autoComplete="new-password"
                value={pwForm.confirmPassword}
                onChange={(e) =>
                  setPwForm({ ...pwForm, confirmPassword: e.target.value })
                }
              />
            </div>
          </div>
          <Button
            type="submit"
            variant="outline"
            className="w-full"
            disabled={pwBusy}
          >
            {pwBusy ? t("pw.saving") : t("pw.submit")}
          </Button>
        </form>
      </section>
    </div>
  );
}
