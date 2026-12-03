import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  AlertTriangle,
  BellRing,
  CalendarRange,
  CheckCircle2,
  Clock,
  CreditCard,
  KeyRound,
  Link2,
  MessageSquare,
  Send,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";
import {
  claimInitialAdmin,
  getAdminDashboard,
  getMyAdminAccess,
  resetMemberPassword,
  runOutboxNow,
  runRemindersNow,
  saveSemesterConfig,
  sendTestTelegramMessage,
  syncTelegramWebhook,
  verifyPayment,
} from "@/lib/admin.functions";
import { translateAcademicYear, useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Association Admin — JAG" },
      {
        name: "description",
        content:
          "Manage JAG semesters, contribution verifications, and Telegram notifications.",
      },
    ],
  }),
  component: AdminDashboardPage,
});

type AdminTab = "association" | "telegram";
type StatusFilter = "ALL" | "PENDING_VERIFICATION" | "PAID" | "REJECTED";

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    PAID: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    PENDING_VERIFICATION:
      "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
    REJECTED: "bg-destructive/15 text-destructive border-destructive/30",
    UNPAID: "bg-muted text-muted-foreground border-border",
    SENT: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    COMPLETED:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    PENDING:
      "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
    FAILED: "bg-destructive/15 text-destructive border-destructive/30",
    BLOCKED: "bg-destructive/15 text-destructive border-destructive/30",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide",
        styles[status] ?? "bg-muted text-muted-foreground border-border",
      )}
    >
      {status}
    </span>
  );
}

function AdminDashboardPage() {
  const qc = useQueryClient();
  const { t, lang } = useLang();
  const loadAccess = useServerFn(getMyAdminAccess);
  const claimAdmin = useServerFn(claimInitialAdmin);
  const loadDashboard = useServerFn(getAdminDashboard);
  const saveSemester = useServerFn(saveSemesterConfig);
  const submitVerification = useServerFn(verifyPayment);
  const submitMemberPasswordReset = useServerFn(resetMemberPassword);
  const triggerReminders = useServerFn(runRemindersNow);
  const triggerOutbox = useServerFn(runOutboxNow);
  const triggerSyncWebhook = useServerFn(syncTelegramWebhook);
  const triggerTestMessage = useServerFn(sendTestTelegramMessage);

  const [tab, setTab] = useState<AdminTab>("association");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [bootstrapSecret, setBootstrapSecret] = useState("");
  const [claiming, setClaiming] = useState(false);

  const [editingSemesterId, setEditingSemesterId] = useState<
    string | undefined
  >(undefined);
  const [semesterForm, setSemesterForm] = useState({
    name: "",
    startDate: "",
    endDate: "",
    contributionAmountEtb: "100",
    paymentInstructions: "",
    paymentAccountInfo: "",
    reminderFrequencyHours: "72",
    remindersEnabled: true,
  });
  const [savingSemester, setSavingSemester] = useState(false);
  const [noteByDeclarationId, setNoteByDeclarationId] = useState<
    Record<string, string>
  >({});
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [memberSearch, setMemberSearch] = useState("");
  const [tempPwByUserId, setTempPwByUserId] = useState<Record<string, string>>(
    {},
  );
  const [resettingUserId, setResettingUserId] = useState<string | null>(null);
  const [runningAction, setRunningAction] = useState<
    "reminders" | "outbox" | "webhook" | "test" | null
  >(null);

  const accessQuery = useQuery({
    queryKey: ["admin-access"],
    queryFn: loadAccess,
  });

  const dashboardQuery = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: loadDashboard,
    enabled: accessQuery.data?.isAdmin === true,
  });

  if (accessQuery.isLoading) {
    return (
      <div className="mx-auto mt-10 h-96 max-w-6xl animate-pulse rounded-3xl bg-muted" />
    );
  }

  const access = accessQuery.data;

  if (!access?.isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14">
        <div className="rounded-3xl border bg-card p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/10 text-brand">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold">
                {!access?.hasAnyAdmin
                  ? "Initial Admin Setup"
                  : "Administrator Access Required"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {!access?.hasAnyAdmin
                  ? "No association administrator has been assigned yet."
                  : "This section is restricted to JAG association administrators."}
              </p>
            </div>
          </div>

          {!access?.hasAnyAdmin && (
            <form
              className="mt-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                setClaiming(true);
                try {
                  await claimAdmin({
                    data: {
                      bootstrapSecret: bootstrapSecret.trim() || undefined,
                    },
                  });
                  toast.success("Administrator role assigned.");
                  await qc.invalidateQueries({ queryKey: ["admin-access"] });
                  await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
                } catch (err) {
                  toast.error(
                    err instanceof Error
                      ? err.message
                      : "Could not assign admin role.",
                  );
                } finally {
                  setClaiming(false);
                }
              }}
            >
              <p className="text-sm text-muted-foreground">
                Claim the initial administrator role to configure semesters,
                verify contribution declarations, and manage Telegram
                notifications.
              </p>
              {access?.requiresBootstrapSecret && (
                <div>
                  <Label htmlFor="bootstrap-secret">
                    Administrator setup code
                  </Label>
                  <Input
                    id="bootstrap-secret"
                    type="password"
                    required
                    value={bootstrapSecret}
                    onChange={(e) => setBootstrapSecret(e.target.value)}
                    placeholder="Enter setup code"
                  />
                </div>
              )}
              <Button
                type="submit"
                variant="brand"
                className="w-full"
                disabled={claiming}
              >
                {claiming ? "Setting up…" : "Become Association Administrator"}
              </Button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (dashboardQuery.isLoading || !dashboardQuery.data) {
    return (
      <div className="mx-auto mt-10 h-96 max-w-6xl animate-pulse rounded-3xl bg-muted" />
    );
  }

  const d = dashboardQuery.data;

  const resetSemesterForm = () => {
    setEditingSemesterId(undefined);
    setSemesterForm({
      name: "",
      startDate: "",
      endDate: "",
      contributionAmountEtb: "100",
      paymentInstructions: "",
      paymentAccountInfo: "",
      reminderFrequencyHours: "72",
      remindersEnabled: true,
    });
  };

  const loadSemesterIntoForm = (sem: (typeof d.semesters)[number]) => {
    setEditingSemesterId(sem.id);
    setSemesterForm({
      name: sem.name,
      startDate: sem.start_date,
      endDate: sem.end_date,
      contributionAmountEtb: String(sem.contribution_amount_etb),
      paymentInstructions: sem.payment_instructions,
      paymentAccountInfo: sem.payment_account_info,
      reminderFrequencyHours: String(sem.reminder_frequency_hours),
      remindersEnabled: sem.reminders_enabled,
    });
  };

  const handleSaveSemester = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(semesterForm.contributionAmountEtb);
    const freq = Number(semesterForm.reminderFrequencyHours);
    if (!Number.isFinite(amount) || amount <= 0) {
      return void toast.error("Enter a valid contribution amount in ETB.");
    }
    if (!Number.isInteger(freq) || freq < 1) {
      return void toast.error("Enter a valid reminder frequency in hours.");
    }
    if (semesterForm.endDate < semesterForm.startDate) {
      return void toast.error("End date must be on or after the start date.");
    }

    setSavingSemester(true);
    try {
      await saveSemester({
        data: {
          ...(editingSemesterId ? { id: editingSemesterId } : {}),
          name: semesterForm.name.trim(),
          startDate: semesterForm.startDate,
          endDate: semesterForm.endDate,
          contributionAmountEtb: amount,
          paymentInstructions: semesterForm.paymentInstructions.trim(),
          paymentAccountInfo: semesterForm.paymentAccountInfo.trim(),
          reminderFrequencyHours: freq,
          remindersEnabled: semesterForm.remindersEnabled,
        },
      });
      toast.success(
        editingSemesterId ? "Semester updated" : "Semester created",
      );
      resetSemesterForm();
      await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save semester.",
      );
    } finally {
      setSavingSemester(false);
    }
  };

  const handleVerify = async (
    declarationId: string,
    action: "CONFIRM" | "REJECT",
  ) => {
    setVerifyingId(declarationId);
    try {
      await submitVerification({
        data: {
          declarationId,
          action,
          note: noteByDeclarationId[declarationId]?.trim() || null,
        },
      });
      toast.success(
        action === "CONFIRM"
          ? "Payment confirmed as PAID"
          : "Declaration rejected",
      );
      await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Verification action failed.",
      );
    } finally {
      setVerifyingId(null);
    }
  };

  const filteredDeclarations =
    statusFilter === "ALL"
      ? d.declarations
      : d.declarations.filter((item) => item.status === statusFilter);

  const pendingCount = d.declarations.filter(
    (item) => item.status === "PENDING_VERIFICATION",
  ).length;
  const paidCount = d.declarations.filter(
    (item) => item.status === "PAID",
  ).length;
  const activeSubscribersCount = d.subscribers.filter(
    (s) => s.is_active && !s.bot_blocked,
  ).length;
  const failedRemindersCount = d.reminderDeliveries.filter(
    (r) => r.status === "FAILED" || r.status === "BLOCKED",
  ).length;
  const failedPostDeliveriesCount = d.postDeliveries.filter(
    (r) => r.status === "FAILED" || r.status === "BLOCKED",
  ).length;

  const filteredMembers = d.members.filter((m) => {
    const q = memberSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      m.fullName.toLowerCase().includes(q) ||
      (m.department ?? "").toLowerCase().includes(q) ||
      (m.telegramUsername ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand">
            {t("admin.eyebrow")}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
            {t("admin.title")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Active date ({d.today}):{" "}
            {d.activeSemester ? (
              <span className="font-semibold text-foreground">
                {d.activeSemester.name} (
                {d.activeSemester.contribution_amount_etb} ETB · Reminders{" "}
                {d.activeSemester.reminders_enabled ? "ON" : "PAUSED"})
              </span>
            ) : (
              <span>No active semester configured for today</span>
            )}
          </p>
        </div>

        <div className="flex rounded-xl border bg-card p-1">
          <button
            type="button"
            onClick={() => setTab("association")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition",
              tab === "association"
                ? "bg-brand text-brand-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <CreditCard className="h-4 w-4" />
            {t("admin.tabAssociation")}
          </button>
          <button
            type="button"
            onClick={() => setTab("telegram")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition",
              tab === "telegram"
                ? "bg-brand text-brand-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <BellRing className="h-4 w-4" />
            {t("admin.tabTelegram")}
          </button>
        </div>
      </div>

      {/* Summary KPI strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border bg-card p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>{t("admin.kpiPending")}</span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold">{pendingCount}</p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>{t("admin.kpiPaid")}</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-extrabold">{paidCount}</p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>{t("admin.kpiUnpaid")}</span>
            <CalendarRange className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-2 text-2xl font-extrabold">
            {d.unpaidMembers.length}
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>{t("admin.kpiSubscribers")}</span>
            <Users className="h-4 w-4 text-brand" />
          </div>
          <p className="mt-2 text-2xl font-extrabold">
            {activeSubscribersCount}
          </p>
        </div>
      </div>

      {tab === "association" ? (
        <div className="mt-8 grid gap-8 lg:grid-cols-[400px_1fr]">
          {/* Left column: Semester Configuration */}
          <div className="space-y-6">
            <section className="rounded-2xl border bg-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">
                  {editingSemesterId ? "Edit Semester" : "Configure Semester"}
                </h2>
                {editingSemesterId && (
                  <button
                    type="button"
                    onClick={resetSemesterForm}
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    + New semester
                  </button>
                )}
              </div>
              <form onSubmit={handleSaveSemester} className="mt-4 space-y-4">
                <div>
                  <Label htmlFor="sem-name">Semester name</Label>
                  <Input
                    id="sem-name"
                    required
                    value={semesterForm.name}
                    onChange={(e) =>
                      setSemesterForm({ ...semesterForm, name: e.target.value })
                    }
                    placeholder="e.g. 2026 Semester II"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="sem-start">Start date</Label>
                    <Input
                      id="sem-start"
                      type="date"
                      required
                      value={semesterForm.startDate}
                      onChange={(e) =>
                        setSemesterForm({
                          ...semesterForm,
                          startDate: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="sem-end">End date</Label>
                    <Input
                      id="sem-end"
                      type="date"
                      required
                      value={semesterForm.endDate}
                      onChange={(e) =>
                        setSemesterForm({
                          ...semesterForm,
                          endDate: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="sem-amount">Contribution (ETB)</Label>
                    <Input
                      id="sem-amount"
                      type="number"
                      min="1"
                      step="0.01"
                      required
                      value={semesterForm.contributionAmountEtb}
                      onChange={(e) =>
                        setSemesterForm({
                          ...semesterForm,
                          contributionAmountEtb: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="sem-freq">Reminder every (hrs)</Label>
                    <Input
                      id="sem-freq"
                      type="number"
                      min="1"
                      max="720"
                      required
                      value={semesterForm.reminderFrequencyHours}
                      onChange={(e) =>
                        setSemesterForm({
                          ...semesterForm,
                          reminderFrequencyHours: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="sem-acct">Payment account information</Label>
                  <Input
                    id="sem-acct"
                    required
                    value={semesterForm.paymentAccountInfo}
                    onChange={(e) =>
                      setSemesterForm({
                        ...semesterForm,
                        paymentAccountInfo: e.target.value,
                      })
                    }
                    placeholder="CBE 1000... / Telebirr 09..."
                  />
                </div>
                <div>
                  <Label htmlFor="sem-inst">Payment instructions</Label>
                  <Textarea
                    id="sem-inst"
                    required
                    rows={3}
                    value={semesterForm.paymentInstructions}
                    onChange={(e) =>
                      setSemesterForm({
                        ...semesterForm,
                        paymentInstructions: e.target.value,
                      })
                    }
                    placeholder="Transfer the contribution and include your full name in the reference."
                  />
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {t("admin.paymentSharedNote")}
                  </p>
                </div>
                <label className="flex items-center gap-2.5 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={semesterForm.remindersEnabled}
                    onChange={(e) =>
                      setSemesterForm({
                        ...semesterForm,
                        remindersEnabled: e.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-brand"
                  />
                  Enable automatic reminders during semester dates
                </label>
                <Button
                  type="submit"
                  variant="brand"
                  className="w-full"
                  disabled={savingSemester}
                >
                  {savingSemester
                    ? "Saving…"
                    : editingSemesterId
                      ? "Update Semester"
                      : "Save Semester"}
                </Button>
              </form>
            </section>

            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-base font-bold">Configured Semesters</h2>
              {d.semesters.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  No semesters configured yet. Create one above to schedule fee
                  reminders.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {d.semesters.map((sem) => {
                    const inWindow =
                      sem.start_date <= d.today && sem.end_date >= d.today;
                    return (
                      <div
                        key={sem.id}
                        className="rounded-xl border bg-background p-3.5 text-sm"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-bold">{sem.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {sem.start_date} → {sem.end_date} ·{" "}
                              {sem.contribution_amount_etb} ETB · Every{" "}
                              {sem.reminder_frequency_hours}h
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => loadSemesterIntoForm(sem)}
                          >
                            Edit
                          </Button>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold">
                          <span
                            className={cn(
                              "rounded px-2 py-0.5",
                              inWindow
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-muted text-muted-foreground",
                            )}
                          >
                            {inWindow
                              ? "In active date window"
                              : "Outside current dates"}
                          </span>
                          <span
                            className={cn(
                              "rounded px-2 py-0.5",
                              sem.reminders_enabled
                                ? "bg-brand/15 text-brand"
                                : "bg-muted text-muted-foreground",
                            )}
                          >
                            {sem.reminders_enabled
                              ? "Reminders enabled"
                              : "Reminders paused"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Right column: Payment Declarations & Unpaid Members */}
          <div className="space-y-6">
            <section className="rounded-2xl border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold">
                  Payment Declarations & Verification
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    ["ALL", "PENDING_VERIFICATION", "PAID", "REJECTED"] as const
                  ).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 text-xs font-semibold transition",
                        statusFilter === status
                          ? "border-brand bg-brand text-brand-foreground"
                          : "bg-background text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {status === "PENDING_VERIFICATION" ? "Pending" : status}
                    </button>
                  ))}
                </div>
              </div>

              {filteredDeclarations.length === 0 ? (
                <p className="mt-6 text-sm text-muted-foreground">
                  No payment declarations matching this filter yet.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {filteredDeclarations.map((decl) => (
                    <div
                      key={decl.id}
                      className="rounded-xl border bg-background p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold">{decl.memberName}</span>
                            {decl.telegramUsername && (
                              <span className="text-xs text-muted-foreground">
                                @{decl.telegramUsername}
                              </span>
                            )}
                            <StatusBadge status={decl.status} />
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {decl.semesterName} · {decl.amount_etb} ETB ·
                            Declared{" "}
                            {decl.declared_at
                              ? decl.declared_at.slice(0, 16).replace("T", " ")
                              : "—"}
                          </p>
                          {decl.verification_note && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              Note: {decl.verification_note}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                        <Input
                          value={noteByDeclarationId[decl.id] ?? ""}
                          onChange={(e) =>
                            setNoteByDeclarationId({
                              ...noteByDeclarationId,
                              [decl.id]: e.target.value,
                            })
                          }
                          placeholder="Optional verification note (sent to member)"
                          className="h-8 text-xs"
                        />
                        <div className="flex shrink-0 gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="brand"
                            disabled={
                              verifyingId === decl.id || decl.status === "PAID"
                            }
                            onClick={() => handleVerify(decl.id, "CONFIRM")}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Confirm Paid
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={
                              verifyingId === decl.id ||
                              decl.status === "REJECTED"
                            }
                            onClick={() => handleVerify(decl.id, "REJECT")}
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-base font-bold">
                Unpaid Registered Members{" "}
                {d.activeSemester ? `(${d.activeSemester.name})` : ""}
              </h2>
              {!d.activeSemester ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  Configure an active semester for today to track unpaid
                  members.
                </p>
              ) : d.unpaidMembers.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  No unpaid Telegram subscribers for {d.activeSemester.name}.
                </p>
              ) : (
                <div className="mt-3 divide-y rounded-xl border bg-background">
                  {d.unpaidMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between px-4 py-2.5 text-sm"
                    >
                      <div>
                        <span className="font-semibold">
                          {member.displayName}
                        </span>
                        {member.telegram_username && (
                          <span className="ml-2 text-xs text-muted-foreground">
                            @{member.telegram_username}
                          </span>
                        )}
                      </div>
                      <StatusBadge status="UNPAID" />
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border bg-card p-6">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                  <KeyRound className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold">
                    {t("admin.pwResetTitle")}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {t("admin.pwResetDesc")}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <Input
                  value={memberSearch}
                  onChange={(e) => setMemberSearch(e.target.value)}
                  placeholder={t("admin.pwResetSearch")}
                  className="h-9 text-sm"
                />
              </div>

              <div className="mt-3 max-h-96 space-y-2.5 overflow-y-auto pr-1">
                {filteredMembers.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-xl border bg-background p-3.5 text-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-bold">{member.fullName}</p>
                        <p className="text-xs text-muted-foreground">
                          {[
                            member.department,
                            member.academicYear
                              ? translateAcademicYear(member.academicYear, lang)
                              : null,
                            member.telegramUsername
                              ? `@${member.telegramUsername}`
                              : null,
                          ]
                            .filter(Boolean)
                            .join(" · ") || "JAG member"}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {member.mustChangePassword && (
                          <span className="rounded-md border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                            {t("admin.pwResetPendingBadge")}
                          </span>
                        )}
                        <span
                          className={cn(
                            "rounded-md border px-2 py-0.5 text-[11px] font-bold",
                            member.telegramLinked && member.telegramActive
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                              : "bg-muted text-muted-foreground",
                          )}
                        >
                          {member.telegramLinked
                            ? t("admin.pwResetLinked")
                            : t("admin.pwResetNotLinked")}
                        </span>
                      </div>
                    </div>

                    {member.telegramLinked && member.telegramActive && (
                      <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                        <Input
                          type="password"
                          minLength={8}
                          maxLength={128}
                          value={tempPwByUserId[member.id] ?? ""}
                          onChange={(e) =>
                            setTempPwByUserId({
                              ...tempPwByUserId,
                              [member.id]: e.target.value,
                            })
                          }
                          placeholder={t("admin.pwResetTempLabel")}
                          className="h-8 text-xs"
                        />
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={resettingUserId === member.id}
                          onClick={async () => {
                            const customPw =
                              tempPwByUserId[member.id]?.trim() || "";
                            if (customPw && customPw.length < 8) {
                              toast.error(t("pw.tooShort"));
                              return;
                            }
                            setResettingUserId(member.id);
                            try {
                              await submitMemberPasswordReset({
                                data: {
                                  targetUserId: member.id,
                                  temporaryPassword: customPw || undefined,
                                },
                              });
                              setTempPwByUserId((prev) => ({
                                ...prev,
                                [member.id]: "",
                              }));
                              toast.success(t("admin.pwResetSent"));
                              await qc.invalidateQueries({
                                queryKey: ["admin-dashboard"],
                              });
                            } catch (err) {
                              toast.error(
                                err instanceof Error
                                  ? err.message
                                  : "Could not reset member password.",
                              );
                            } finally {
                              setResettingUserId(null);
                            }
                          }}
                        >
                          <KeyRound className="h-3.5 w-3.5" />
                          {resettingUserId === member.id
                            ? t("admin.pwResetSending")
                            : t("admin.pwResetSendBtn")}
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          <section className="rounded-2xl border bg-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold">
                  Bot Connection & Webhook Setup
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Connect Telegram directly to this website so the bot replies
                  to{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    /start
                  </code>
                  ,{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-xs">
                    /link
                  </code>
                  , and <span className="font-semibold">I Paid</span> button
                  clicks.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="brand"
                  disabled={runningAction !== null}
                  onClick={async () => {
                    setRunningAction("webhook");
                    try {
                      const res = await triggerSyncWebhook();
                      toast.success(
                        `Telegram webhook connected to ${res.webhookUrl}`,
                      );
                      await qc.invalidateQueries({
                        queryKey: ["admin-dashboard"],
                      });
                    } catch (err) {
                      toast.error(
                        err instanceof Error
                          ? err.message
                          : "Could not connect Telegram webhook.",
                      );
                    } finally {
                      setRunningAction(null);
                    }
                  }}
                >
                  <Link2 className="h-4 w-4" />
                  {runningAction === "webhook"
                    ? "Connecting…"
                    : "Connect Webhook Now"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={runningAction !== null}
                  onClick={async () => {
                    setRunningAction("test");
                    try {
                      await triggerTestMessage();
                      toast.success(
                        "Test message sent to your Telegram admin chat.",
                      );
                    } catch (err) {
                      toast.error(
                        err instanceof Error
                          ? err.message
                          : "Could not send test message.",
                      );
                    } finally {
                      setRunningAction(null);
                    }
                  }}
                >
                  <MessageSquare className="h-4 w-4" />
                  {runningAction === "test"
                    ? "Sending…"
                    : "Send Test Admin Message"}
                </Button>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Bot Token", ok: d.botConfigured },
                { label: "Webhook Secret", ok: d.webhookSecretConfigured },
                { label: "Cron Secret", ok: d.cronSecretConfigured },
                { label: "Admin Chat ID", ok: d.adminChatConfigured },
              ].map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold",
                    item.ok
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-destructive/30 bg-destructive/10 text-destructive",
                  )}
                >
                  <span>{item.label}</span>
                  <span>{item.ok ? "Configured" : "Missing"}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-1.5 rounded-xl border bg-background p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-muted-foreground">
                  Registered Telegram Webhook:
                </span>
                <span className="font-mono text-foreground">
                  {d.webhookInfo?.url
                    ? d.webhookInfo.url
                    : "Not registered yet (click Connect Webhook Now)"}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-muted-foreground">
                  Expected Site Webhook:
                </span>
                <span className="font-mono text-foreground">
                  {d.expectedWebhookUrl ??
                    "Set APP_BASE_URL to your https:// site URL"}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-muted-foreground">
                  Pending Webhook Updates:
                </span>
                <span className="font-semibold text-foreground">
                  {d.webhookInfo?.pendingUpdateCount ?? 0}
                </span>
              </div>
            </div>

            {d.webhookInfo?.lastErrorMessage && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <div>
                  <p className="font-bold">Last Telegram Delivery Error</p>
                  <p className="mt-0.5">{d.webhookInfo.lastErrorMessage}</p>
                </div>
              </div>
            )}
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6">
            <div>
              <h2 className="text-lg font-bold">
                Telegram Automation & Outbox
              </h2>
              <p className="text-sm text-muted-foreground">
                Bot: {d.botUsername ? `@${d.botUsername}` : "Not verified"} ·
                Manually trigger update delivery or due fee reminders.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                variant="outline"
                disabled={runningAction !== null}
                onClick={async () => {
                  setRunningAction("outbox");
                  try {
                    const res = await triggerOutbox();
                    toast.success(
                      `Processed ${res.processedJobs} outbox job(s): ${res.sentCount} sent, ${res.failedCount} failed.`,
                    );
                    await qc.invalidateQueries({
                      queryKey: ["admin-dashboard"],
                    });
                  } catch (err) {
                    toast.error(
                      err instanceof Error ? err.message : "Outbox run failed.",
                    );
                  } finally {
                    setRunningAction(null);
                  }
                }}
              >
                <Send className="h-4 w-4" />
                {runningAction === "outbox"
                  ? "Processing…"
                  : "Process Update Outbox"}
              </Button>
              <Button
                type="button"
                variant="brand"
                disabled={runningAction !== null}
                onClick={async () => {
                  setRunningAction("reminders");
                  try {
                    const res = await triggerReminders({
                      data: { bypassFrequencyCheck: false },
                    });
                    toast.success(
                      `Sent ${res.sentCount} reminder(s), skipped ${res.skippedPaidOrPending} paid/pending.`,
                    );
                    await qc.invalidateQueries({
                      queryKey: ["admin-dashboard"],
                    });
                  } catch (err) {
                    toast.error(
                      err instanceof Error
                        ? err.message
                        : "Reminder run failed.",
                    );
                  } finally {
                    setRunningAction(null);
                  }
                }}
              >
                <BellRing className="h-4 w-4" />
                {runningAction === "reminders"
                  ? "Sending…"
                  : "Send Due Fee Reminders"}
              </Button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border bg-card p-6">
              <h3 className="text-base font-bold">
                Registered Telegram Subscribers ({d.subscribers.length})
              </h3>
              {d.subscribers.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  No Telegram users have started the bot yet.
                </p>
              ) : (
                <div className="mt-3 divide-y rounded-xl border bg-background">
                  {d.subscribers.map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                    >
                      <div>
                        <p className="font-semibold">{sub.displayName}</p>
                        <p className="text-xs text-muted-foreground">
                          {sub.telegram_username
                            ? `@${sub.telegram_username}`
                            : `TG ID ${sub.telegram_user_id}`}
                          {sub.profileName
                            ? ` · Linked to ${sub.profileName}`
                            : " · Not linked to web profile"}
                        </p>
                      </div>
                      <StatusBadge
                        status={
                          sub.bot_blocked
                            ? "BLOCKED"
                            : sub.is_active
                              ? "SENT"
                              : "UNPAID"
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="rounded-2xl border bg-card p-6">
              <h3 className="text-base font-bold">
                Website Update Outbox History
              </h3>
              {d.outbox.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  New published JAG posts will appear here automatically.
                </p>
              ) : (
                <div className="mt-3 divide-y rounded-xl border bg-background">
                  {d.outbox.map((job) => (
                    <div key={job.id} className="px-4 py-3 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{job.postTitle}</span>
                        <StatusBadge status={job.status} />
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Attempts: {job.attempt_count}/{job.max_attempts} ·
                        Created {job.created_at.slice(0, 16).replace("T", " ")}
                      </p>
                      {job.last_error && (
                        <p className="mt-1 text-xs text-destructive">
                          {job.last_error}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <section className="rounded-2xl border bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold">
                Recent Fee Reminder Deliveries
              </h3>
              <p className="text-xs text-muted-foreground">
                Failed/Blocked deliveries: {failedRemindersCount} reminders ·{" "}
                {failedPostDeliveriesCount} post updates
              </p>
            </div>
            {d.reminderDeliveries.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                No fee reminders sent yet.
              </p>
            ) : (
              <div className="mt-3 divide-y rounded-xl border bg-background">
                {d.reminderDeliveries.slice(0, 25).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm"
                  >
                    <div>
                      <span className="font-semibold">
                        {item.subscriberName}
                      </span>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {item.semesterName} ·{" "}
                        {item.sent_at.slice(0, 16).replace("T", " ")}
                      </span>
                      {item.error_message && (
                        <p className="text-xs text-destructive">
                          {item.error_message}
                        </p>
                      )}
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
