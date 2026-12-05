import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  ArrowDownToLine,
  Download,
  ShieldCheck,
  Trash2,
  Wallet,
} from "lucide-react";
import {
  deleteWithdrawal,
  getAdminDashboard,
  getMyAdminAccess,
  recordWithdrawal,
} from "@/lib/admin.functions";
import { useLang } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BackButton } from "@/components/jag/BackButton";

export const Route = createFileRoute("/_authenticated/withdraw")({
  head: () => ({
    meta: [
      { title: "Withdraw — JAG Admin" },
      {
        name: "description",
        content: "Withdraw funds with a reason and export withdrawal history.",
      },
    ],
  }),
  component: WithdrawPage,
});

function WithdrawPage() {
  const qc = useQueryClient();
  const { t } = useLang();
  const loadAccess = useServerFn(getMyAdminAccess);
  const loadDashboard = useServerFn(getAdminDashboard);
  const submitWithdrawal = useServerFn(recordWithdrawal);
  const removeWithdrawal = useServerFn(deleteWithdrawal);

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawReason, setWithdrawReason] = useState("");
  const [savingWithdraw, setSavingWithdraw] = useState(false);
  const [deletingWithdrawalId, setDeletingWithdrawalId] = useState<
    string | null
  >(null);
  const [withdrawFilterMode, setWithdrawFilterMode] = useState<
    "ALL" | "DATE" | "RANGE"
  >("ALL");
  const [withdrawDate, setWithdrawDate] = useState("");
  const [withdrawStartDate, setWithdrawStartDate] = useState("");
  const [withdrawEndDate, setWithdrawEndDate] = useState("");
  const [exportingWithdrawalsPdf, setExportingWithdrawalsPdf] = useState(false);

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
      <div className="mx-auto max-w-4xl px-4 py-8">
        <BackButton fallbackTo="/admin" />
        <div className="mt-4 h-72 animate-pulse rounded-3xl bg-muted" />
      </div>
    );
  }

  if (!accessQuery.data?.isAdmin) {
    return (
      <div className="mx-auto max-w-xl px-4 py-10">
        <BackButton fallbackTo="/" />
        <div className="rounded-3xl border bg-card p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand/10 text-brand">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold">
                Administrator Access Required
              </h1>
              <p className="text-sm text-muted-foreground">
                This section is restricted to JAG association administrators.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (dashboardQuery.isLoading || !dashboardQuery.data) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <BackButton fallbackTo="/admin" />
        <div className="mt-4 h-72 animate-pulse rounded-3xl bg-muted" />
      </div>
    );
  }

  const d = dashboardQuery.data;

  const toAddisDate = (iso: string) => {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return iso.slice(0, 10);
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Addis_Ababa",
    }).format(dt);
  };

  const filteredWithdrawals = d.withdrawals.filter((w) => {
    const wDate = toAddisDate(w.createdAt);
    if (withdrawFilterMode === "DATE") {
      return withdrawDate ? wDate === withdrawDate : true;
    }
    if (withdrawFilterMode === "RANGE") {
      if (withdrawStartDate && wDate < withdrawStartDate) return false;
      if (withdrawEndDate && wDate > withdrawEndDate) return false;
      return true;
    }
    return true;
  });

  const handleRecordWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return void toast.error("Enter a valid withdrawal amount in ETB.");
    }
    if (amount > d.balanceEtb) {
      return void toast.error(
        `Withdrawal amount exceeds available balance (${d.balanceEtb.toLocaleString()} ETB).`,
      );
    }
    const reason = withdrawReason.trim();
    if (reason.length < 2) {
      return void toast.error("Enter a withdraw reason.");
    }

    setSavingWithdraw(true);
    try {
      await submitWithdrawal({
        data: { amountEtb: amount, reason },
      });
      toast.success("Withdrawal recorded.");
      setWithdrawAmount("");
      setWithdrawReason("");
      await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not record withdrawal.",
      );
    } finally {
      setSavingWithdraw(false);
    }
  };

  const handleDeleteWithdrawal = async (withdrawalId: string) => {
    setDeletingWithdrawalId(withdrawalId);
    try {
      await removeWithdrawal({ data: { withdrawalId } });
      toast.success("Withdrawal removed.");
      await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not remove withdrawal.",
      );
    } finally {
      setDeletingWithdrawalId(null);
    }
  };

  const downloadWithdrawalsPdf = async () => {
    if (import.meta.env.SSR) return;
    if (filteredWithdrawals.length === 0) {
      toast.error(t("admin.withdrawEmpty"));
      return;
    }

    setExportingWithdrawalsPdf(true);
    try {
      const [{ jsPDF }, { default: autoTable }] = await Promise.all([
        import("jspdf"),
        import("jspdf-autotable"),
      ]);

      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const cleanCell = (raw: string | null | undefined) =>
        (raw ?? "").replace(/[\r\n]+/g, " ").trim() || "—";

      const scopeLabel =
        withdrawFilterMode === "DATE"
          ? `Date: ${withdrawDate || "All"}`
          : withdrawFilterMode === "RANGE"
            ? `Range: ${withdrawStartDate || "Start"} to ${withdrawEndDate || "Today"}`
            : "All Dates";

      const scopeSlug =
        withdrawFilterMode === "DATE" && withdrawDate
          ? withdrawDate
          : withdrawFilterMode === "RANGE"
            ? `${withdrawStartDate || "start"}-to-${withdrawEndDate || d.today}`
            : "all";

      const totalFiltered =
        Math.round(
          filteredWithdrawals.reduce((sum, w) => sum + w.amountEtb, 0) * 100,
        ) / 100;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(20, 83, 45);
      doc.text("Jatani Ali Generation (JAG) Students Association", 14, 15);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(60, 60, 60);
      doc.text(
        `Withdraw History  |  ${scopeLabel}  |  Records: ${filteredWithdrawals.length}  |  Total Withdrawn: ${totalFiltered.toLocaleString()} ETB  |  Generated: ${d.today}`,
        14,
        22,
      );

      autoTable(doc, {
        startY: 27,
        head: [["#", "Date", "Amount (ETB)", "Withdraw Reason", "Recorded By"]],
        body: filteredWithdrawals.map((w, idx) => [
          String(idx + 1),
          toAddisDate(w.createdAt),
          `${w.amountEtb.toLocaleString()} ETB`,
          cleanCell(w.reason),
          cleanCell(w.adminName),
        ]),
        foot: [["", "Total", `${totalFiltered.toLocaleString()} ETB`, "", ""]],
        styles: {
          fontSize: 9,
          cellPadding: 2.5,
          overflow: "linebreak",
          valign: "middle",
        },
        headStyles: {
          fillColor: [20, 83, 45],
          textColor: 255,
          fontStyle: "bold",
        },
        footStyles: {
          fillColor: [240, 245, 242],
          textColor: [20, 83, 45],
          fontStyle: "bold",
        },
        alternateRowStyles: {
          fillColor: [245, 248, 246],
        },
        columnStyles: {
          0: { cellWidth: 10, halign: "center" },
          1: { cellWidth: 26 },
          2: { cellWidth: 32 },
          3: { cellWidth: 78 },
          4: { cellWidth: 36 },
        },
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

      doc.save(`jag-withdraw-history-${scopeSlug}-${d.today}.pdf`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not generate PDF export.",
      );
    } finally {
      setExportingWithdrawalsPdf(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <BackButton fallbackTo="/admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand">
            {t("admin.eyebrow")}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">
            {t("admin.withdrawBtn")}
          </h1>
        </div>
        <div className="rounded-2xl border bg-card px-4 py-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Wallet className="h-4 w-4 text-brand" />
            <span>{t("admin.kpiBalance")}</span>
          </div>
          <p className="mt-1 text-2xl font-extrabold">
            {d.balanceEtb.toLocaleString()} ETB
          </p>
        </div>
      </div>

      <section className="mt-6 rounded-2xl border bg-card p-6">
        <h2 className="text-base font-bold">{t("admin.withdrawTitle")}</h2>

        <form
          onSubmit={handleRecordWithdrawal}
          className="mt-4 grid gap-3 sm:grid-cols-[180px_1fr_auto] sm:items-end"
        >
          <div>
            <Label htmlFor="withdraw-amount">{t("admin.withdrawAmount")}</Label>
            <Input
              id="withdraw-amount"
              type="number"
              min="1"
              step="any"
              required
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="e.g. 500"
            />
          </div>
          <div>
            <Label htmlFor="withdraw-reason">{t("admin.withdrawReason")}</Label>
            <Input
              id="withdraw-reason"
              required
              maxLength={240}
              value={withdrawReason}
              onChange={(e) => setWithdrawReason(e.target.value)}
              placeholder={t("admin.withdrawReasonPlaceholder")}
            />
          </div>
          <Button
            type="submit"
            variant="brand"
            disabled={savingWithdraw || d.balanceEtb <= 0}
          >
            <ArrowDownToLine className="h-4 w-4" />
            {savingWithdraw ? "Saving…" : t("admin.withdrawSubmit")}
          </Button>
        </form>
      </section>

      <section className="mt-6 rounded-2xl border bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold">
            {t("admin.withdrawHistory")} ({filteredWithdrawals.length})
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter withdrawal history"
              value={withdrawFilterMode}
              onChange={(e) =>
                setWithdrawFilterMode(
                  e.target.value as "ALL" | "DATE" | "RANGE",
                )
              }
              className="h-8 rounded-lg border bg-background px-2.5 text-xs font-medium"
            >
              <option value="ALL">{t("admin.withdrawFilterAll")}</option>
              <option value="DATE">{t("admin.withdrawFilterDate")}</option>
              <option value="RANGE">{t("admin.withdrawFilterRange")}</option>
            </select>

            {withdrawFilterMode === "DATE" && (
              <Input
                type="date"
                aria-label="Specific withdrawal date"
                value={withdrawDate}
                onChange={(e) => setWithdrawDate(e.target.value)}
                className="h-8 w-auto text-xs"
              />
            )}

            {withdrawFilterMode === "RANGE" && (
              <div className="flex flex-wrap items-center gap-1.5">
                <Input
                  type="date"
                  aria-label="Start date"
                  value={withdrawStartDate}
                  onChange={(e) => setWithdrawStartDate(e.target.value)}
                  className="h-8 w-auto text-xs"
                />
                <span className="text-xs text-muted-foreground">to</span>
                <Input
                  type="date"
                  aria-label="End date"
                  value={withdrawEndDate}
                  onChange={(e) => setWithdrawEndDate(e.target.value)}
                  className="h-8 w-auto text-xs"
                />
              </div>
            )}

            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-8 px-2.5 text-xs"
              disabled={
                exportingWithdrawalsPdf || filteredWithdrawals.length === 0
              }
              onClick={downloadWithdrawalsPdf}
            >
              <Download className="h-3.5 w-3.5" />
              {exportingWithdrawalsPdf
                ? "Exporting…"
                : t("admin.withdrawDownloadPdf")}
            </Button>
          </div>
        </div>

        {filteredWithdrawals.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            {t("admin.withdrawEmpty")}
          </p>
        ) : (
          <div className="mt-4 space-y-2">
            {filteredWithdrawals.map((w) => (
              <div
                key={w.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background px-3.5 py-2.5 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-foreground">
                    -{w.amountEtb.toLocaleString()} ETB — {w.reason}
                  </p>
                  <p className="mt-0.5 text-muted-foreground">
                    {w.adminName} · {toAddisDate(w.createdAt)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  disabled={deletingWithdrawalId === w.id}
                  onClick={() => handleDeleteWithdrawal(w.id)}
                  aria-label="Remove withdrawal"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
