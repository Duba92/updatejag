import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Camera, ExternalLink, MessageCircle, Unlink } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useAuth, useMyProfile } from "@/lib/auth";
import { uploadFile } from "@/lib/media";
import { saveMyProfile } from "@/lib/app.functions";
import {
  createTelegramLinkCode,
  getMyTelegramStatus,
  unlinkTelegramAccount,
} from "@/lib/admin.functions";
import { IMAGE_TYPES, validateFile } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { UserAvatar } from "@/components/jag/UserAvatar";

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

const YEARS = [
  "Pre-university",
  "1st year",
  "2nd year",
  "3rd year",
  "4th year",
  "5th year",
  "Graduate",
  "Alumni",
];

function Settings() {
  const { user } = useAuth();
  const { data: me, isLoading } = useMyProfile();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const saveProfile = useServerFn(saveMyProfile);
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
  const [linkPayload, setLinkPayload] = useState<{
    token: string;
    deepLinkUrl: string | null;
  } | null>(null);

  const tgQuery = useQuery({
    queryKey: ["my-telegram", user?.id],
    enabled: !!user,
    queryFn: loadTelegram,
  });

  useEffect(() => {
    if (!me) return;
    setF({
      full_name: me.full_name,
      university: me.university ?? "Haramaya University",
      department: me.department ?? "",
      academic_year: me.academic_year ?? "",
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
      toast.success("Profile saved");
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
      <h1 className="text-3xl font-extrabold">
        {me?.onboarded ? "Edit profile" : "Welcome to JAG!"}
      </h1>
      {!me?.onboarded && (
        <p className="mt-1 text-muted-foreground">
          Tell other students a little about you.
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
            Change profile photo
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(e) => pick(e.target.files?.[0])}
          />
        </label>
        <div>
          <Label htmlFor="n">Full name *</Label>
          <Input
            id="n"
            required
            value={f.full_name}
            onChange={set("full_name")}
            maxLength={80}
          />
        </div>
        <div>
          <Label htmlFor="u">University or college</Label>
          <Input
            id="u"
            value={f.university}
            onChange={set("university")}
            placeholder="e.g. Haramaya University"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="d">Department</Label>
            <Input id="d" value={f.department} onChange={set("department")} />
          </div>
          <div>
            <Label htmlFor="y">Academic year</Label>
            <select
              id="y"
              value={f.academic_year}
              onChange={set("academic_year")}
              className="h-9 w-full rounded-md border bg-background px-3 text-sm"
            >
              <option value="">Select…</option>
              {YEARS.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <Label htmlFor="b">Bio</Label>
          <Textarea
            id="b"
            value={f.bio}
            onChange={set("bio")}
            maxLength={500}
            rows={3}
          />
        </div>
        <div>
          <Label htmlFor="i">Skills & interests</Label>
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
          {busy ? "Saving…" : "Save profile"}
        </Button>
      </form>

      <section className="mt-10 rounded-2xl border bg-card p-6">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
            <MessageCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">
              Telegram Updates & Association Contribution
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Connect the JAG Telegram bot to get instant post alerts and manage
              your semester contribution status.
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
              Contribution: {tg.activeSemester.contributionAmountEtb} ETB ·{" "}
              {tg.activeSemester.startDate} to {tg.activeSemester.endDate}
            </p>
            {tg.verificationNote && (
              <p className="mt-1 text-xs text-muted-foreground">
                Admin note: {tg.verificationNote}
              </p>
            )}
          </div>
        )}

        <div className="mt-4">
          {tg?.linked && tg.subscriber ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4 text-sm">
              <div>
                <p className="font-semibold">
                  Linked:{" "}
                  {tg.subscriber.telegramUsername
                    ? `@${tg.subscriber.telegramUsername}`
                    : tg.subscriber.firstName || "Telegram account"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {tg.subscriber.botBlocked
                    ? "Bot was blocked in Telegram. Unblock and send /start to resume."
                    : tg.subscriber.isActive
                      ? "Notifications active"
                      : "Notifications paused (send /start in Telegram to resume)"}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={tgBusy}
                onClick={async () => {
                  setTgBusy(true);
                  try {
                    await unlinkTelegram();
                    setLinkPayload(null);
                    toast.success("Telegram account unlinked");
                    await qc.invalidateQueries({ queryKey: ["my-telegram"] });
                  } catch (error) {
                    toast.error(
                      error instanceof Error
                        ? error.message
                        : "Failed to unlink Telegram.",
                    );
                  } finally {
                    setTgBusy(false);
                  }
                }}
              >
                <Unlink className="h-4 w-4" /> Unlink
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <Button
                type="button"
                variant="outline"
                disabled={tgBusy}
                onClick={async () => {
                  setTgBusy(true);
                  try {
                    const res = await generateLinkCode();
                    setLinkPayload({
                      token: res.token,
                      deepLinkUrl: res.deepLinkUrl,
                    });
                    toast.success(
                      "Linking code generated (valid for 15 minutes)",
                    );
                  } catch (error) {
                    toast.error(
                      error instanceof Error
                        ? error.message
                        : "Could not generate link code.",
                    );
                  } finally {
                    setTgBusy(false);
                  }
                }}
              >
                {tgBusy ? "Generating…" : "Generate Telegram Link Code"}
              </Button>

              {linkPayload && (
                <div className="rounded-xl border bg-background p-4 text-sm">
                  <p className="font-semibold">Connect in 1 step:</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Send this command to the JAG Telegram bot (valid for 15
                    minutes):
                  </p>
                  <code className="mt-2 block select-all rounded-lg bg-muted px-3 py-2 text-xs font-bold">
                    /link {linkPayload.token}
                  </code>
                  {linkPayload.deepLinkUrl && (
                    <a
                      href={linkPayload.deepLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
                    >
                      Open directly in Telegram{" "}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
