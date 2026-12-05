import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useLang, n as translateAcademicYear } from "./i18n-BiF_cn92.mjs";
import { A as KeyRound, H as Download, O as Link2, U as CreditCard, W as Copy, Y as CircleCheck, Z as ChevronUp, _ as Plus, c as Trash2, d as ShieldCheck, et as ChevronDown, ft as ArrowDownToLine, i as Users, lt as BellRing, m as Send, q as CircleX, r as Wallet, rt as CalendarRange, s as TriangleAlert, x as MessageSquare, y as Pencil } from "../_libs/lucide-react.mjs";
import { t as ACADEMIC_YEARS } from "./constants-BTsVmUlN.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as cn } from "./createSsrRpc-AsM1ISco.mjs";
import { t as Button } from "./button-DKgPIX22.mjs";
import { t as Input } from "./input-CNsYtFNH.mjs";
import { t as Label } from "./label-9EdmTQju.mjs";
import { _ as updateMemberAccount, a as getAdminDashboard, c as recordWithdrawal, d as runRemindersNow, f as savePaymentMethods, h as syncTelegramWebhook, i as deleteWithdrawal, l as resetMemberPassword, m as sendTestTelegramMessage, o as getMyAdminAccess, p as saveSemesterConfig, r as deleteMemberAccount, t as claimInitialAdmin, u as runOutboxNow, v as verifyPayment } from "./admin.functions-8YDPG9z7.mjs";
import { t as Textarea } from "./textarea-Q71mN2kP.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-CTIkrhGn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide", {
			PAID: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
			PENDING_VERIFICATION: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
			REJECTED: "bg-destructive/15 text-destructive border-destructive/30",
			UNPAID: "bg-muted text-muted-foreground border-border",
			SENT: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
			COMPLETED: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
			PENDING: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
			FAILED: "bg-destructive/15 text-destructive border-destructive/30",
			BLOCKED: "bg-destructive/15 text-destructive border-destructive/30"
		}[status] ?? "bg-muted text-muted-foreground border-border"),
		children: status
	});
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
	const submitWithdrawal = useServerFn(recordWithdrawal);
	const removeWithdrawal = useServerFn(deleteWithdrawal);
	const submitMemberPasswordReset = useServerFn(resetMemberPassword);
	const submitMemberUpdate = useServerFn(updateMemberAccount);
	const submitMemberDelete = useServerFn(deleteMemberAccount);
	const triggerReminders = useServerFn(runRemindersNow);
	const triggerOutbox = useServerFn(runOutboxNow);
	const triggerSyncWebhook = useServerFn(syncTelegramWebhook);
	const triggerTestMessage = useServerFn(sendTestTelegramMessage);
	const [tab, setTab] = (0, import_react.useState)("association");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("ALL");
	const [bootstrapSecret, setBootstrapSecret] = (0, import_react.useState)("");
	const [claiming, setClaiming] = (0, import_react.useState)(false);
	const [editingSemesterId, setEditingSemesterId] = (0, import_react.useState)(void 0);
	const [semesterFormOpen, setSemesterFormOpen] = (0, import_react.useState)(false);
	const [semesterForm, setSemesterForm] = (0, import_react.useState)({
		name: "",
		startDate: "",
		endDate: "",
		contributionAmountEtb: "100",
		paymentInstructions: "",
		reminderFrequencyHours: "72",
		remindersEnabled: true
	});
	const [savingSemester, setSavingSemester] = (0, import_react.useState)(false);
	const [pmOpen, setPmOpen] = (0, import_react.useState)(false);
	const [membersOpen, setMembersOpen] = (0, import_react.useState)(false);
	const [withdrawOpen, setWithdrawOpen] = (0, import_react.useState)(false);
	const [withdrawAmount, setWithdrawAmount] = (0, import_react.useState)("");
	const [withdrawReason, setWithdrawReason] = (0, import_react.useState)("");
	const [savingWithdraw, setSavingWithdraw] = (0, import_react.useState)(false);
	const [deletingWithdrawalId, setDeletingWithdrawalId] = (0, import_react.useState)(null);
	const [pmMethods, setPmMethods] = (0, import_react.useState)([{
		methodName: "",
		accountNumber: "",
		accountHolder: ""
	}]);
	const [pmInitialized, setPmInitialized] = (0, import_react.useState)(false);
	const [savingPm, setSavingPm] = (0, import_react.useState)(false);
	const [noteByDeclarationId, setNoteByDeclarationId] = (0, import_react.useState)({});
	const [verifyingId, setVerifyingId] = (0, import_react.useState)(null);
	const [memberSearch, setMemberSearch] = (0, import_react.useState)("");
	const [memberYearFilter, setMemberYearFilter] = (0, import_react.useState)("ALL");
	const [memberPaymentFilter, setMemberPaymentFilter] = (0, import_react.useState)("ALL");
	const [editingMemberId, setEditingMemberId] = (0, import_react.useState)(null);
	const [editMemberForm, setEditMemberForm] = (0, import_react.useState)({
		fullName: "",
		phone: "",
		university: "",
		department: "",
		academicYear: "",
		newPassword: ""
	});
	const [savingMemberEdit, setSavingMemberEdit] = (0, import_react.useState)(false);
	const [confirmDeleteMemberId, setConfirmDeleteMemberId] = (0, import_react.useState)(null);
	const [deletingMemberId, setDeletingMemberId] = (0, import_react.useState)(null);
	const [exportingPdf, setExportingPdf] = (0, import_react.useState)(false);
	const [resetResultByUserId, setResetResultByUserId] = (0, import_react.useState)({});
	const [resettingUserId, setResettingUserId] = (0, import_react.useState)(null);
	const [runningAction, setRunningAction] = (0, import_react.useState)(null);
	const accessQuery = useQuery({
		queryKey: ["admin-access"],
		queryFn: loadAccess
	});
	const dashboardQuery = useQuery({
		queryKey: ["admin-dashboard"],
		queryFn: loadDashboard,
		enabled: accessQuery.data?.isAdmin === true
	});
	(0, import_react.useEffect)(() => {
		const dash = dashboardQuery.data;
		if (!dash || pmInitialized) return;
		setPmMethods(dash.paymentMethods.length > 0 ? dash.paymentMethods.map((m) => ({
			methodName: m.methodName,
			accountNumber: m.accountNumber,
			accountHolder: m.accountHolder ?? ""
		})) : [{
			methodName: "",
			accountNumber: "",
			accountHolder: ""
		}]);
		setPmInitialized(true);
	}, [dashboardQuery.data, pmInitialized]);
	if (accessQuery.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-10 h-96 max-w-6xl animate-pulse rounded-3xl bg-muted" });
	const access = accessQuery.data;
	if (!access?.isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-xl px-4 py-14",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl border bg-card p-8 shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-11 w-11 place-items-center rounded-2xl bg-brand/10 text-brand",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-extrabold",
					children: !access?.hasAnyAdmin ? "Initial Admin Setup" : "Administrator Access Required"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: !access?.hasAnyAdmin ? "No association administrator has been assigned yet." : "This section is restricted to JAG association administrators."
				})] })]
			}), !access?.hasAnyAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-6 space-y-4",
				onSubmit: async (e) => {
					e.preventDefault();
					setClaiming(true);
					try {
						await claimAdmin({ data: { bootstrapSecret: bootstrapSecret.trim() || void 0 } });
						toast.success("Administrator role assigned.");
						await qc.invalidateQueries({ queryKey: ["admin-access"] });
						await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
					} catch (err) {
						toast.error(err instanceof Error ? err.message : "Could not assign admin role.");
					} finally {
						setClaiming(false);
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Claim the initial administrator role to configure semesters, verify contribution declarations, and manage Telegram notifications."
					}),
					access?.requiresBootstrapSecret && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "bootstrap-secret",
						children: "Administrator setup code"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "bootstrap-secret",
						type: "password",
						required: true,
						value: bootstrapSecret,
						onChange: (e) => setBootstrapSecret(e.target.value),
						placeholder: "Enter setup code"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "brand",
						className: "w-full",
						disabled: claiming,
						children: claiming ? "Setting up…" : "Become Association Administrator"
					})
				]
			})]
		})
	});
	if (dashboardQuery.isLoading || !dashboardQuery.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-10 h-96 max-w-6xl animate-pulse rounded-3xl bg-muted" });
	const d = dashboardQuery.data;
	const resetSemesterForm = () => {
		setEditingSemesterId(void 0);
		setSemesterForm({
			name: "",
			startDate: "",
			endDate: "",
			contributionAmountEtb: "100",
			paymentInstructions: "",
			reminderFrequencyHours: "72",
			remindersEnabled: true
		});
	};
	const loadSemesterIntoForm = (sem) => {
		setEditingSemesterId(sem.id);
		setSemesterFormOpen(true);
		setSemesterForm({
			name: sem.name,
			startDate: sem.start_date,
			endDate: sem.end_date,
			contributionAmountEtb: String(sem.contribution_amount_etb),
			paymentInstructions: sem.payment_instructions,
			reminderFrequencyHours: String(sem.reminder_frequency_hours),
			remindersEnabled: sem.reminders_enabled
		});
	};
	const handleSaveSemester = async (e) => {
		e.preventDefault();
		const amount = Number(semesterForm.contributionAmountEtb);
		const freq = Number(semesterForm.reminderFrequencyHours);
		if (!Number.isFinite(amount) || amount <= 0) {
			toast.error("Enter a valid contribution amount in ETB.");
			return;
		}
		if (!Number.isInteger(freq) || freq < 1) {
			toast.error("Enter a valid reminder frequency in hours.");
			return;
		}
		if (semesterForm.endDate < semesterForm.startDate) {
			toast.error("End date must be on or after the start date.");
			return;
		}
		setSavingSemester(true);
		try {
			await saveSemester({ data: {
				...editingSemesterId ? { id: editingSemesterId } : {},
				name: semesterForm.name.trim(),
				startDate: semesterForm.startDate,
				endDate: semesterForm.endDate,
				contributionAmountEtb: amount,
				paymentInstructions: semesterForm.paymentInstructions.trim(),
				reminderFrequencyHours: freq,
				remindersEnabled: semesterForm.remindersEnabled
			} });
			toast.success(editingSemesterId ? "Semester updated" : "Semester created");
			resetSemesterForm();
			setSemesterFormOpen(false);
			setPmInitialized(false);
			await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
			await qc.invalidateQueries({ queryKey: ["public-donation-info"] });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to save semester.");
		} finally {
			setSavingSemester(false);
		}
	};
	const handleSavePaymentMethods = async (e) => {
		e.preventDefault();
		const validMethods = pmMethods.map((m) => ({
			methodName: m.methodName.trim(),
			accountNumber: m.accountNumber.trim(),
			accountHolder: m.accountHolder?.trim() || null
		})).filter((m) => m.methodName.length >= 2 && m.accountNumber.length >= 2);
		if (validMethods.length === 0) {
			toast.error(t("admin.pmValidation"));
			return;
		}
		setSavingPm(true);
		try {
			const targetSemId = d.activeSemester?.id ?? d.semesters[0]?.id;
			const saved = await submitPaymentMethods({ data: {
				methods: validMethods,
				...targetSemId ? { semesterId: targetSemId } : {}
			} });
			setPmMethods(saved.paymentMethods.length > 0 ? saved.paymentMethods.map((m) => ({
				methodName: m.methodName,
				accountNumber: m.accountNumber,
				accountHolder: m.accountHolder ?? ""
			})) : [{
				methodName: "",
				accountNumber: "",
				accountHolder: ""
			}]);
			toast.success(t("admin.pmSaved"));
			await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
			await qc.invalidateQueries({ queryKey: ["public-donation-info"] });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Failed to save payment methods.");
		} finally {
			setSavingPm(false);
		}
	};
	const handleVerify = async (declarationId, action) => {
		setVerifyingId(declarationId);
		try {
			await submitVerification({ data: {
				declarationId,
				action,
				note: noteByDeclarationId[declarationId]?.trim() || null
			} });
			toast.success(action === "CONFIRM" ? "Payment confirmed as PAID" : "Declaration rejected");
			await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Verification action failed.");
		} finally {
			setVerifyingId(null);
		}
	};
	const handleRecordWithdrawal = async (e) => {
		e.preventDefault();
		const amount = Number(withdrawAmount);
		if (!Number.isFinite(amount) || amount <= 0) {
			toast.error("Enter a valid withdrawal amount in ETB.");
			return;
		}
		if (amount > d.balanceEtb) {
			toast.error(`Withdrawal amount exceeds available balance (${d.balanceEtb.toLocaleString()} ETB).`);
			return;
		}
		const reason = withdrawReason.trim();
		if (reason.length < 2) {
			toast.error("Enter a withdraw reason.");
			return;
		}
		setSavingWithdraw(true);
		try {
			await submitWithdrawal({ data: {
				amountEtb: amount,
				reason
			} });
			toast.success("Withdrawal recorded.");
			setWithdrawAmount("");
			setWithdrawReason("");
			await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not record withdrawal.");
		} finally {
			setSavingWithdraw(false);
		}
	};
	const handleDeleteWithdrawal = async (withdrawalId) => {
		setDeletingWithdrawalId(withdrawalId);
		try {
			await removeWithdrawal({ data: { withdrawalId } });
			toast.success("Withdrawal removed.");
			await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not remove withdrawal.");
		} finally {
			setDeletingWithdrawalId(null);
		}
	};
	const filteredDeclarations = statusFilter === "ALL" ? d.declarations : d.declarations.filter((item) => item.status === statusFilter);
	const paidCount = d.declarations.filter((item) => item.status === "PAID").length;
	const activeSubscribersCount = d.subscribers.filter((s) => s.is_active && !s.bot_blocked).length;
	const failedRemindersCount = d.reminderDeliveries.filter((r) => r.status === "FAILED" || r.status === "BLOCKED").length;
	const failedPostDeliveriesCount = d.postDeliveries.filter((r) => r.status === "FAILED" || r.status === "BLOCKED").length;
	const filteredMembers = d.members.filter((m) => {
		if (memberYearFilter === "ALL") return true;
		if (memberYearFilter === "Graduated") return m.isGraduated;
		return (m.academicYear ?? "") === memberYearFilter;
	}).filter((m) => {
		if (memberPaymentFilter === "PAID" && m.paymentStatus !== "PAID") return false;
		if (memberPaymentFilter === "UNPAID" && (m.isGraduated || m.paymentStatus !== "UNPAID" && m.paymentStatus !== "REJECTED")) return false;
		if (memberPaymentFilter === "PENDING_VERIFICATION" && m.paymentStatus !== "PENDING_VERIFICATION") return false;
		if (memberPaymentFilter === "GRADUATED" && !m.isGraduated) return false;
		const q = memberSearch.trim().toLowerCase();
		if (!q) return true;
		const phoneDigits = (m.phone ?? "").replace(/\D/g, "");
		const qDigits = q.replace(/\D/g, "");
		const qLocalDigits = qDigits.startsWith("0") ? qDigits.slice(1) : qDigits;
		const phoneMatches = (m.phone ?? "").toLowerCase().includes(q) || qLocalDigits.length >= 4 && phoneDigits.includes(qLocalDigits);
		return m.fullName.toLowerCase().includes(q) || phoneMatches || (m.department ?? "").toLowerCase().includes(q) || (m.university ?? "").toLowerCase().includes(q) || (m.academicYear ?? "").toLowerCase().includes(q) || (m.telegramUsername ?? "").toLowerCase().includes(q);
	});
	const currentPdfScope = (() => {
		if (memberPaymentFilter === "PAID") return {
			label: "paid-members",
			title: "Confirmed Paid Members"
		};
		if (memberPaymentFilter === "UNPAID") return {
			label: "unpaid-members",
			title: "Unpaid Members (Excluding Graduated)"
		};
		if (memberPaymentFilter === "PENDING_VERIFICATION") return {
			label: "pending-members",
			title: "Pending Verification Members"
		};
		if (memberPaymentFilter === "GRADUATED") return {
			label: "graduated-members",
			title: "Graduated Members (Exempt)"
		};
		return {
			label: "all-members",
			title: "All Registered Members"
		};
	})();
	const hasActiveMemberFilter = memberSearch.trim().length > 0 || memberYearFilter !== "ALL" || memberPaymentFilter !== "ALL";
	const downloadMembersPdf = async (rows, scopeLabel, scopeTitle) => {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold uppercase tracking-wider text-brand",
						children: t("admin.eyebrow")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1 text-3xl font-extrabold tracking-tight",
						children: t("admin.title")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: [
							"Active date (",
							d.today,
							"):",
							" ",
							d.activeSemester ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-foreground",
								children: [
									d.activeSemester.name,
									" (",
									d.activeSemester.contribution_amount_etb,
									" ETB · Reminders",
									" ",
									d.activeSemester.reminders_enabled ? "ON" : "PAUSED",
									")"
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No active semester configured for today" })
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex rounded-xl border bg-card p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTab("association"),
						className: cn("flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition", tab === "association" ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "h-4 w-4" }), t("admin.tabAssociation")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTab("telegram"),
						className: cn("flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition", tab === "telegram" ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4" }), t("admin.tabTelegram")]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-semibold text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("admin.kpiPaidUnpaid") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-600" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[11px] font-medium text-muted-foreground",
								children: t("admin.kpiPaid")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-2xl font-extrabold text-emerald-600",
								children: paidCount
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-l pl-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-medium text-muted-foreground",
									children: t("admin.kpiUnpaid")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-2xl font-extrabold text-amber-600",
									children: d.unpaidMembers.length
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4 text-brand" }), t("admin.kpiBalance")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									variant: withdrawOpen ? "secondary" : "outline",
									className: "h-7 px-2.5 text-xs",
									onClick: () => setWithdrawOpen((v) => !v),
									"aria-expanded": withdrawOpen,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "h-3.5 w-3.5" }), t("admin.withdrawBtn")]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-2xl font-extrabold",
								children: [d.balanceEtb.toLocaleString(), " ETB"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									t("admin.kpiTotalPaid"),
									": ",
									d.totalPaidEtb.toLocaleString(),
									" ETB",
									d.totalWithdrawnEtb > 0 && ` · ${t("admin.kpiWithdrawn")}: ${d.totalWithdrawnEtb.toLocaleString()} ETB`
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-xs font-semibold text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("admin.kpiSubscribers") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4 text-brand" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-2xl font-extrabold",
							children: activeSubscribersCount
						})]
					})
				]
			}),
			withdrawOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-2xl border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold",
							children: t("admin.withdrawTitle")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs font-semibold text-muted-foreground",
							children: [
								t("admin.kpiBalance"),
								": ",
								d.balanceEtb.toLocaleString(),
								" ETB"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleRecordWithdrawal,
						className: "mt-4 grid gap-3 sm:grid-cols-[180px_1fr_auto] sm:items-end",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "withdraw-amount",
								children: t("admin.withdrawAmount")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "withdraw-amount",
								type: "number",
								min: "1",
								step: "any",
								required: true,
								value: withdrawAmount,
								onChange: (e) => setWithdrawAmount(e.target.value),
								placeholder: "e.g. 500"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "withdraw-reason",
								children: t("admin.withdrawReason")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "withdraw-reason",
								required: true,
								maxLength: 240,
								value: withdrawReason,
								onChange: (e) => setWithdrawReason(e.target.value),
								placeholder: t("admin.withdrawReasonPlaceholder")
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								variant: "brand",
								disabled: savingWithdraw || d.balanceEtb <= 0,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "h-4 w-4" }), savingWithdraw ? "Saving…" : t("admin.withdrawSubmit")]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 border-t pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: [
								t("admin.withdrawHistory"),
								" (",
								d.withdrawals.length,
								")"
							]
						}), d.withdrawals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground",
							children: t("admin.withdrawEmpty")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 space-y-2",
							children: d.withdrawals.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background px-3 py-2.5 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold text-foreground",
										children: [
											"-",
											w.amountEtb.toLocaleString(),
											" ETB — ",
											w.reason
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-muted-foreground",
										children: [
											w.adminName,
											" ·",
											" ",
											w.createdAt.slice(0, 16).replace("T", " ")
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "icon",
									className: "h-7 w-7 text-muted-foreground hover:text-destructive",
									disabled: deletingWithdrawalId === w.id,
									onClick: () => handleDeleteWithdrawal(w.id),
									"aria-label": "Remove withdrawal",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
								})]
							}, w.id))
						})]
					})
				]
			}),
			tab === "association" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-8 lg:grid-cols-[420px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: pmOpen ? "secondary" : "outline",
								className: "h-auto w-full justify-between px-4 py-3 text-left",
								onClick: () => setPmOpen((v) => !v),
								"aria-expanded": pmOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-bold",
										children: t("admin.pmTitle")
									}), d.paymentMethods.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block text-xs font-normal text-muted-foreground",
										children: [
											d.paymentMethods.length,
											" account",
											d.paymentMethods.length === 1 ? "" : "s",
											" registered"
										]
									})] })]
								}), pmOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4 shrink-0 text-muted-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground" })]
							}), pmOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: handleSavePaymentMethods,
								className: "mt-4 space-y-3 border-t pt-4",
								children: [
									pmMethods.map((method, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 rounded-xl border bg-background p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-bold text-muted-foreground",
													children: ["#", idx + 1]
												}), pmMethods.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setPmMethods((cur) => cur.filter((_, i) => i !== idx)),
													className: "inline-flex items-center gap-1 text-xs font-semibold text-destructive hover:underline",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), t("admin.pmRemoveBtn")]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: `pm-name-${idx}`,
												children: t("admin.pmMethodName")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: `pm-name-${idx}`,
												required: true,
												value: method.methodName,
												onChange: (e) => setPmMethods((cur) => cur.map((item, i) => i === idx ? {
													...item,
													methodName: e.target.value
												} : item)),
												placeholder: "e.g. CBE / Telebirr / Coopbank"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: `pm-acct-${idx}`,
												children: t("admin.pmAccountNumber")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: `pm-acct-${idx}`,
												required: true,
												value: method.accountNumber,
												onChange: (e) => setPmMethods((cur) => cur.map((item, i) => i === idx ? {
													...item,
													accountNumber: e.target.value
												} : item)),
												placeholder: "e.g. 1000123456789 / 0912345678"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: `pm-holder-${idx}`,
												children: t("admin.pmAccountHolder")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: `pm-holder-${idx}`,
												value: method.accountHolder ?? "",
												onChange: (e) => setPmMethods((cur) => cur.map((item, i) => i === idx ? {
													...item,
													accountHolder: e.target.value
												} : item)),
												placeholder: "e.g. JAG Students Association"
											})] })
										]
									}, idx)),
									pmMethods.length < 10 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										className: "w-full",
										onClick: () => setPmMethods((cur) => [...cur, {
											methodName: "",
											accountNumber: "",
											accountHolder: ""
										}]),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), t("admin.pmAddBtn").replace(/^\+\s*/, "")]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										variant: "brand",
										className: "w-full",
										disabled: savingPm,
										children: savingPm ? t("admin.pmSaving") : t("admin.pmSaveBtn")
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border bg-card p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: semesterFormOpen ? "secondary" : "outline",
								className: "h-auto w-full justify-between px-4 py-3 text-left",
								onClick: () => setSemesterFormOpen((v) => !v),
								"aria-expanded": semesterFormOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarRange, { className: "h-4 w-4" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-bold",
										children: editingSemesterId ? "Edit Semester" : "Configure Semester"
									})]
								}), semesterFormOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4 shrink-0 text-muted-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground" })]
							}), semesterFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 border-t pt-4",
								children: [editingSemesterId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-3 flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: resetSemesterForm,
										className: "text-xs font-semibold text-brand hover:underline",
										children: "+ New semester"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: handleSaveSemester,
									className: "space-y-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "sem-name",
											children: "Semester name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "sem-name",
											required: true,
											value: semesterForm.name,
											onChange: (e) => setSemesterForm({
												...semesterForm,
												name: e.target.value
											}),
											placeholder: "e.g. 2026 Semester II"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "sem-start",
												children: "Start date"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "sem-start",
												type: "date",
												required: true,
												value: semesterForm.startDate,
												onChange: (e) => setSemesterForm({
													...semesterForm,
													startDate: e.target.value
												})
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "sem-end",
												children: "End date"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "sem-end",
												type: "date",
												required: true,
												value: semesterForm.endDate,
												onChange: (e) => setSemesterForm({
													...semesterForm,
													endDate: e.target.value
												})
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-2 gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "sem-amount",
												children: "Contribution (ETB)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "sem-amount",
												type: "number",
												min: "1",
												step: "0.01",
												required: true,
												value: semesterForm.contributionAmountEtb,
												onChange: (e) => setSemesterForm({
													...semesterForm,
													contributionAmountEtb: e.target.value
												})
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "sem-freq",
												children: "Reminder every (hrs)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "sem-freq",
												type: "number",
												min: "1",
												max: "720",
												required: true,
												value: semesterForm.reminderFrequencyHours,
												onChange: (e) => setSemesterForm({
													...semesterForm,
													reminderFrequencyHours: e.target.value
												})
											})] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "sem-inst",
												children: "Payment instructions (optional)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
												id: "sem-inst",
												rows: 3,
												value: semesterForm.paymentInstructions,
												onChange: (e) => setSemesterForm({
													...semesterForm,
													paymentInstructions: e.target.value
												}),
												placeholder: "Transfer the contribution and include your full name in the reference."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1.5 text-xs text-muted-foreground",
												children: t("admin.paymentSharedNote")
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-center gap-2.5 text-sm font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: semesterForm.remindersEnabled,
												onChange: (e) => setSemesterForm({
													...semesterForm,
													remindersEnabled: e.target.checked
												}),
												className: "h-4 w-4 accent-brand"
											}), "Enable automatic reminders during semester dates"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "submit",
											variant: "brand",
											className: "w-full",
											disabled: savingSemester,
											children: savingSemester ? "Saving…" : editingSemesterId ? "Update Semester" : "Save Semester"
										})
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-bold",
								children: "Configured Semesters"
							}), d.semesters.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted-foreground",
								children: "No semesters configured yet. Create one above to schedule fee reminders."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 space-y-3",
								children: d.semesters.map((sem) => {
									const inWindow = sem.start_date <= d.today && sem.end_date >= d.today;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border bg-background p-3.5 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold",
												children: sem.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground",
												children: [
													sem.start_date,
													" → ",
													sem.end_date,
													" ·",
													" ",
													sem.contribution_amount_etb,
													" ETB · Every",
													" ",
													sem.reminder_frequency_hours,
													"h"
												]
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "outline",
												size: "sm",
												onClick: () => loadSemesterIntoForm(sem),
												children: "Edit"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex flex-wrap gap-2 text-[11px] font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("rounded px-2 py-0.5", inWindow ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-muted text-muted-foreground"),
												children: inWindow ? "In active date window" : "Outside current dates"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("rounded px-2 py-0.5", sem.reminders_enabled ? "bg-brand/15 text-brand" : "bg-muted text-muted-foreground"),
												children: sem.reminders_enabled ? "Reminders enabled" : "Reminders paused"
											})]
										})]
									}, sem.id);
								})
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold",
								children: "Payment Declarations & Verification"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: [
									"ALL",
									"PENDING_VERIFICATION",
									"PAID",
									"REJECTED"
								].map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setStatusFilter(status),
									className: cn("rounded-lg border px-2.5 py-1 text-xs font-semibold transition", statusFilter === status ? "border-brand bg-brand text-brand-foreground" : "bg-background text-muted-foreground hover:text-foreground"),
									children: status === "PENDING_VERIFICATION" ? "Pending" : status
								}, status))
							})]
						}), filteredDeclarations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-sm text-muted-foreground",
							children: "No payment declarations matching this filter yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 space-y-3",
							children: filteredDeclarations.map((decl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border bg-background p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold",
													children: decl.memberName
												}),
												decl.telegramUsername && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs text-muted-foreground",
													children: ["@", decl.telegramUsername]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: decl.status })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												decl.semesterName,
												" · ",
												decl.amount_etb,
												" ETB · Declared",
												" ",
												decl.declared_at ? decl.declared_at.slice(0, 16).replace("T", " ") : "—"
											]
										}),
										decl.verification_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: ["Note: ", decl.verification_note]
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-col gap-2 sm:flex-row sm:items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: noteByDeclarationId[decl.id] ?? "",
										onChange: (e) => setNoteByDeclarationId({
											...noteByDeclarationId,
											[decl.id]: e.target.value
										}),
										placeholder: "Optional verification note (sent to member)",
										className: "h-8 text-xs"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex shrink-0 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "brand",
											disabled: verifyingId === decl.id || decl.status === "PAID",
											onClick: () => handleVerify(decl.id, "CONFIRM"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), "Confirm Paid"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											disabled: verifyingId === decl.id || decl.status === "REJECTED",
											onClick: () => handleVerify(decl.id, "REJECT"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }), "Reject"]
										})]
									})]
								})]
							}, decl.id))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: membersOpen ? "secondary" : "outline",
							className: "h-auto w-full justify-between px-4 py-3 text-left",
							onClick: () => setMembersOpen((v) => !v),
							"aria-expanded": membersOpen,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-sm font-bold",
									children: [
										t("admin.pwResetTitle"),
										" (",
										filteredMembers.length,
										")"
									]
								})]
							}), membersOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4 shrink-0 text-muted-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground" })]
						}), membersOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 border-t pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2.5 lg:flex-row lg:items-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "search",
										name: "jag-directory-search",
										autoComplete: "off",
										spellCheck: false,
										value: memberSearch,
										onChange: (e) => setMemberSearch(e.target.value),
										placeholder: t("admin.pwResetSearch"),
										className: "h-9 flex-1 text-sm"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": t("admin.membersFilterYear"),
										value: memberYearFilter,
										onChange: (e) => setMemberYearFilter(e.target.value),
										className: "h-9 rounded-md border bg-background px-3 text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "ALL",
											children: t("admin.membersAllYears")
										}), ACADEMIC_YEARS.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: y,
											children: translateAcademicYear(y, lang)
										}, y))]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": t("admin.membersFilterStatus"),
										value: memberPaymentFilter,
										onChange: (e) => setMemberPaymentFilter(e.target.value),
										className: "h-9 rounded-md border bg-background px-3 text-xs font-semibold",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "ALL",
												children: t("admin.membersStatusAll")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "PAID",
												children: t("admin.membersStatusPaid")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "UNPAID",
												children: t("admin.membersStatusUnpaid")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "PENDING_VERIFICATION",
												children: t("admin.membersStatusPending")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "GRADUATED",
												children: t("admin.membersStatusGraduated")
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										variant: "brand",
										className: "h-9 shrink-0",
										disabled: exportingPdf || filteredMembers.length === 0,
										onClick: () => void downloadMembersPdf(filteredMembers, currentPdfScope.label, currentPdfScope.title),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }),
											t("admin.membersDownloadPdf"),
											" (",
											filteredMembers.length,
											")"
										]
									}),
									hasActiveMemberFilter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										variant: "ghost",
										className: "h-9 shrink-0 text-xs",
										onClick: () => {
											setMemberSearch("");
											setMemberYearFilter("ALL");
											setMemberPaymentFilter("ALL");
										},
										children: t("admin.membersClearFilters")
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 max-h-[34rem] space-y-2.5 overflow-y-auto pr-1",
								children: filteredMembers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-dashed p-6 text-center text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("admin.membersEmpty") }), hasActiveMemberFilter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										className: "mt-3",
										onClick: () => {
											setMemberSearch("");
											setMemberYearFilter("ALL");
											setMemberPaymentFilter("ALL");
										},
										children: t("admin.membersClearFilters")
									})]
								}) : filteredMembers.map((member) => {
									const isEditing = editingMemberId === member.id;
									const isConfirmingDelete = confirmDeleteMemberId === member.id;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border bg-background p-3.5 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-start justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "font-bold",
															children: member.fullName
														}),
														member.isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-md border border-brand/30 bg-brand/10 px-1.5 py-0.5 text-[10px] font-bold text-brand",
															children: t("admin.membersAdminBadge")
														}),
														member.isCurrentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-md border bg-muted px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground",
															children: t("admin.membersYouBadge")
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-muted-foreground",
													children: [
														member.phone,
														member.department,
														member.academicYear ? translateAcademicYear(member.academicYear, lang) : null,
														member.university,
														member.telegramUsername ? `@${member.telegramUsername}` : null
													].filter(Boolean).join(" · ") || "JAG member"
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [
														member.isGraduated && member.paymentStatus !== "PAID" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:text-sky-300",
															children: t("admin.membersGraduatedExempt")
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: member.paymentStatus }),
														member.mustChangePassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-md border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300",
															children: t("admin.pwResetPendingBadge")
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: cn("rounded-md border px-2 py-0.5 text-[11px] font-bold", member.telegramLinked && member.telegramActive ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-muted text-muted-foreground"),
															children: member.telegramLinked ? t("admin.pwResetLinked") : t("admin.pwResetNotLinked")
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															type: "button",
															size: "sm",
															variant: "ghost",
															className: "h-7 px-2 text-xs",
															onClick: () => {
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
																	newPassword: ""
																});
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" }), isEditing ? t("admin.membersCancelEdit") : t("admin.membersEditBtn")]
														}),
														!member.isCurrentUser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															type: "button",
															size: "sm",
															variant: "ghost",
															className: "h-7 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive",
															onClick: () => {
																setEditingMemberId(null);
																setConfirmDeleteMemberId(isConfirmingDelete ? null : member.id);
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), t("admin.membersDeleteBtn")]
														})
													]
												})]
											}),
											isConfirmingDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-medium text-destructive",
													children: t("admin.membersDeletePrompt")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														type: "button",
														size: "sm",
														variant: "outline",
														disabled: deletingMemberId === member.id,
														onClick: () => setConfirmDeleteMemberId(null),
														children: t("admin.membersCancelEdit")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
														type: "button",
														size: "sm",
														variant: "destructive",
														disabled: deletingMemberId === member.id,
														onClick: async () => {
															setDeletingMemberId(member.id);
															try {
																await submitMemberDelete({ data: { targetUserId: member.id } });
																toast.success(t("admin.membersDeleted"));
																setConfirmDeleteMemberId(null);
																await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
															} catch (err) {
																toast.error(err instanceof Error ? err.message : "Could not delete member account.");
															} finally {
																setDeletingMemberId(null);
															}
														},
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), deletingMemberId === member.id ? t("admin.membersDeleting") : t("admin.membersDeleteConfirmBtn")]
													})]
												})]
											}),
											isEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
												className: "mt-3 grid gap-2.5 rounded-xl border bg-card p-3 sm:grid-cols-2",
												onSubmit: async (e) => {
													e.preventDefault();
													if (editMemberForm.newPassword.trim() && editMemberForm.newPassword.trim().length < 8) {
														toast.error(t("pw.tooShort"));
														return;
													}
													setSavingMemberEdit(true);
													try {
														const res = await submitMemberUpdate({ data: {
															targetUserId: member.id,
															fullName: editMemberForm.fullName.trim(),
															phone: editMemberForm.phone.trim() || null,
															university: editMemberForm.university.trim(),
															department: editMemberForm.department.trim(),
															academicYear: editMemberForm.academicYear,
															newPassword: editMemberForm.newPassword.trim() || null
														} });
														if (res.passwordChanged && res.temporaryPassword) setResetResultByUserId((prev) => ({
															...prev,
															[member.id]: {
																temporaryPassword: res.temporaryPassword,
																deliveredViaTelegram: res.deliveredViaTelegram
															}
														}));
														toast.success(t("admin.membersUpdated"));
														setEditingMemberId(null);
														await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
													} catch (err) {
														toast.error(err instanceof Error ? err.message : "Could not update member account.");
													} finally {
														setSavingMemberEdit(false);
													}
												},
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `edit-name-${member.id}`,
														children: t("admin.membersFullName")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `edit-name-${member.id}`,
														required: true,
														minLength: 2,
														maxLength: 80,
														value: editMemberForm.fullName,
														onChange: (e) => setEditMemberForm({
															...editMemberForm,
															fullName: e.target.value
														}),
														className: "h-8 text-xs"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `edit-phone-${member.id}`,
														children: t("admin.membersPhone")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `edit-phone-${member.id}`,
														value: editMemberForm.phone,
														onChange: (e) => setEditMemberForm({
															...editMemberForm,
															phone: e.target.value
														}),
														placeholder: "+2519...",
														className: "h-8 text-xs"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `edit-univ-${member.id}`,
														children: t("admin.membersUniversity")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `edit-univ-${member.id}`,
														value: editMemberForm.university,
														onChange: (e) => setEditMemberForm({
															...editMemberForm,
															university: e.target.value
														}),
														className: "h-8 text-xs"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `edit-dept-${member.id}`,
														children: t("admin.membersDepartment")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `edit-dept-${member.id}`,
														value: editMemberForm.department,
														onChange: (e) => setEditMemberForm({
															...editMemberForm,
															department: e.target.value
														}),
														className: "h-8 text-xs"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `edit-year-${member.id}`,
														children: t("admin.membersYear")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														id: `edit-year-${member.id}`,
														value: editMemberForm.academicYear,
														onChange: (e) => setEditMemberForm({
															...editMemberForm,
															academicYear: e.target.value
														}),
														className: "h-8 w-full rounded-md border bg-background px-2 text-xs",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "",
															children: t("settings.selectYear")
														}), ACADEMIC_YEARS.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: y,
															children: translateAcademicYear(y, lang)
														}, y))]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: `edit-pw-${member.id}`,
														children: t("admin.membersNewPasswordOpt")
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
														id: `edit-pw-${member.id}`,
														type: "password",
														autoComplete: "new-password",
														minLength: 8,
														maxLength: 128,
														value: editMemberForm.newPassword,
														onChange: (e) => setEditMemberForm({
															...editMemberForm,
															newPassword: e.target.value
														}),
														className: "h-8 text-xs"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2 sm:col-span-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															type: "button",
															size: "sm",
															variant: "outline",
															disabled: resettingUserId === member.id,
															onClick: async () => {
																setResettingUserId(member.id);
																try {
																	const res = await submitMemberPasswordReset({ data: { targetUserId: member.id } });
																	setResetResultByUserId((prev) => ({
																		...prev,
																		[member.id]: {
																			temporaryPassword: res.temporaryPassword,
																			deliveredViaTelegram: res.deliveredViaTelegram
																		}
																	}));
																	toast.success(res.deliveredViaTelegram ? t("admin.pwResetSent") : t("admin.pwResetManualDone"));
																	setEditingMemberId(null);
																	await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
																} catch (err) {
																	toast.error(err instanceof Error ? err.message : "Could not reset member password.");
																} finally {
																	setResettingUserId(null);
																}
															},
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-3.5 w-3.5" }), resettingUserId === member.id ? t("admin.pwResetSending") : member.telegramLinked && member.telegramActive ? t("admin.pwResetSendBtn") : t("admin.pwResetSetBtn")]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "button",
																size: "sm",
																variant: "outline",
																onClick: () => setEditingMemberId(null),
																children: t("admin.membersCancelEdit")
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
																type: "submit",
																size: "sm",
																variant: "brand",
																disabled: savingMemberEdit,
																children: savingMemberEdit ? t("admin.membersSavingEdit") : t("admin.membersSaveEdit")
															})]
														})]
													})
												]
											}),
											resetResultByUserId[member.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-bold text-emerald-800 dark:text-emerald-300",
															children: t("admin.pwResetCreatedBoxTitle")
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: async () => {
																	await navigator.clipboard.writeText(resetResultByUserId[member.id]?.temporaryPassword ?? "");
																	toast.success(t("admin.pwResetCopiedPw"));
																},
																className: "inline-flex items-center gap-1 rounded border border-emerald-600/30 bg-background px-2 py-0.5 font-semibold hover:bg-secondary",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), t("admin.pwResetCopyPw")]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setResetResultByUserId((prev) => ({
																	...prev,
																	[member.id]: null
																})),
																className: "text-muted-foreground hover:text-foreground",
																children: t("admin.pwResetDismiss")
															})]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1.5 select-all font-mono text-sm font-bold text-foreground",
														children: resetResultByUserId[member.id]?.temporaryPassword
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-muted-foreground",
														children: resetResultByUserId[member.id]?.deliveredViaTelegram ? t("admin.pwResetViaBotNote") : t("admin.pwResetDirectNote")
													})
												]
											})
										]
									}, member.id);
								})
							})]
						})]
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-lg font-bold",
									children: "Bot Connection & Webhook Setup"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [
										"Connect Telegram directly to this website so the bot replies to",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "rounded bg-muted px-1 py-0.5 text-xs",
											children: "/start"
										}),
										",",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
											className: "rounded bg-muted px-1 py-0.5 text-xs",
											children: "/link"
										}),
										", and ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "I Paid"
										}),
										" button clicks."
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "brand",
										disabled: runningAction !== null,
										onClick: async () => {
											setRunningAction("webhook");
											try {
												const res = await triggerSyncWebhook();
												toast.success(`Telegram webhook connected to ${res.webhookUrl}`);
												await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
											} catch (err) {
												toast.error(err instanceof Error ? err.message : "Could not connect Telegram webhook.");
											} finally {
												setRunningAction(null);
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4" }), runningAction === "webhook" ? "Connecting…" : "Connect Webhook Now"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										disabled: runningAction !== null,
										onClick: async () => {
											setRunningAction("test");
											try {
												await triggerTestMessage();
												toast.success("Test message sent to your Telegram admin chat.");
											} catch (err) {
												toast.error(err instanceof Error ? err.message : "Could not send test message.");
											} finally {
												setRunningAction(null);
											}
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "h-4 w-4" }), runningAction === "test" ? "Sending…" : "Send Test Admin Message"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
								children: [
									{
										label: "Bot Token",
										ok: d.botConfigured
									},
									{
										label: "Webhook Secret",
										ok: d.webhookSecretConfigured
									},
									{
										label: "Cron Secret",
										ok: d.cronSecretConfigured
									},
									{
										label: "Admin Chat ID",
										ok: d.adminChatConfigured
									}
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold", item.ok ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-destructive/30 bg-destructive/10 text-destructive"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.ok ? "Configured" : "Missing" })]
								}, item.label))
							}),
							d.webhookInfo?.lastErrorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold",
									children: "Last Telegram Delivery Error"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5",
									children: d.webhookInfo.lastErrorMessage
								})] })]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold",
							children: "Telegram Automation & Outbox"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Bot: ",
								d.botUsername ? `@${d.botUsername}` : "Not verified",
								" · Manually trigger update delivery or due fee reminders."
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								disabled: runningAction !== null,
								onClick: async () => {
									setRunningAction("outbox");
									try {
										const res = await triggerOutbox();
										toast.success(`Processed ${res.processedJobs} outbox job(s): ${res.sentCount} sent, ${res.failedCount} failed.`);
										await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
									} catch (err) {
										toast.error(err instanceof Error ? err.message : "Outbox run failed.");
									} finally {
										setRunningAction(null);
									}
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), runningAction === "outbox" ? "Processing…" : "Process Update Outbox"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "brand",
								disabled: runningAction !== null,
								onClick: async () => {
									setRunningAction("reminders");
									try {
										const res = await triggerReminders({ data: { bypassFrequencyCheck: false } });
										toast.success(`Sent ${res.sentCount} reminder(s), skipped ${res.skippedPaidOrPending} paid/pending, ${res.skippedGraduated} graduated.`);
										await qc.invalidateQueries({ queryKey: ["admin-dashboard"] });
									} catch (err) {
										toast.error(err instanceof Error ? err.message : "Reminder run failed.");
									} finally {
										setRunningAction(null);
									}
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellRing, { className: "h-4 w-4" }), runningAction === "reminders" ? "Sending…" : "Send Due Fee Reminders"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-base font-bold",
								children: [
									"Registered Telegram Subscribers (",
									d.subscribers.length,
									")"
								]
							}), d.subscribers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted-foreground",
								children: "No Telegram users have started the bot yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 divide-y rounded-xl border bg-background",
								children: d.subscribers.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 px-4 py-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: sub.displayName
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [sub.telegram_username ? `@${sub.telegram_username}` : `TG ID ${sub.telegram_user_id}`, sub.profileName ? ` · Linked to ${sub.profileName}` : " · Not linked to web profile"]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: sub.bot_blocked ? "BLOCKED" : sub.is_active ? "SENT" : "UNPAID" })]
								}, sub.id))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold",
								children: "Website Update Outbox History"
							}), d.outbox.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-muted-foreground",
								children: "New published JAG posts will appear here automatically."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 divide-y rounded-xl border bg-background",
								children: d.outbox.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "px-4 py-3 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: job.postTitle
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: job.status })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												"Attempts: ",
												job.attempt_count,
												"/",
												job.max_attempts,
												" · Created ",
												job.created_at.slice(0, 16).replace("T", " ")
											]
										}),
										job.last_error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-destructive",
											children: job.last_error
										})
									]
								}, job.id))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-bold",
								children: "Recent Fee Reminder Deliveries"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Failed/Blocked deliveries: ",
									failedRemindersCount,
									" reminders ·",
									" ",
									failedPostDeliveriesCount,
									" post updates"
								]
							})]
						}), d.reminderDeliveries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: "No fee reminders sent yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 divide-y rounded-xl border bg-background",
							children: d.reminderDeliveries.slice(0, 25).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: item.subscriberName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ml-2 text-xs text-muted-foreground",
										children: [
											item.semesterName,
											" ·",
											" ",
											item.sent_at.slice(0, 16).replace("T", " ")
										]
									}),
									item.error_message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-destructive",
										children: item.error_message
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: item.status })]
							}, item.id))
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { AdminDashboardPage as component };
