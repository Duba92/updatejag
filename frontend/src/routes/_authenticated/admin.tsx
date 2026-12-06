import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  BellRing,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  CreditCard,
  Download,
  ImagePlus,
  Images,
  KeyRound,
  Link2,
  MessageSquare,
  Pencil,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  UserMinus,
  UserPlus,
  Users,
  Wallet,
  XCircle,
} from "lucide-react";
import {
  addBannerImage,
  claimInitialAdmin,
  deleteBannerImage,
  deleteMemberAccount,
  getAdminDashboard,
  getMyAdminAccess,
  moveBannerImage,
  resetMemberPassword,
  runOutboxNow,
  runRemindersNow,
  saveBannerInterval,
  savePaymentMethods,
  saveSemesterConfig,
  sendTestTelegramMessage,
  setMemberAdminRole,
  syncTelegramWebhook,
  updateMemberAccount,
  verifyPayment,
} from "@/lib/admin.functions";
import { ACADEMIC_YEARS, IMAGE_TYPES, validateFile } from "@/lib/constants";
import { translateAcademicYear, useLang } from "@/lib/i18n";
import { uploadFile } from "@/lib/media";
import { type PaymentMethodItem } from "@/lib/payment-methods";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BackButton } from "@/components/jag/BackButton";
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
  const submitPaymentMethods = useServerFn(savePaymentMethods);
  const submitVerification = useServerFn(verifyPayment);
  const submitMemberPasswordReset = useServerFn(resetMemberPassword);
  const submitMemberUpdate = useServerFn(updateMemberAccount);
  const submitMemberDelete = useServerFn(deleteMemberAccount);
  const submitSetAdminRole = useServerFn(setMemberAdminRole);
  const triggerReminders = useServerFn(runRemindersNow);
  const triggerOutbox = useServerFn(runOutboxNow);
  const triggerSyncWebhook = useServerFn(syncTelegramWebhook);
  const triggerTestMessage = useServerFn(sendTestTelegramMessage);
  const submitAddBanner = useServerFn(addBannerImage);
  const submitDeleteBanner = useServerFn(deleteBannerImage);
  const submitMoveBanner = useServerFn(moveBannerImage);
  const submitBannerInterval = useServerFn(saveBannerInterval);

  const [tab, setTab] = useState<AdminTab>("association");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [bootstrapSecret, setBootstrapSecret] = useState("");
  const [claiming, setClaiming] = useState(false);

  const [editingSemesterId, setEditingSemesterId] = useState<
    string | undefined
  >(undefined);
  const [semesterFormOpen, setSemesterFormOpen] = useState(false);
  const [semesterForm, setSemesterForm] = useState({
    name: "",
    startDate: "",
    endDate: "",
    contributionAmountEtb: "100",
    paymentInstructions: "",
    reminderFrequencyHours: "72",
    remindersEnabled: true,
  });
  const [savingSemester, setSavingSemester] = useState(false);
  const [pmOpen, setPmOpen] = useState(false);
  const [bannersOpen, setBannersOpen] = useState(false);
  const [adminsOpen, setAdminsOpen] = useState(false);
  const [adminCandidateSearch, setAdminCandidateSearch] = useState("");
  const [roleBusyUserId, setRoleBusyUserId] = useState<string | null>(null);
  const [membersOpen, setMembersOpen] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);
  const [bannerBusyId, setBannerBusyId] = useState<string | null>(null);
  const [bannerIntervalInput, setBannerIntervalInput] = useState("5");
  const [savingBannerInterval, setSavingBannerInterval] = useState(false);
  const [pmMethods, setPmMethods] = useState<PaymentMethodItem[]>([
    { methodName: "", accountNumber: "", accountHolder: "" },
  ]);
  const [pmInitialized, setPmInitialized] = useState(false);
  const [savingPm, setSavingPm] = useState(false);
  const [noteByDeclarationId, setNoteByDeclarationId] = useState<
    Record<string, string>
  >({});
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [memberSearch, setMemberSearch] = useState("");
  const [memberYearFilter, setMemberYearFilter] = useState<string>("ALL");
  const [memberPaymentFilter, setMemberPaymentFilter] = useState<
    "ALL" | "PAID" | "UNPAID" | "PENDING_VERIFICATION" | "GRADUATED"
  >("ALL");
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [editMemberForm, setEditMemberForm] = useState({
    fullName: "",
    phone: "",
    university: "",
    department: "",
    academicYear: "",
    newPassword: "",
  });
  const [savingMemberEdit, setSavingMemberEdit] = useState(false);
  const [confirmDeleteMemberId, setConfirmDeleteMemberId] = useState<
    string | null
  >(null);
  const [deletingMemberId, setDeletingMemberId] = useState<string | null>(null);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [resetResultByUserId, setResetResultByUserId] = useState<
    Record<
      string,
      { temporaryPassword: string; deliveredViaTelegram: boolean } | null
    >
  >({});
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

  useEffect(() => {
    const dash = dashboardQuery.data;
    if (!dash) return;
    setBannerIntervalInput(String(dash.bannerIntervalSeconds ?? 5));
    if (pmInitialized) return;
    setPmMethods(
      dash.paymentMethods.length > 0
        ? dash.paymentMethods.map((m) => ({
            methodName: m.methodName,
            accountNumber: m.accountNumber,
            accountHolder: m.accountHolder ?? "",
          }))
        : [{ methodName: "", accountNumber: "", accountHolder: "" }],
    );
    setPmInitialized(true);
  }, [dashboardQuery.data, pmInitialized]);

  if (accessQuery.isLoading) {
    return (
      <div className="mx-auto mt-10 h-96 max-w-6xl animate-pulse rounded-3xl bg-muted" />
    );
  }

  const access = accessQuery.data;

  if (!access?.isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-14">
        <BackButton fallbackTo="/" />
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
      reminderFrequencyHours: "72",
      remindersEnabled: true,
    });
  };

  const loadSemesterIntoForm = (sem: (typeof d.semesters)[number]) => {
    setEditingSemesterId(sem.id);
    setSemesterFormOpen(true);
    setSemesterForm({
      name: sem.name,
      startDate: sem.start_date,
      endDate: sem.end_date,
      contributionAmountEtb: String(sem.contribution_amount_etb),
      paymentInstructions: sem.payment_instructions,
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
          reminderFrequencyHours: freq,
          remindersEnabled: semesterForm.remindersEnabled,
        },
      });
      toast.success(
        editingSemesterId ? "Semester updated" : "Semester created",
      );
      resetSemesterForm();
      setSemesterFormOpen(false);
      setPmInitialized(false);
      await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
      await qc.invalidateQueries({ queryKey: ["public-donation-info"] });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save semester.",
      );
    } finally {
      setSavingSemester(false);
    }
  };

  const handleSavePaymentMethods = async (e: React.FormEvent) => {
    e.preventDefault();
    const validMethods = pmMethods
      .map((m) => ({
        methodName: m.methodName.trim(),
        accountNumber: m.accountNumber.trim(),
        accountHolder: m.accountHolder?.trim() || null,
      }))
      .filter((m) => m.methodName.length >= 2 && m.accountNumber.length >= 2);

    if (validMethods.length === 0) {
      return void toast.error(t("admin.pmValidation"));
    }

    setSavingPm(true);
    try {
      const targetSemId = d.activeSemester?.id ?? d.semesters[0]?.id;
      const saved = await submitPaymentMethods({
        data: {
          methods: validMethods,
          ...(targetSemId ? { semesterId: targetSemId } : {}),
        },
      });
      setPmMethods(
        saved.paymentMethods.length > 0
          ? saved.paymentMethods.map((m) => ({
              methodName: m.methodName,
              accountNumber: m.accountNumber,
              accountHolder: m.accountHolder ?? "",
            }))
          : [{ methodName: "", accountNumber: "", accountHolder: "" }],
      );
      toast.success(t("admin.pmSaved"));
      await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
      await qc.invalidateQueries({ queryKey: ["public-donation-info"] });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save payment methods.",
      );
    } finally {
      setSavingPm(false);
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

  const adminMembers = d.members.filter((m) => m.isAdmin);
  const adminSearchQ = adminCandidateSearch.trim().toLowerCase();
  const adminCandidates = d.members
    .filter((m) => !m.isAdmin)
    .filter((m) => {
      if (!adminSearchQ) return true;
      const phoneDigits = (m.phone ?? "").replace(/\D/g, "");
      const qDigits = adminSearchQ.replace(/\D/g, "");
      const qLocal = qDigits.startsWith("0") ? qDigits.slice(1) : qDigits;
      return (
        m.fullName.toLowerCase().includes(adminSearchQ) ||
        (m.phone ?? "").toLowerCase().includes(adminSearchQ) ||
        (qLocal.length >= 4 && phoneDigits.includes(qLocal)) ||
        (m.department ?? "").toLowerCase().includes(adminSearchQ)
      );
    });

  const handleChangeAdminRole = async (
    targetUserId: string,
    makeAdmin: boolean,
  ) => {
    setRoleBusyUserId(targetUserId);
    try {
      await submitSetAdminRole({ data: { targetUserId, makeAdmin } });
      toast.success(
        makeAdmin ? t("admin.adminsPromoted") : t("admin.adminsDemoted"),
      );
      await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
      await qc.invalidateQueries({ queryKey: ["admin-access"] });
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Could not update administrator role.",
      );
    } finally {
      setRoleBusyUserId(null);
    }
  };

  const yearScopedMembers = d.members.filter((m) => {
    if (memberYearFilter === "ALL") return true;
    if (memberYearFilter === "Graduated") return m.isGraduated;
    return (m.academicYear ?? "") === memberYearFilter;
  });

  const filteredMembers = yearScopedMembers.filter((m) => {
    if (memberPaymentFilter === "PAID" && m.paymentStatus !== "PAID") {
      return false;
    }
    if (
      memberPaymentFilter === "UNPAID" &&
      (m.isGraduated ||
        (m.paymentStatus !== "UNPAID" && m.paymentStatus !== "REJECTED"))
    ) {
      return false;
    }
    if (
      memberPaymentFilter === "PENDING_VERIFICATION" &&
      m.paymentStatus !== "PENDING_VERIFICATION"
    ) {
      return false;
    }
    if (memberPaymentFilter === "GRADUATED" && !m.isGraduated) {
      return false;
    }

    const q = memberSearch.trim().toLowerCase();
    if (!q) return true;
    const phoneDigits = (m.phone ?? "").replace(/\D/g, "");
    const qDigits = q.replace(/\D/g, "");
    const qLocalDigits = qDigits.startsWith("0") ? qDigits.slice(1) : qDigits;
    const phoneMatches =
      (m.phone ?? "").toLowerCase().includes(q) ||
      (qLocalDigits.length >= 4 && phoneDigits.includes(qLocalDigits));
    return (
      m.fullName.toLowerCase().includes(q) ||
      phoneMatches ||
      (m.department ?? "").toLowerCase().includes(q) ||
      (m.university ?? "").toLowerCase().includes(q) ||
      (m.academicYear ?? "").toLowerCase().includes(q) ||
      (m.telegramUsername ?? "").toLowerCase().includes(q)
    );
  });

  const currentPdfScope = (() => {
    if (memberPaymentFilter === "PAID") {
      return { label: "paid-members", title: "Confirmed Paid Members" };
    }
    if (memberPaymentFilter === "UNPAID") {
      return {
        label: "unpaid-members",
        title: "Unpaid Members (Excluding Graduated)",
      };
    }
    if (memberPaymentFilter === "PENDING_VERIFICATION") {
      return {
        label: "pending-members",
        title: "Pending Verification Members",
      };
    }
    if (memberPaymentFilter === "GRADUATED") {
      return {
        label: "graduated-members",
        title: "Graduated Members (Exempt)",
      };
    }
    return { label: "all-members", title: "All Registered Members" };
  })();

  const hasActiveMemberFilter =
    memberSearch.trim().length > 0 ||
    memberYearFilter !== "ALL" ||
    memberPaymentFilter !== "ALL";

  const downloadMembersPdf = async (
    rows: typeof d.members,
    scopeLabel: string,
    scopeTitle: string,
  ) => {
    if (import.meta.env.SSR) return;
    if (rows.length === 0) {
      toast.error(t("admin.membersEmpty"));
      return;
    }

    setExportingPdf(true);
    try {
      const [{ jsPDF }, { default: autoTable }] = await Promise.all([
        import("jspdf"),
        import("jspdf-autotable"),
      ]);

      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      const yearLabel =
        memberYearFilter === "ALL" ? "All Academic Years" : memberYearFilter;
      const cleanCell = (raw: string | null | undefined) =>
        (raw ?? "").replace(/[\r\n]+/g, " ").trim() || "—";

      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.setTextColor(20, 83, 45);
      doc.text("Jatani Ali Generation (JAG) Students Association", 14, 15);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      doc.text(
        `${scopeTitle}  |  Academic Year: ${yearLabel}  |  Members: ${rows.length}  |  Generated: ${d.today}`,
        14,
        22,
      );

      const includePaymentCols =
        memberPaymentFilter !== "ALL" &&
        memberPaymentFilter !== "GRADUATED" &&
        memberYearFilter !== "Graduated" &&
        memberYearFilter !== "Graduate";

      const body = rows.map((m, idx) => {
        const effectivePayment =
          m.isGraduated && m.paymentStatus !== "PAID"
            ? "EXEMPT (Graduated)"
            : m.paymentStatus;
        const telegramLabel = m.telegramUsername
          ? `@${m.telegramUsername}`
          : m.telegramLinked
            ? "Linked"
            : "Not linked";
        return includePaymentCols
          ? [
              String(idx + 1),
              cleanCell(m.fullName),
              cleanCell(m.phone),
              cleanCell(m.department),
              cleanCell(m.academicYear),
              effectivePayment,
              cleanCell(m.paymentSemesterName),
              telegramLabel,
            ]
          : [
              String(idx + 1),
              cleanCell(m.fullName),
              cleanCell(m.phone),
              cleanCell(m.department),
              cleanCell(m.academicYear),
              telegramLabel,
            ];
      });

      const headRow = includePaymentCols
        ? [
            "#",
            "Full Name",
            "Phone",
            "Department",
            "Year",
            "Payment Status",
            "Semester",
            "Telegram",
          ]
        : ["#", "Full Name", "Phone", "Department", "Year", "Telegram"];

      const columnStyles: Record<
        number,
        { cellWidth: number; halign?: "center" }
      > = includePaymentCols
        ? {
            0: { cellWidth: 10, halign: "center" },
            1: { cellWidth: 50 },
            2: { cellWidth: 35 },
            3: { cellWidth: 46 },
            4: { cellWidth: 30 },
            5: { cellWidth: 38 },
            6: { cellWidth: 34 },
            7: { cellWidth: 26 },
          }
        : {
            0: { cellWidth: 12, halign: "center" },
            1: { cellWidth: 72 },
            2: { cellWidth: 46 },
            3: { cellWidth: 64 },
            4: { cellWidth: 38 },
            5: { cellWidth: 37 },
          };

      autoTable(doc, {
        startY: 27,
        head: [headRow],
        body,
        styles: {
          fontSize: 8.5,
          cellPadding: 2.2,
          overflow: "linebreak",
          valign: "middle",
        },
        headStyles: {
          fillColor: [20, 83, 45],
          textColor: 255,
          fontStyle: "bold",
        },
        alternateRowStyles: {
          fillColor: [245, 248, 246],
        },
        columnStyles,
        didDrawPage: (hookData) => {
          const pageCount = doc.getNumberOfPages();
          doc.setFontSize(8);
          doc.setTextColor(120, 120, 120);
          doc.text(
            `Page ${hookData.pageNumber} of ${pageCount}`,
            doc.internal.pageSize.getWidth() - 14,
            doc.internal.pageSize.getHeight() - 8,
            { align: "right" },
          );
        },
      });

      const yearSlug =
        memberYearFilter === "ALL"
          ? "all-years"
          : memberYearFilter.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      doc.save(`jag-${scopeLabel}-${yearSlug}-${d.today}.pdf`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not generate PDF export.",
      );
    } finally {
      setExportingPdf(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <BackButton fallbackTo="/" />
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
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span>{t("admin.kpiPaid")}</span>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-emerald-600">
                {paidCount}
              </p>
            </div>
            <div className="border-l pl-3">
              <span className="block text-xs font-semibold text-muted-foreground">
                {t("admin.kpiUnpaid")}
              </span>
              <p className="mt-2 text-2xl font-extrabold text-amber-600">
                {d.unpaidMembers.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-4">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Wallet className="h-4 w-4 text-brand" />
              {t("admin.kpiBalance")}
            </span>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-7 px-2.5 text-xs"
              asChild
            >
              <Link to="/withdraw">
                <ArrowDownToLine className="h-3.5 w-3.5" />
                {t("admin.withdrawBtn")}
              </Link>
            </Button>
          </div>
          <p className="mt-2 text-2xl font-extrabold">
            {d.balanceEtb.toLocaleString()} ETB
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
        <div className="mt-8 grid gap-8 lg:grid-cols-[420px_1fr]">
          {/* Left column: Payment Methods & Semester Configuration */}
          <div className="space-y-6">
            <section className="rounded-2xl border bg-card p-4">
              <Button
                type="button"
                variant={pmOpen ? "secondary" : "outline"}
                className="h-auto w-full justify-between px-4 py-3 text-left"
                onClick={() => setPmOpen((v) => !v)}
                aria-expanded={pmOpen}
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Wallet className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">
                      {t("admin.pmTitle")}
                    </span>
                    {d.paymentMethods.length > 0 && (
                      <span className="block text-xs font-normal text-muted-foreground">
                        {d.paymentMethods.length} account
                        {d.paymentMethods.length === 1 ? "" : "s"} registered
                      </span>
                    )}
                  </span>
                </span>
                {pmOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </Button>

              {pmOpen && (
                <form
                  onSubmit={handleSavePaymentMethods}
                  className="mt-4 space-y-3 border-t pt-4"
                >
                  {pmMethods.map((method, idx) => (
                    <div
                      key={idx}
                      className="space-y-2 rounded-xl border bg-background p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-muted-foreground">
                          #{idx + 1}
                        </span>
                        {pmMethods.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              setPmMethods((cur) =>
                                cur.filter((_, i) => i !== idx),
                              )
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-destructive hover:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            {t("admin.pmRemoveBtn")}
                          </button>
                        )}
                      </div>
                      <div>
                        <Label htmlFor={`pm-name-${idx}`}>
                          {t("admin.pmMethodName")}
                        </Label>
                        <Input
                          id={`pm-name-${idx}`}
                          required
                          value={method.methodName}
                          onChange={(e) =>
                            setPmMethods((cur) =>
                              cur.map((item, i) =>
                                i === idx
                                  ? { ...item, methodName: e.target.value }
                                  : item,
                              ),
                            )
                          }
                          placeholder="e.g. CBE / Telebirr / Coopbank"
                        />
                      </div>
                      <div>
                        <Label htmlFor={`pm-acct-${idx}`}>
                          {t("admin.pmAccountNumber")}
                        </Label>
                        <Input
                          id={`pm-acct-${idx}`}
                          required
                          value={method.accountNumber}
                          onChange={(e) =>
                            setPmMethods((cur) =>
                              cur.map((item, i) =>
                                i === idx
                                  ? { ...item, accountNumber: e.target.value }
                                  : item,
                              ),
                            )
                          }
                          placeholder="e.g. 1000123456789 / 0912345678"
                        />
                      </div>
                      <div>
                        <Label htmlFor={`pm-holder-${idx}`}>
                          {t("admin.pmAccountHolder")}
                        </Label>
                        <Input
                          id={`pm-holder-${idx}`}
                          value={method.accountHolder ?? ""}
                          onChange={(e) =>
                            setPmMethods((cur) =>
                              cur.map((item, i) =>
                                i === idx
                                  ? { ...item, accountHolder: e.target.value }
                                  : item,
                              ),
                            )
                          }
                          placeholder="e.g. JAG Students Association"
                        />
                      </div>
                    </div>
                  ))}

                  {pmMethods.length < 10 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() =>
                        setPmMethods((cur) => [
                          ...cur,
                          {
                            methodName: "",
                            accountNumber: "",
                            accountHolder: "",
                          },
                        ])
                      }
                    >
                      <Plus className="h-4 w-4" />
                      {t("admin.pmAddBtn").replace(/^\+\s*/, "")}
                    </Button>
                  )}

                  <Button
                    type="submit"
                    variant="brand"
                    className="w-full"
                    disabled={savingPm}
                  >
                    {savingPm ? t("admin.pmSaving") : t("admin.pmSaveBtn")}
                  </Button>
                </form>
              )}
            </section>

            <section className="rounded-2xl border bg-card p-4">
              <Button
                type="button"
                variant={semesterFormOpen ? "secondary" : "outline"}
                className="h-auto w-full justify-between px-4 py-3 text-left"
                onClick={() => setSemesterFormOpen((v) => !v)}
                aria-expanded={semesterFormOpen}
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <CalendarRange className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-bold">
                    {editingSemesterId ? "Edit Semester" : "Configure Semester"}
                  </span>
                </span>
                {semesterFormOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </Button>

              {semesterFormOpen && (
                <div className="mt-4 border-t pt-4">
                  {editingSemesterId && (
                    <div className="mb-3 flex justify-end">
                      <button
                        type="button"
                        onClick={resetSemesterForm}
                        className="text-xs font-semibold text-brand hover:underline"
                      >
                        + New semester
                      </button>
                    </div>
                  )}
                  <form onSubmit={handleSaveSemester} className="space-y-4">
                    <div>
                      <Label htmlFor="sem-name">Semester name</Label>
                      <Input
                        id="sem-name"
                        required
                        value={semesterForm.name}
                        onChange={(e) =>
                          setSemesterForm({
                            ...semesterForm,
                            name: e.target.value,
                          })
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
                      <Label htmlFor="sem-inst">
                        Payment instructions (optional)
                      </Label>
                      <Textarea
                        id="sem-inst"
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
                </div>
              )}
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

            <section className="rounded-2xl border bg-card p-4">
              <Button
                type="button"
                variant={bannersOpen ? "secondary" : "outline"}
                className="h-auto w-full justify-between px-4 py-3 text-left"
                onClick={() => setBannersOpen((v) => !v)}
                aria-expanded={bannersOpen}
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Images className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">
                      {t("admin.bannersTitle")}
                    </span>
                    <span className="block text-xs font-normal text-muted-foreground">
                      {d.banners.length > 0
                        ? `${d.banners.length} slide${d.banners.length === 1 ? "" : "s"} · ${d.bannerIntervalSeconds}s`
                        : "Default banner active"}
                    </span>
                  </span>
                </span>
                {bannersOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </Button>

              {bannersOpen && (
                <div className="mt-4 space-y-4 border-t pt-4">
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-brand/50 bg-brand/5 px-4 py-3 text-sm font-semibold text-brand transition hover:bg-brand/10">
                    <ImagePlus className="h-4 w-4" />
                    <span>
                      {uploadingBanner
                        ? t("admin.bannersUploading")
                        : t("admin.bannersAddBtn")}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      disabled={uploadingBanner}
                      className="sr-only"
                      onChange={async (e) => {
                        const files = Array.from(e.target.files ?? []);
                        e.target.value = "";
                        if (files.length === 0) return;
                        setUploadingBanner(true);
                        let addedCount = 0;
                        try {
                          for (const file of files) {
                            const err = validateFile(file, IMAGE_TYPES, 8);
                            if (err) {
                              toast.error(`${file.name}: ${err}`);
                              continue;
                            }
                            const uploaded = await uploadFile(
                              "post-images",
                              file,
                              file.name,
                            );
                            await submitAddBanner({
                              data: { imageRef: uploaded.ref },
                            });
                            addedCount++;
                          }
                          if (addedCount > 0) {
                            toast.success(t("admin.bannersAdded"));
                            await qc.invalidateQueries({
                              queryKey: ["admin-dashboard"],
                            });
                            await qc.invalidateQueries({
                              queryKey: ["public-banners"],
                            });
                          }
                        } catch (err) {
                          toast.error(
                            err instanceof Error
                              ? err.message
                              : "Could not upload banner image.",
                          );
                        } finally {
                          setUploadingBanner(false);
                        }
                      }}
                    />
                  </label>

                  <form
                    className="flex items-end gap-2"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const seconds = Math.round(Number(bannerIntervalInput));
                      if (
                        !Number.isFinite(seconds) ||
                        seconds < 2 ||
                        seconds > 60
                      ) {
                        return void toast.error(
                          "Enter between 2 and 60 seconds.",
                        );
                      }
                      setSavingBannerInterval(true);
                      try {
                        await submitBannerInterval({
                          data: { intervalSeconds: seconds },
                        });
                        toast.success(t("admin.bannersIntervalSaved"));
                        await qc.invalidateQueries({
                          queryKey: ["admin-dashboard"],
                        });
                        await qc.invalidateQueries({
                          queryKey: ["public-banners"],
                        });
                      } catch (err) {
                        toast.error(
                          err instanceof Error
                            ? err.message
                            : "Could not save interval.",
                        );
                      } finally {
                        setSavingBannerInterval(false);
                      }
                    }}
                  >
                    <div className="flex-1">
                      <Label htmlFor="banner-interval-sec" className="text-xs">
                        {t("admin.bannersIntervalLabel")}
                      </Label>
                      <Input
                        id="banner-interval-sec"
                        type="number"
                        min={2}
                        max={60}
                        step={1}
                        required
                        value={bannerIntervalInput}
                        onChange={(e) => setBannerIntervalInput(e.target.value)}
                        className="mt-1 h-8 text-xs"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="sm"
                      variant="outline"
                      className="h-8"
                      disabled={savingBannerInterval}
                    >
                      {t("admin.bannersIntervalSave")}
                    </Button>
                  </form>

                  {d.banners.length === 0 ? (
                    <p className="rounded-xl border border-dashed p-3 text-xs text-muted-foreground">
                      {t("admin.bannersDefaultNote")}
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {d.banners.map((banner, idx) => (
                        <div
                          key={banner.id}
                          className="flex items-center gap-3 rounded-xl border bg-background p-2.5"
                        >
                          <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-muted">
                            {banner.imageUrl ? (
                              <img
                                src={banner.imageUrl}
                                alt={banner.caption || `Banner ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                            ) : null}
                          </div>
                          <div className="min-w-0 flex-1 text-xs">
                            <p className="font-bold">Banner #{idx + 1}</p>
                            <p className="text-muted-foreground">
                              Shows for {d.bannerIntervalSeconds}s
                            </p>
                          </div>
                          <div className="flex shrink-0 items-center gap-1">
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="h-7 w-7"
                              disabled={idx === 0 || bannerBusyId !== null}
                              aria-label="Move banner up"
                              onClick={async () => {
                                setBannerBusyId(banner.id);
                                try {
                                  await submitMoveBanner({
                                    data: {
                                      bannerId: banner.id,
                                      direction: "up",
                                    },
                                  });
                                  await qc.invalidateQueries({
                                    queryKey: ["admin-dashboard"],
                                  });
                                  await qc.invalidateQueries({
                                    queryKey: ["public-banners"],
                                  });
                                } catch (err) {
                                  toast.error(
                                    err instanceof Error
                                      ? err.message
                                      : "Could not move banner.",
                                  );
                                } finally {
                                  setBannerBusyId(null);
                                }
                              }}
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="h-7 w-7"
                              disabled={
                                idx === d.banners.length - 1 ||
                                bannerBusyId !== null
                              }
                              aria-label="Move banner down"
                              onClick={async () => {
                                setBannerBusyId(banner.id);
                                try {
                                  await submitMoveBanner({
                                    data: {
                                      bannerId: banner.id,
                                      direction: "down",
                                    },
                                  });
                                  await qc.invalidateQueries({
                                    queryKey: ["admin-dashboard"],
                                  });
                                  await qc.invalidateQueries({
                                    queryKey: ["public-banners"],
                                  });
                                } catch (err) {
                                  toast.error(
                                    err instanceof Error
                                      ? err.message
                                      : "Could not move banner.",
                                  );
                                } finally {
                                  setBannerBusyId(null);
                                }
                              }}
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              type="button"
                              size="icon"
                              variant="ghost"
                              className="h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive"
                              disabled={bannerBusyId !== null}
                              aria-label="Remove banner"
                              onClick={async () => {
                                setBannerBusyId(banner.id);
                                try {
                                  await submitDeleteBanner({
                                    data: { bannerId: banner.id },
                                  });
                                  toast.success(t("admin.bannersDeleted"));
                                  await qc.invalidateQueries({
                                    queryKey: ["admin-dashboard"],
                                  });
                                  await qc.invalidateQueries({
                                    queryKey: ["public-banners"],
                                  });
                                } catch (err) {
                                  toast.error(
                                    err instanceof Error
                                      ? err.message
                                      : "Could not remove banner.",
                                  );
                                } finally {
                                  setBannerBusyId(null);
                                }
                              }}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            <section className="rounded-2xl border bg-card p-4">
              <Button
                type="button"
                variant={adminsOpen ? "secondary" : "outline"}
                className="h-auto w-full justify-between px-4 py-3 text-left"
                onClick={() => setAdminsOpen((v) => !v)}
                aria-expanded={adminsOpen}
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">
                      {t("admin.adminsTitle")} ({adminMembers.length})
                    </span>
                    <span className="block text-xs font-normal text-muted-foreground">
                      Add admins or change to member
                    </span>
                  </span>
                </span>
                {adminsOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </Button>

              {adminsOpen && (
                <div className="mt-4 space-y-4 border-t pt-4">
                  <p className="text-xs text-muted-foreground">
                    {t("admin.adminsDesc")}
                  </p>

                  <div className="space-y-2">
                    {adminMembers.map((adm) => (
                      <div
                        key={adm.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background p-3 text-sm"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Link
                              to="/profile/$id"
                              params={{ id: adm.id }}
                              className="font-bold hover:text-brand hover:underline"
                            >
                              {adm.fullName}
                            </Link>
                            {adm.isCurrentUser && (
                              <span className="rounded-md border bg-muted px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                                {t("admin.membersYouBadge")}
                              </span>
                            )}
                          </div>
                          <p className="truncate text-xs text-muted-foreground">
                            {[adm.phone, adm.department]
                              .filter(Boolean)
                              .join(" · ") || "JAG administrator"}
                          </p>
                        </div>
                        {!adm.isCurrentUser && (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-7 px-2.5 text-xs"
                            disabled={
                              roleBusyUserId !== null ||
                              adminMembers.length <= 1
                            }
                            onClick={() =>
                              void handleChangeAdminRole(adm.id, false)
                            }
                          >
                            <UserMinus className="h-3.5 w-3.5" />
                            {t("admin.adminsSetMember")}
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 border-t pt-3">
                    <Input
                      type="search"
                      value={adminCandidateSearch}
                      onChange={(e) => setAdminCandidateSearch(e.target.value)}
                      placeholder={t("admin.adminsAddPlaceholder")}
                      className="h-8 text-xs"
                    />
                    <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
                      {adminCandidates.length === 0 ? (
                        <p className="rounded-xl border border-dashed p-3 text-center text-xs text-muted-foreground">
                          {t("admin.adminsNoCandidates")}
                        </p>
                      ) : (
                        adminCandidates.slice(0, 25).map((candidate) => (
                          <div
                            key={candidate.id}
                            className="flex items-center justify-between gap-2 rounded-xl border bg-background px-3 py-2 text-xs"
                          >
                            <div className="min-w-0">
                              <Link
                                to="/profile/$id"
                                params={{ id: candidate.id }}
                                className="block truncate font-bold hover:text-brand hover:underline"
                              >
                                {candidate.fullName}
                              </Link>
                              <p className="truncate text-muted-foreground">
                                {[candidate.phone, candidate.department]
                                  .filter(Boolean)
                                  .join(" · ") || "JAG member"}
                              </p>
                            </div>
                            <Button
                              type="button"
                              size="sm"
                              variant="brand"
                              className="h-7 shrink-0 px-2.5 text-xs"
                              disabled={roleBusyUserId !== null}
                              onClick={() =>
                                void handleChangeAdminRole(candidate.id, true)
                              }
                            >
                              <UserPlus className="h-3.5 w-3.5" />
                              {t("admin.adminsMakeAdmin")}
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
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
                            {decl.memberProfileId ? (
                              <Link
                                to="/profile/$id"
                                params={{ id: decl.memberProfileId }}
                                className="font-bold hover:text-brand hover:underline"
                              >
                                {decl.memberName}
                              </Link>
                            ) : (
                              <span className="font-bold">
                                {decl.memberName}
                              </span>
                            )}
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

            <section className="rounded-2xl border bg-card p-4">
              <Button
                type="button"
                variant={membersOpen ? "secondary" : "outline"}
                className="h-auto w-full justify-between px-4 py-3 text-left"
                onClick={() => setMembersOpen((v) => !v)}
                aria-expanded={membersOpen}
              >
                <span className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <Users className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-bold">
                    {t("admin.pwResetTitle")} ({filteredMembers.length})
                  </span>
                </span>
                {membersOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </Button>

              {membersOpen && (
                <div className="mt-4 border-t pt-4">
                  <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
                    <Input
                      type="search"
                      name="jag-directory-search"
                      autoComplete="off"
                      spellCheck={false}
                      value={memberSearch}
                      onChange={(e) => setMemberSearch(e.target.value)}
                      placeholder={t("admin.pwResetSearch")}
                      className="h-9 flex-1 text-sm"
                    />
                    <select
                      aria-label={t("admin.membersFilterYear")}
                      value={memberYearFilter}
                      onChange={(e) => setMemberYearFilter(e.target.value)}
                      className="h-9 rounded-md border bg-background px-3 text-xs font-semibold"
                    >
                      <option value="ALL">{t("admin.membersAllYears")}</option>
                      {ACADEMIC_YEARS.map((y) => (
                        <option key={y} value={y}>
                          {translateAcademicYear(y, lang)}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label={t("admin.membersFilterStatus")}
                      value={memberPaymentFilter}
                      onChange={(e) =>
                        setMemberPaymentFilter(
                          e.target.value as typeof memberPaymentFilter,
                        )
                      }
                      className="h-9 rounded-md border bg-background px-3 text-xs font-semibold"
                    >
                      <option value="ALL">{t("admin.membersStatusAll")}</option>
                      <option value="PAID">
                        {t("admin.membersStatusPaid")}
                      </option>
                      <option value="UNPAID">
                        {t("admin.membersStatusUnpaid")}
                      </option>
                      <option value="PENDING_VERIFICATION">
                        {t("admin.membersStatusPending")}
                      </option>
                      <option value="GRADUATED">
                        {t("admin.membersStatusGraduated")}
                      </option>
                    </select>
                    <Button
                      type="button"
                      size="sm"
                      variant="brand"
                      className="h-9 shrink-0"
                      disabled={exportingPdf || filteredMembers.length === 0}
                      onClick={() =>
                        void downloadMembersPdf(
                          filteredMembers,
                          currentPdfScope.label,
                          currentPdfScope.title,
                        )
                      }
                    >
                      <Download className="h-3.5 w-3.5" />
                      {t("admin.membersDownloadPdf")} ({filteredMembers.length})
                    </Button>
                    {hasActiveMemberFilter && (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="h-9 shrink-0 text-xs"
                        onClick={() => {
                          setMemberSearch("");
                          setMemberYearFilter("ALL");
                          setMemberPaymentFilter("ALL");
                        }}
                      >
                        {t("admin.membersClearFilters")}
                      </Button>
                    )}
                  </div>

                  <div className="mt-4 max-h-[34rem] space-y-2.5 overflow-y-auto pr-1">
                    {filteredMembers.length === 0 ? (
                      <div className="rounded-xl border border-dashed p-6 text-center text-xs text-muted-foreground">
                        <p>{t("admin.membersEmpty")}</p>
                        {hasActiveMemberFilter && (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="mt-3"
                            onClick={() => {
                              setMemberSearch("");
                              setMemberYearFilter("ALL");
                              setMemberPaymentFilter("ALL");
                            }}
                          >
                            {t("admin.membersClearFilters")}
                          </Button>
                        )}
                      </div>
                    ) : (
                      filteredMembers.map((member) => {
                        const isEditing = editingMemberId === member.id;
                        const isConfirmingDelete =
                          confirmDeleteMemberId === member.id;
                        return (
                          <div
                            key={member.id}
                            className="rounded-xl border bg-background p-3.5 text-sm"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <Link
                                    to="/profile/$id"
                                    params={{ id: member.id }}
                                    className="font-bold hover:text-brand hover:underline"
                                  >
                                    {member.fullName}
                                  </Link>
                                  {member.isAdmin && (
                                    <span className="rounded-md border border-brand/30 bg-brand/10 px-1.5 py-0.5 text-[10px] font-bold text-brand">
                                      {t("admin.membersAdminBadge")}
                                    </span>
                                  )}
                                  {member.isCurrentUser && (
                                    <span className="rounded-md border bg-muted px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground">
                                      {t("admin.membersYouBadge")}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                  {[
                                    member.phone,
                                    member.department,
                                    member.academicYear
                                      ? translateAcademicYear(
                                          member.academicYear,
                                          lang,
                                        )
                                      : null,
                                    member.university,
                                    member.telegramUsername
                                      ? `@${member.telegramUsername}`
                                      : null,
                                  ]
                                    .filter(Boolean)
                                    .join(" · ") || "JAG member"}
                                </p>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {member.isGraduated &&
                                member.paymentStatus !== "PAID" ? (
                                  <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                                    {t("admin.membersGraduatedExempt")}
                                  </span>
                                ) : (
                                  <StatusBadge status={member.paymentStatus} />
                                )}
                                {member.mustChangePassword && (
                                  <span className="rounded-md border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                                    {t("admin.pwResetPendingBadge")}
                                  </span>
                                )}
                                <span
                                  className={cn(
                                    "rounded-md border px-2 py-0.5 text-[11px] font-bold",
                                    member.telegramLinked &&
                                      member.telegramActive
                                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                      : "bg-muted text-muted-foreground",
                                  )}
                                >
                                  {member.telegramLinked
                                    ? t("admin.pwResetLinked")
                                    : t("admin.pwResetNotLinked")}
                                </span>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 px-2 text-xs"
                                  onClick={() => {
                                    setConfirmDeleteMemberId(null);
                                    if (isEditing) {
                                      setEditingMemberId(null);
                                      return;
                                    }
                                    setEditingMemberId(member.id);
                                    setEditMemberForm({
                                      fullName: member.fullName,
                                      phone: member.phone ?? "",
                                      university: member.university ?? "",
                                      department: member.department ?? "",
                                      academicYear: member.academicYear ?? "",
                                      newPassword: "",
                                    });
                                  }}
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  {isEditing
                                    ? t("admin.membersCancelEdit")
                                    : t("admin.membersEditBtn")}
                                </Button>
                                {!member.isCurrentUser && (
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    className="h-7 px-2 text-xs"
                                    disabled={
                                      roleBusyUserId !== null ||
                                      (member.isAdmin &&
                                        adminMembers.length <= 1)
                                    }
                                    onClick={() =>
                                      void handleChangeAdminRole(
                                        member.id,
                                        !member.isAdmin,
                                      )
                                    }
                                  >
                                    {member.isAdmin ? (
                                      <>
                                        <UserMinus className="h-3.5 w-3.5" />
                                        {t("admin.adminsSetMember")}
                                      </>
                                    ) : (
                                      <>
                                        <UserPlus className="h-3.5 w-3.5" />
                                        {t("admin.adminsMakeAdmin")}
                                      </>
                                    )}
                                  </Button>
                                )}
                                {!member.isCurrentUser && (
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    className="h-7 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                                    onClick={() => {
                                      setEditingMemberId(null);
                                      setConfirmDeleteMemberId(
                                        isConfirmingDelete ? null : member.id,
                                      );
                                    }}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    {t("admin.membersDeleteBtn")}
                                  </Button>
                                )}
                              </div>
                            </div>

                            {isConfirmingDelete && (
                              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs">
                                <p className="font-medium text-destructive">
                                  {t("admin.membersDeletePrompt")}
                                </p>
                                <div className="flex items-center gap-2">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    disabled={deletingMemberId === member.id}
                                    onClick={() =>
                                      setConfirmDeleteMemberId(null)
                                    }
                                  >
                                    {t("admin.membersCancelEdit")}
                                  </Button>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="destructive"
                                    disabled={deletingMemberId === member.id}
                                    onClick={async () => {
                                      setDeletingMemberId(member.id);
                                      try {
                                        await submitMemberDelete({
                                          data: { targetUserId: member.id },
                                        });
                                        toast.success(
                                          t("admin.membersDeleted"),
                                        );
                                        setConfirmDeleteMemberId(null);
                                        await qc.invalidateQueries({
                                          queryKey: ["admin-dashboard"],
                                        });
                                      } catch (err) {
                                        toast.error(
                                          err instanceof Error
                                            ? err.message
                                            : "Could not delete member account.",
                                        );
                                      } finally {
                                        setDeletingMemberId(null);
                                      }
                                    }}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    {deletingMemberId === member.id
                                      ? t("admin.membersDeleting")
                                      : t("admin.membersDeleteConfirmBtn")}
                                  </Button>
                                </div>
                              </div>
                            )}

                            {isEditing && (
                              <form
                                className="mt-3 grid gap-2.5 rounded-xl border bg-card p-3 sm:grid-cols-2"
                                onSubmit={async (e) => {
                                  e.preventDefault();
                                  if (
                                    editMemberForm.newPassword.trim() &&
                                    editMemberForm.newPassword.trim().length < 4
                                  ) {
                                    toast.error(t("pw.tooShort"));
                                    return;
                                  }
                                  setSavingMemberEdit(true);
                                  try {
                                    const res = await submitMemberUpdate({
                                      data: {
                                        targetUserId: member.id,
                                        fullName:
                                          editMemberForm.fullName.trim(),
                                        phone:
                                          editMemberForm.phone.trim() || null,
                                        university:
                                          editMemberForm.university.trim(),
                                        department:
                                          editMemberForm.department.trim(),
                                        academicYear:
                                          editMemberForm.academicYear,
                                        newPassword:
                                          editMemberForm.newPassword.trim() ||
                                          null,
                                      },
                                    });
                                    if (
                                      res.passwordChanged &&
                                      res.temporaryPassword
                                    ) {
                                      setResetResultByUserId((prev) => ({
                                        ...prev,
                                        [member.id]: {
                                          temporaryPassword:
                                            res.temporaryPassword!,
                                          deliveredViaTelegram:
                                            res.deliveredViaTelegram,
                                        },
                                      }));
                                    }
                                    toast.success(t("admin.membersUpdated"));
                                    setEditingMemberId(null);
                                    await qc.invalidateQueries({
                                      queryKey: ["admin-dashboard"],
                                    });
                                  } catch (err) {
                                    toast.error(
                                      err instanceof Error
                                        ? err.message
                                        : "Could not update member account.",
                                    );
                                  } finally {
                                    setSavingMemberEdit(false);
                                  }
                                }}
                              >
                                <div>
                                  <Label htmlFor={`edit-name-${member.id}`}>
                                    {t("admin.membersFullName")}
                                  </Label>
                                  <Input
                                    id={`edit-name-${member.id}`}
                                    required
                                    minLength={2}
                                    maxLength={80}
                                    value={editMemberForm.fullName}
                                    onChange={(e) =>
                                      setEditMemberForm({
                                        ...editMemberForm,
                                        fullName: e.target.value,
                                      })
                                    }
                                    className="h-8 text-xs"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor={`edit-phone-${member.id}`}>
                                    {t("admin.membersPhone")}
                                  </Label>
                                  <Input
                                    id={`edit-phone-${member.id}`}
                                    value={editMemberForm.phone}
                                    onChange={(e) =>
                                      setEditMemberForm({
                                        ...editMemberForm,
                                        phone: e.target.value,
                                      })
                                    }
                                    placeholder="+2519..."
                                    className="h-8 text-xs"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor={`edit-univ-${member.id}`}>
                                    {t("admin.membersUniversity")}
                                  </Label>
                                  <Input
                                    id={`edit-univ-${member.id}`}
                                    value={editMemberForm.university}
                                    onChange={(e) =>
                                      setEditMemberForm({
                                        ...editMemberForm,
                                        university: e.target.value,
                                      })
                                    }
                                    className="h-8 text-xs"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor={`edit-dept-${member.id}`}>
                                    {t("admin.membersDepartment")}
                                  </Label>
                                  <Input
                                    id={`edit-dept-${member.id}`}
                                    value={editMemberForm.department}
                                    onChange={(e) =>
                                      setEditMemberForm({
                                        ...editMemberForm,
                                        department: e.target.value,
                                      })
                                    }
                                    className="h-8 text-xs"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor={`edit-year-${member.id}`}>
                                    {t("admin.membersYear")}
                                  </Label>
                                  <select
                                    id={`edit-year-${member.id}`}
                                    value={editMemberForm.academicYear}
                                    onChange={(e) =>
                                      setEditMemberForm({
                                        ...editMemberForm,
                                        academicYear: e.target.value,
                                      })
                                    }
                                    className="h-8 w-full rounded-md border bg-background px-2 text-xs"
                                  >
                                    <option value="">
                                      {t("settings.selectYear")}
                                    </option>
                                    {ACADEMIC_YEARS.map((y) => (
                                      <option key={y} value={y}>
                                        {translateAcademicYear(y, lang)}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <Label htmlFor={`edit-pw-${member.id}`}>
                                    {t("admin.membersNewPasswordOpt")}
                                  </Label>
                                  <Input
                                    id={`edit-pw-${member.id}`}
                                    type="password"
                                    autoComplete="new-password"
                                    minLength={4}
                                    maxLength={128}
                                    value={editMemberForm.newPassword}
                                    onChange={(e) =>
                                      setEditMemberForm({
                                        ...editMemberForm,
                                        newPassword: e.target.value,
                                      })
                                    }
                                    className="h-8 text-xs"
                                  />
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-2">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    disabled={resettingUserId === member.id}
                                    onClick={async () => {
                                      setResettingUserId(member.id);
                                      try {
                                        const res =
                                          await submitMemberPasswordReset({
                                            data: { targetUserId: member.id },
                                          });
                                        setResetResultByUserId((prev) => ({
                                          ...prev,
                                          [member.id]: {
                                            temporaryPassword:
                                              res.temporaryPassword,
                                            deliveredViaTelegram:
                                              res.deliveredViaTelegram,
                                          },
                                        }));
                                        toast.success(
                                          res.deliveredViaTelegram
                                            ? t("admin.pwResetSent")
                                            : t("admin.pwResetManualDone"),
                                        );
                                        setEditingMemberId(null);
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
                                      : member.telegramLinked &&
                                          member.telegramActive
                                        ? t("admin.pwResetSendBtn")
                                        : t("admin.pwResetSetBtn")}
                                  </Button>
                                  <div className="flex gap-2">
                                    <Button
                                      type="button"
                                      size="sm"
                                      variant="outline"
                                      onClick={() => setEditingMemberId(null)}
                                    >
                                      {t("admin.membersCancelEdit")}
                                    </Button>
                                    <Button
                                      type="submit"
                                      size="sm"
                                      variant="brand"
                                      disabled={savingMemberEdit}
                                    >
                                      {savingMemberEdit
                                        ? t("admin.membersSavingEdit")
                                        : t("admin.membersSaveEdit")}
                                    </Button>
                                  </div>
                                </div>
                              </form>
                            )}

                            {resetResultByUserId[member.id] && (
                              <div className="mt-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="font-bold text-emerald-800 dark:text-emerald-300">
                                    {t("admin.pwResetCreatedBoxTitle")}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={async () => {
                                        await navigator.clipboard.writeText(
                                          resetResultByUserId[member.id]
                                            ?.temporaryPassword ?? "",
                                        );
                                        toast.success(
                                          t("admin.pwResetCopiedPw"),
                                        );
                                      }}
                                      className="inline-flex items-center gap-1 rounded border border-emerald-600/30 bg-background px-2 py-0.5 font-semibold hover:bg-secondary"
                                    >
                                      <Copy className="h-3 w-3" />
                                      {t("admin.pwResetCopyPw")}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setResetResultByUserId((prev) => ({
                                          ...prev,
                                          [member.id]: null,
                                        }))
                                      }
                                      className="text-muted-foreground hover:text-foreground"
                                    >
                                      {t("admin.pwResetDismiss")}
                                    </button>
                                  </div>
                                </div>
                                <p className="mt-1.5 select-all font-mono text-sm font-bold text-foreground">
                                  {
                                    resetResultByUserId[member.id]
                                      ?.temporaryPassword
                                  }
                                </p>
                                <p className="mt-1 text-muted-foreground">
                                  {resetResultByUserId[member.id]
                                    ?.deliveredViaTelegram
                                    ? t("admin.pwResetViaBotNote")
                                    : t("admin.pwResetDirectNote")}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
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
                      `Sent ${res.sentCount} reminder(s), skipped ${res.skippedPaidOrPending} paid/pending, ${res.skippedGraduated} graduated.`,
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
                        {sub.profile_id ? (
                          <Link
                            to="/profile/$id"
                            params={{ id: sub.profile_id }}
                            className="font-semibold hover:text-brand hover:underline"
                          >
                            {sub.displayName}
                          </Link>
                        ) : (
                          <p className="font-semibold">{sub.displayName}</p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {sub.telegram_username
                            ? `@${sub.telegram_username}`
                            : `TG ID ${sub.telegram_user_id}`}
                          {sub.profileName && sub.profile_id ? (
                            <>
                              {" · Linked to "}
                              <Link
                                to="/profile/$id"
                                params={{ id: sub.profile_id }}
                                className="font-medium text-foreground hover:text-brand hover:underline"
                              >
                                {sub.profileName}
                              </Link>
                            </>
                          ) : (
                            " · Not linked to web profile"
                          )}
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
                      {item.memberProfileId ? (
                        <Link
                          to="/profile/$id"
                          params={{ id: item.memberProfileId }}
                          className="font-semibold hover:text-brand hover:underline"
                        >
                          {item.subscriberName}
                        </Link>
                      ) : (
                        <span className="font-semibold">
                          {item.subscriberName}
                        </span>
                      )}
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
