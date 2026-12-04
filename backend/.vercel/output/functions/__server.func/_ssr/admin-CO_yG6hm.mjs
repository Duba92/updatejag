import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, n as translateAcademicYear } from "./i18n-Qhqxv8gE.mjs";
import { A as KeyRound, H as Download, J as CircleX, K as Clock, O as Link2, U as CreditCard, W as Copy, X as CircleCheck, _ as Plus, c as Trash2, ct as BellRing, d as ShieldCheck, i as Users, m as Send, nt as CalendarRange, r as Wallet, s as TriangleAlert, x as MessageSquare, y as Pencil } from "../_libs/lucide-react.mjs";
import { t as ACADEMIC_YEARS } from "./constants-BTsVmUlN.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { t as Input } from "./input-CHNUU2oE.mjs";
import { t as Label } from "./label-BucpE7AM.mjs";
import { a as getMyAdminAccess, c as runOutboxNow, d as saveSemesterConfig, f as sendTestTelegramMessage, g as verifyPayment, h as updateMemberAccount, i as getAdminDashboard, l as runRemindersNow, p as syncTelegramWebhook, r as deleteMemberAccount, s as resetMemberPassword, t as claimInitialAdmin, u as savePaymentMethods } from "./admin.functions-CKA-BjIc.mjs";
import { t as Textarea } from "./textarea-GZsgp8zB.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-CO_yG6hm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/routes/_authenticated/admin.tsx?tsr-split=component";
function StatusBadge({ status }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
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
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 10
	}, this);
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
	const triggerReminders = useServerFn(runRemindersNow);
	const triggerOutbox = useServerFn(runOutboxNow);
	const triggerSyncWebhook = useServerFn(syncTelegramWebhook);
	const triggerTestMessage = useServerFn(sendTestTelegramMessage);
	const [tab, setTab] = (0, import_react.useState)("association");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("ALL");
	const [bootstrapSecret, setBootstrapSecret] = (0, import_react.useState)("");
	const [claiming, setClaiming] = (0, import_react.useState)(false);
	const [editingSemesterId, setEditingSemesterId] = (0, import_react.useState)(void 0);
	const [semesterForm, setSemesterForm] = (0, import_react.useState)({
		name: "",
		startDate: "",
		endDate: "",
		contributionAmountEtb: "100",
		paymentInstructions: "",
		paymentAccountInfo: "",
		reminderFrequencyHours: "72",
		remindersEnabled: true
	});
	const [savingSemester, setSavingSemester] = (0, import_react.useState)(false);
	const [pmMethods, setPmMethods] = (0, import_react.useState)([{
		methodName: "",
		accountNumber: "",
		accountHolder: ""
	}]);
	const [pmInstructions, setPmInstructions] = (0, import_react.useState)("");
	const [pmAmount, setPmAmount] = (0, import_react.useState)("100");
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
		setPmInstructions(dash.paymentInstructions || "");
		setPmAmount(String(dash.paymentContributionAmountEtb || 100));
		setPmInitialized(true);
	}, [dashboardQuery.data, pmInitialized]);
	if (accessQuery.isLoading) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mx-auto mt-10 h-96 max-w-6xl animate-pulse rounded-3xl bg-muted" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 130,
		columnNumber: 12
	}, this);
	const access = accessQuery.data;
	if (!access?.isAdmin) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-xl px-4 py-14",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "rounded-3xl border bg-card p-8 shadow-sm",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid h-11 w-11 place-items-center rounded-2xl bg-brand/10 text-brand",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "h-6 w-6" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 138,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 137,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "text-xl font-extrabold",
					children: !access?.hasAnyAdmin ? "Initial Admin Setup" : "Administrator Access Required"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 141,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm text-muted-foreground",
					children: !access?.hasAnyAdmin ? "No association administrator has been assigned yet." : "This section is restricted to JAG association administrators."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 144,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 140,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 136,
				columnNumber: 11
			}, this), !access?.hasAnyAdmin && /* @__PURE__ */ (void 0)("form", {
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
					/* @__PURE__ */ (void 0)("p", {
						className: "text-sm text-muted-foreground",
						children: "Claim the initial administrator role to configure semesters, verify contribution declarations, and manage Telegram notifications."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 172,
						columnNumber: 15
					}, this),
					access?.requiresBootstrapSecret && /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)(Label, {
						htmlFor: "bootstrap-secret",
						children: "Administrator setup code"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 178,
						columnNumber: 19
					}, this), /* @__PURE__ */ (void 0)(Input, {
						id: "bootstrap-secret",
						type: "password",
						required: true,
						value: bootstrapSecret,
						onChange: (e) => setBootstrapSecret(e.target.value),
						placeholder: "Enter setup code"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 181,
						columnNumber: 19
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 177,
						columnNumber: 51
					}, this),
					/* @__PURE__ */ (void 0)(Button, {
						type: "submit",
						variant: "brand",
						className: "w-full",
						disabled: claiming,
						children: claiming ? "Setting up…" : "Become Association Administrator"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 183,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 150,
				columnNumber: 36
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 135,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 134,
		columnNumber: 12
	}, this);
	if (dashboardQuery.isLoading || !dashboardQuery.data) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mx-auto mt-10 h-96 max-w-6xl animate-pulse rounded-3xl bg-muted" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 191,
		columnNumber: 12
	}, this);
	const d = dashboardQuery.data;
	const resetSemesterForm = () => {
		setEditingSemesterId(void 0);
		setSemesterForm({
			name: "",
			startDate: "",
			endDate: "",
			contributionAmountEtb: "100",
			paymentInstructions: "",
			paymentAccountInfo: "",
			reminderFrequencyHours: "72",
			remindersEnabled: true
		});
	};
	const loadSemesterIntoForm = (sem) => {
		setEditingSemesterId(sem.id);
		setSemesterForm({
			name: sem.name,
			startDate: sem.start_date,
			endDate: sem.end_date,
			contributionAmountEtb: String(sem.contribution_amount_etb),
			paymentInstructions: sem.payment_instructions,
			paymentAccountInfo: sem.payment_account_info,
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
				paymentAccountInfo: semesterForm.paymentAccountInfo.trim(),
				reminderFrequencyHours: freq,
				remindersEnabled: semesterForm.remindersEnabled
			} });
			toast.success(editingSemesterId ? "Semester updated" : "Semester created");
			resetSemesterForm();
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
		const cleanInstructions = pmInstructions.trim();
		if (cleanInstructions.length < 5) {
			toast.error("Enter payment instructions (at least 5 characters).");
			return;
		}
		const parsedAmount = Number(pmAmount);
		if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
			toast.error("Enter a valid contribution amount in ETB.");
			return;
		}
		setSavingPm(true);
		try {
			const targetSemId = d.activeSemester?.id ?? d.semesters[0]?.id;
			const saved = await submitPaymentMethods({ data: {
				methods: validMethods,
				paymentInstructions: cleanInstructions,
				contributionAmountEtb: parsedAmount,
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
	const filteredDeclarations = statusFilter === "ALL" ? d.declarations : d.declarations.filter((item) => item.status === statusFilter);
	const pendingCount = d.declarations.filter((item) => item.status === "PENDING_VERIFICATION").length;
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-6xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-xs font-bold uppercase tracking-wider text-brand",
						children: t("admin.eyebrow")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 502,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
						className: "mt-1 text-3xl font-extrabold tracking-tight",
						children: t("admin.title")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 505,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: [
							"Active date (",
							d.today,
							"):",
							" ",
							d.activeSemester ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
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
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 510,
								columnNumber: 33
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: "No active semester configured for today" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 514,
								columnNumber: 25
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 508,
						columnNumber: 11
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 501,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex rounded-xl border bg-card p-1",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						onClick: () => setTab("association"),
						className: cn("flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition", tab === "association" ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CreditCard, { className: "h-4 w-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 520,
							columnNumber: 13
						}, this), t("admin.tabAssociation")]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 519,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						onClick: () => setTab("telegram"),
						className: cn("flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition", tab === "telegram" ? "bg-brand text-brand-foreground" : "text-muted-foreground hover:text-foreground"),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BellRing, { className: "h-4 w-4" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 524,
							columnNumber: 13
						}, this), t("admin.tabTelegram")]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 523,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 518,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 500,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between text-xs font-semibold text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("admin.kpiPending") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 534,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Clock, { className: "h-4 w-4 text-amber-600" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 535,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 533,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-2xl font-extrabold",
							children: pendingCount
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 537,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 532,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between text-xs font-semibold text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("admin.kpiPaid") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 541,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleCheck, { className: "h-4 w-4 text-emerald-600" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 542,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 540,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-2xl font-extrabold",
							children: paidCount
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 544,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 539,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between text-xs font-semibold text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("admin.kpiUnpaid") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 548,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CalendarRange, { className: "h-4 w-4 text-brand" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 549,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 547,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-2xl font-extrabold",
							children: d.unpaidMembers.length
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 551,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 546,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "rounded-2xl border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between text-xs font-semibold text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("admin.kpiSubscribers") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 557,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Users, { className: "h-4 w-4 text-brand" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 558,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 556,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2 text-2xl font-extrabold",
							children: activeSubscribersCount
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 560,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 555,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 531,
				columnNumber: 7
			}, this),
			tab === "association" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-8 grid gap-8 lg:grid-cols-[420px_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Wallet, { className: "h-5 w-5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 572,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 571,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									className: "text-base font-bold",
									children: t("admin.pmTitle")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 575,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-0.5 text-xs text-muted-foreground",
									children: t("admin.pmDesc")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 576,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 574,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 570,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
								onSubmit: handleSavePaymentMethods,
								className: "mt-4 space-y-3",
								children: [
									pmMethods.map((method, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-2 rounded-xl border bg-background p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "text-xs font-bold text-muted-foreground",
													children: ["#", idx + 1]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 585,
													columnNumber: 23
												}, this), pmMethods.length > 1 && /* @__PURE__ */ (void 0)("button", {
													type: "button",
													onClick: () => setPmMethods((cur) => cur.filter((_, i) => i !== idx)),
													className: "inline-flex items-center gap-1 text-xs font-semibold text-destructive hover:underline",
													children: [/* @__PURE__ */ (void 0)(Trash2, { className: "h-3.5 w-3.5" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 589,
														columnNumber: 27
													}, this), t("admin.pmRemoveBtn")]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 588,
													columnNumber: 48
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 584,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
												htmlFor: `pm-name-${idx}`,
												children: t("admin.pmMethodName")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 594,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												id: `pm-name-${idx}`,
												required: true,
												value: method.methodName,
												onChange: (e) => setPmMethods((cur) => cur.map((item, i) => i === idx ? {
													...item,
													methodName: e.target.value
												} : item)),
												placeholder: "e.g. CBE / Telebirr / Coopbank"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 597,
												columnNumber: 23
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 593,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
												htmlFor: `pm-acct-${idx}`,
												children: t("admin.pmAccountNumber")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 603,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												id: `pm-acct-${idx}`,
												required: true,
												value: method.accountNumber,
												onChange: (e) => setPmMethods((cur) => cur.map((item, i) => i === idx ? {
													...item,
													accountNumber: e.target.value
												} : item)),
												placeholder: "e.g. 1000123456789 / 0912345678"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 606,
												columnNumber: 23
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 602,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
												htmlFor: `pm-holder-${idx}`,
												children: t("admin.pmAccountHolder")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 612,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												id: `pm-holder-${idx}`,
												value: method.accountHolder ?? "",
												onChange: (e) => setPmMethods((cur) => cur.map((item, i) => i === idx ? {
													...item,
													accountHolder: e.target.value
												} : item)),
												placeholder: "e.g. JAG Students Association"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 615,
												columnNumber: 23
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 611,
												columnNumber: 21
											}, this)
										]
									}, idx, true, {
										fileName: _jsxFileName,
										lineNumber: 583,
										columnNumber: 49
									}, this)),
									pmMethods.length < 10 && /* @__PURE__ */ (void 0)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										className: "w-full",
										onClick: () => setPmMethods((cur) => [...cur, {
											methodName: "",
											accountNumber: "",
											accountHolder: ""
										}]),
										children: [/* @__PURE__ */ (void 0)(Plus, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 627,
											columnNumber: 21
										}, this), t("admin.pmAddBtn").replace(/^\+\s*/, "")]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 622,
										columnNumber: 43
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "pm-amount",
										children: t("admin.pmAmount")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 632,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "pm-amount",
										type: "number",
										min: "1",
										step: "0.01",
										required: true,
										value: pmAmount,
										onChange: (e) => setPmAmount(e.target.value)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 633,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 631,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "pm-instructions",
										children: t("admin.pmInstructions")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 636,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
										id: "pm-instructions",
										rows: 3,
										required: true,
										value: pmInstructions,
										onChange: (e) => setPmInstructions(e.target.value),
										placeholder: "Transfer your contribution and write your full name in the reference."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 639,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 635,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "submit",
										variant: "brand",
										className: "w-full",
										disabled: savingPm,
										children: savingPm ? t("admin.pmSaving") : t("admin.pmSaveBtn")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 641,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 582,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 569,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									className: "text-lg font-bold",
									children: editingSemesterId ? "Edit Semester" : "Configure Semester"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 649,
									columnNumber: 17
								}, this), editingSemesterId && /* @__PURE__ */ (void 0)("button", {
									type: "button",
									onClick: resetSemesterForm,
									className: "text-xs font-semibold text-brand hover:underline",
									children: "+ New semester"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 652,
									columnNumber: 39
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 648,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
								onSubmit: handleSaveSemester,
								className: "mt-4 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "sem-name",
										children: "Semester name"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 658,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "sem-name",
										required: true,
										value: semesterForm.name,
										onChange: (e) => setSemesterForm({
											...semesterForm,
											name: e.target.value
										}),
										placeholder: "e.g. 2026 Semester II"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 659,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 657,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "sem-start",
											children: "Start date"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 666,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											id: "sem-start",
											type: "date",
											required: true,
											value: semesterForm.startDate,
											onChange: (e) => setSemesterForm({
												...semesterForm,
												startDate: e.target.value
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 667,
											columnNumber: 21
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 665,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "sem-end",
											children: "End date"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 673,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											id: "sem-end",
											type: "date",
											required: true,
											value: semesterForm.endDate,
											onChange: (e) => setSemesterForm({
												...semesterForm,
												endDate: e.target.value
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 674,
											columnNumber: 21
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 672,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 664,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "sem-amount",
											children: "Contribution (ETB)"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 682,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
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
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 683,
											columnNumber: 21
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 681,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "sem-freq",
											children: "Reminder every (hrs)"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 689,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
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
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 690,
											columnNumber: 21
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 688,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 680,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "sem-acct",
										children: "Payment account information"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 697,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
										id: "sem-acct",
										required: true,
										rows: 3,
										value: semesterForm.paymentAccountInfo,
										onChange: (e) => setSemesterForm({
											...semesterForm,
											paymentAccountInfo: e.target.value
										}),
										placeholder: "• CBE: 1000... (JAG Students Association)"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 698,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 696,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "sem-inst",
											children: "Payment instructions"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 704,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
											id: "sem-inst",
											required: true,
											rows: 3,
											value: semesterForm.paymentInstructions,
											onChange: (e) => setSemesterForm({
												...semesterForm,
												paymentInstructions: e.target.value
											}),
											placeholder: "Transfer the contribution and include your full name in the reference."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 705,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-1.5 text-xs text-muted-foreground",
											children: t("admin.paymentSharedNote")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 709,
											columnNumber: 19
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 703,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
										className: "flex items-center gap-2.5 text-sm font-medium",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
											type: "checkbox",
											checked: semesterForm.remindersEnabled,
											onChange: (e) => setSemesterForm({
												...semesterForm,
												remindersEnabled: e.target.checked
											}),
											className: "h-4 w-4 accent-brand"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 714,
											columnNumber: 19
										}, this), "Enable automatic reminders during semester dates"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 713,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "submit",
										variant: "brand",
										className: "w-full",
										disabled: savingSemester,
										children: savingSemester ? "Saving…" : editingSemesterId ? "Update Semester" : "Save Semester"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 720,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 656,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 647,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "text-base font-bold",
								children: "Configured Semesters"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 727,
								columnNumber: 15
							}, this), d.semesters.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-sm text-muted-foreground",
								children: "No semesters configured yet. Create one above to schedule fee reminders."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 728,
								columnNumber: 43
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 space-y-3",
								children: d.semesters.map((sem) => {
									const inWindow = sem.start_date <= d.today && sem.end_date >= d.today;
									return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "rounded-xl border bg-background p-3.5 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "font-bold",
												children: sem.name
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 737,
												columnNumber: 29
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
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
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 738,
												columnNumber: 29
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 736,
												columnNumber: 27
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
												type: "button",
												variant: "outline",
												size: "sm",
												onClick: () => loadSemesterIntoForm(sem),
												children: "Edit"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 744,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 735,
											columnNumber: 25
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mt-2 flex flex-wrap gap-2 text-[11px] font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: cn("rounded px-2 py-0.5", inWindow ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-muted text-muted-foreground"),
												children: inWindow ? "In active date window" : "Outside current dates"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 749,
												columnNumber: 27
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: cn("rounded px-2 py-0.5", sem.reminders_enabled ? "bg-brand/15 text-brand" : "bg-muted text-muted-foreground"),
												children: sem.reminders_enabled ? "Reminders enabled" : "Reminders paused"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 752,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 748,
											columnNumber: 25
										}, this)]
									}, sem.id, true, {
										fileName: _jsxFileName,
										lineNumber: 734,
										columnNumber: 22
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 731,
								columnNumber: 24
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 726,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 568,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									className: "text-lg font-bold",
									children: "Payment Declarations & Verification"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 766,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-wrap gap-1.5",
									children: [
										"ALL",
										"PENDING_VERIFICATION",
										"PAID",
										"REJECTED"
									].map((status) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										onClick: () => setStatusFilter(status),
										className: cn("rounded-lg border px-2.5 py-1 text-xs font-semibold transition", statusFilter === status ? "border-brand bg-brand text-brand-foreground" : "bg-background text-muted-foreground hover:text-foreground"),
										children: status === "PENDING_VERIFICATION" ? "Pending" : status
									}, status, false, {
										fileName: _jsxFileName,
										lineNumber: 770,
										columnNumber: 97
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 769,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 765,
								columnNumber: 15
							}, this), filteredDeclarations.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-6 text-sm text-muted-foreground",
								children: "No payment declarations matching this filter yet."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 776,
								columnNumber: 52
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-4 space-y-3",
								children: filteredDeclarations.map((decl) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "rounded-xl border bg-background p-4",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-wrap items-start justify-between gap-3",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "font-bold",
														children: decl.memberName
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 783,
														columnNumber: 29
													}, this),
													decl.telegramUsername && /* @__PURE__ */ (void 0)("span", {
														className: "text-xs text-muted-foreground",
														children: ["@", decl.telegramUsername]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 784,
														columnNumber: 55
													}, this),
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StatusBadge, { status: decl.status }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 787,
														columnNumber: 29
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 782,
												columnNumber: 27
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "mt-1 text-xs text-muted-foreground",
												children: [
													decl.semesterName,
													" · ",
													decl.amount_etb,
													" ETB · Declared",
													" ",
													decl.declared_at ? decl.declared_at.slice(0, 16).replace("T", " ") : "—"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 789,
												columnNumber: 27
											}, this),
											decl.verification_note && /* @__PURE__ */ (void 0)("p", {
												className: "mt-1 text-xs text-muted-foreground",
												children: ["Note: ", decl.verification_note]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 794,
												columnNumber: 54
											}, this)
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 781,
											columnNumber: 25
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 780,
										columnNumber: 23
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-3 flex flex-col gap-2 sm:flex-row sm:items-center",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											value: noteByDeclarationId[decl.id] ?? "",
											onChange: (e) => setNoteByDeclarationId({
												...noteByDeclarationId,
												[decl.id]: e.target.value
											}),
											placeholder: "Optional verification note (sent to member)",
											className: "h-8 text-xs"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 801,
											columnNumber: 25
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex shrink-0 gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
												type: "button",
												size: "sm",
												variant: "brand",
												disabled: verifyingId === decl.id || decl.status === "PAID",
												onClick: () => handleVerify(decl.id, "CONFIRM"),
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleCheck, { className: "h-3.5 w-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 807,
													columnNumber: 29
												}, this), "Confirm Paid"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 806,
												columnNumber: 27
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
												type: "button",
												size: "sm",
												variant: "outline",
												disabled: verifyingId === decl.id || decl.status === "REJECTED",
												onClick: () => handleVerify(decl.id, "REJECT"),
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleX, { className: "h-3.5 w-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 811,
													columnNumber: 29
												}, this), "Reject"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 810,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 805,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 800,
										columnNumber: 23
									}, this)]
								}, decl.id, true, {
									fileName: _jsxFileName,
									lineNumber: 779,
									columnNumber: 53
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 778,
								columnNumber: 24
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 764,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "text-base font-bold",
								children: [
									"Unpaid Registered Members",
									" ",
									d.activeSemester ? `(${d.activeSemester.name})` : ""
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 821,
								columnNumber: 15
							}, this), !d.activeSemester ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Configure an active semester for today to track unpaid members."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 825,
								columnNumber: 36
							}, this) : d.unpaidMembers.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: [
									"No unpaid Telegram subscribers for ",
									d.activeSemester.name,
									"."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 828,
								columnNumber: 55
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 divide-y rounded-xl border bg-background",
								children: d.unpaidMembers.map((member) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex items-center justify-between px-4 py-2.5 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-semibold",
										children: member.displayName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 833,
										columnNumber: 25
									}, this), member.telegram_username && /* @__PURE__ */ (void 0)("span", {
										className: "ml-2 text-xs text-muted-foreground",
										children: ["@", member.telegram_username]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 836,
										columnNumber: 54
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 832,
										columnNumber: 23
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StatusBadge, { status: "UNPAID" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 840,
										columnNumber: 23
									}, this)]
								}, member.id, true, {
									fileName: _jsxFileName,
									lineNumber: 831,
									columnNumber: 50
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 830,
								columnNumber: 24
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 820,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-start gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Users, { className: "h-5 w-5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 849,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 848,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
											className: "text-base font-bold",
											children: [
												t("admin.pwResetTitle"),
												" (",
												filteredMembers.length,
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 852,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-0.5 text-xs text-muted-foreground",
											children: t("admin.pwResetDesc")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 855,
											columnNumber: 21
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 851,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 847,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 846,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4 flex flex-col gap-2.5 lg:flex-row lg:items-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											type: "search",
											name: "jag-directory-search",
											autoComplete: "off",
											spellCheck: false,
											value: memberSearch,
											onChange: (e) => setMemberSearch(e.target.value),
											placeholder: t("admin.pwResetSearch"),
											className: "h-9 flex-1 text-sm"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 863,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
											"aria-label": t("admin.membersFilterYear"),
											value: memberYearFilter,
											onChange: (e) => setMemberYearFilter(e.target.value),
											className: "h-9 rounded-md border bg-background px-3 text-xs font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
												value: "ALL",
												children: t("admin.membersAllYears")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 865,
												columnNumber: 19
											}, this), ACADEMIC_YEARS.map((y) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
												value: y,
												children: translateAcademicYear(y, lang)
											}, y, false, {
												fileName: _jsxFileName,
												lineNumber: 866,
												columnNumber: 44
											}, this))]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 864,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
											"aria-label": t("admin.membersFilterStatus"),
											value: memberPaymentFilter,
											onChange: (e) => setMemberPaymentFilter(e.target.value),
											className: "h-9 rounded-md border bg-background px-3 text-xs font-semibold",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
													value: "ALL",
													children: t("admin.membersStatusAll")
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 871,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
													value: "PAID",
													children: t("admin.membersStatusPaid")
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 872,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
													value: "UNPAID",
													children: t("admin.membersStatusUnpaid")
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 873,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
													value: "PENDING_VERIFICATION",
													children: t("admin.membersStatusPending")
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 876,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
													value: "GRADUATED",
													children: t("admin.membersStatusGraduated")
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 879,
													columnNumber: 19
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 870,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
											type: "button",
											size: "sm",
											variant: "brand",
											className: "h-9 shrink-0",
											disabled: exportingPdf || filteredMembers.length === 0,
											onClick: () => void downloadMembersPdf(filteredMembers, currentPdfScope.label, currentPdfScope.title),
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, { className: "h-3.5 w-3.5" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 884,
													columnNumber: 19
												}, this),
												t("admin.membersDownloadPdf"),
												" (",
												filteredMembers.length,
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 883,
											columnNumber: 17
										}, this),
										hasActiveMemberFilter && /* @__PURE__ */ (void 0)(Button, {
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
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 887,
											columnNumber: 43
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 862,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4 max-h-[34rem] space-y-2.5 overflow-y-auto pr-1",
									children: filteredMembers.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "rounded-xl border border-dashed p-6 text-center text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: t("admin.membersEmpty") }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 898,
											columnNumber: 21
										}, this), hasActiveMemberFilter && /* @__PURE__ */ (void 0)(Button, {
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
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 899,
											columnNumber: 47
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 897,
										columnNumber: 49
									}, this) : filteredMembers.map((member) => {
										const isEditing = editingMemberId === member.id;
										const isConfirmingDelete = confirmDeleteMemberId === member.id;
										return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "rounded-xl border bg-background p-3.5 text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
													className: "flex flex-wrap items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
														className: "flex flex-wrap items-center gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
																className: "font-bold",
																children: member.fullName
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 913,
																columnNumber: 31
															}, this),
															member.isAdmin && /* @__PURE__ */ (void 0)("span", {
																className: "rounded-md border border-brand/30 bg-brand/10 px-1.5 py-0.5 text-[10px] font-bold text-brand",
																children: t("admin.membersAdminBadge")
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 914,
																columnNumber: 50
															}, this),
															member.isCurrentUser && /* @__PURE__ */ (void 0)("span", {
																className: "rounded-md border bg-muted px-1.5 py-0.5 text-[10px] font-bold text-muted-foreground",
																children: t("admin.membersYouBadge")
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 917,
																columnNumber: 56
															}, this)
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 912,
														columnNumber: 29
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
														className: "text-xs text-muted-foreground",
														children: [
															member.phone,
															member.department,
															member.academicYear ? translateAcademicYear(member.academicYear, lang) : null,
															member.university,
															member.telegramUsername ? `@${member.telegramUsername}` : null
														].filter(Boolean).join(" · ") || "JAG member"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 921,
														columnNumber: 29
													}, this)] }, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 911,
														columnNumber: 27
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
														className: "flex flex-wrap items-center gap-1.5",
														children: [
															member.isGraduated && member.paymentStatus !== "PAID" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
																className: "rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:text-sky-300",
																children: t("admin.membersGraduatedExempt")
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 926,
																columnNumber: 86
															}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StatusBadge, { status: member.paymentStatus }, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 928,
																columnNumber: 41
															}, this),
															member.mustChangePassword && /* @__PURE__ */ (void 0)("span", {
																className: "rounded-md border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300",
																children: t("admin.pwResetPendingBadge")
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 929,
																columnNumber: 59
															}, this),
															/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
																className: cn("rounded-md border px-2 py-0.5 text-[11px] font-bold", member.telegramLinked && member.telegramActive ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-muted text-muted-foreground"),
																children: member.telegramLinked ? t("admin.pwResetLinked") : t("admin.pwResetNotLinked")
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 932,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
																children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pencil, { className: "h-3.5 w-3.5" }, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 951,
																	columnNumber: 31
																}, this), isEditing ? t("admin.membersCancelEdit") : t("admin.membersEditBtn")]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 935,
																columnNumber: 29
															}, this),
															!member.isCurrentUser && /* @__PURE__ */ (void 0)(Button, {
																type: "button",
																size: "sm",
																variant: "ghost",
																className: "h-7 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive",
																onClick: () => {
																	setEditingMemberId(null);
																	setConfirmDeleteMemberId(isConfirmingDelete ? null : member.id);
																},
																children: [/* @__PURE__ */ (void 0)(Trash2, { className: "h-3.5 w-3.5" }, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 958,
																	columnNumber: 33
																}, this), t("admin.membersDeleteBtn")]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 954,
																columnNumber: 55
															}, this)
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 925,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 910,
													columnNumber: 25
												}, this),
												isConfirmingDelete && /* @__PURE__ */ (void 0)("div", {
													className: "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs",
													children: [/* @__PURE__ */ (void 0)("p", {
														className: "font-medium text-destructive",
														children: t("admin.membersDeletePrompt")
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 965,
														columnNumber: 29
													}, this), /* @__PURE__ */ (void 0)("div", {
														className: "flex items-center gap-2",
														children: [/* @__PURE__ */ (void 0)(Button, {
															type: "button",
															size: "sm",
															variant: "outline",
															disabled: deletingMemberId === member.id,
															onClick: () => setConfirmDeleteMemberId(null),
															children: t("admin.membersCancelEdit")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 969,
															columnNumber: 31
														}, this), /* @__PURE__ */ (void 0)(Button, {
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
															children: [/* @__PURE__ */ (void 0)(Trash2, { className: "h-3.5 w-3.5" }, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 991,
																columnNumber: 33
															}, this), deletingMemberId === member.id ? t("admin.membersDeleting") : t("admin.membersDeleteConfirmBtn")]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 972,
															columnNumber: 31
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 968,
														columnNumber: 29
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 964,
													columnNumber: 48
												}, this),
												isEditing && /* @__PURE__ */ (void 0)("form", {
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
														/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)(Label, {
															htmlFor: `edit-name-${member.id}`,
															children: t("admin.membersFullName")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1037,
															columnNumber: 31
														}, this), /* @__PURE__ */ (void 0)(Input, {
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
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1040,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1036,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)(Label, {
															htmlFor: `edit-phone-${member.id}`,
															children: t("admin.membersPhone")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1046,
															columnNumber: 31
														}, this), /* @__PURE__ */ (void 0)(Input, {
															id: `edit-phone-${member.id}`,
															value: editMemberForm.phone,
															onChange: (e) => setEditMemberForm({
																...editMemberForm,
																phone: e.target.value
															}),
															placeholder: "+2519...",
															className: "h-8 text-xs"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1049,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1045,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)(Label, {
															htmlFor: `edit-univ-${member.id}`,
															children: t("admin.membersUniversity")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1055,
															columnNumber: 31
														}, this), /* @__PURE__ */ (void 0)(Input, {
															id: `edit-univ-${member.id}`,
															value: editMemberForm.university,
															onChange: (e) => setEditMemberForm({
																...editMemberForm,
																university: e.target.value
															}),
															className: "h-8 text-xs"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1058,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1054,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)(Label, {
															htmlFor: `edit-dept-${member.id}`,
															children: t("admin.membersDepartment")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1064,
															columnNumber: 31
														}, this), /* @__PURE__ */ (void 0)(Input, {
															id: `edit-dept-${member.id}`,
															value: editMemberForm.department,
															onChange: (e) => setEditMemberForm({
																...editMemberForm,
																department: e.target.value
															}),
															className: "h-8 text-xs"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1067,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1063,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)(Label, {
															htmlFor: `edit-year-${member.id}`,
															children: t("admin.membersYear")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1073,
															columnNumber: 31
														}, this), /* @__PURE__ */ (void 0)("select", {
															id: `edit-year-${member.id}`,
															value: editMemberForm.academicYear,
															onChange: (e) => setEditMemberForm({
																...editMemberForm,
																academicYear: e.target.value
															}),
															className: "h-8 w-full rounded-md border bg-background px-2 text-xs",
															children: [/* @__PURE__ */ (void 0)("option", {
																value: "",
																children: t("settings.selectYear")
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1080,
																columnNumber: 33
															}, this), ACADEMIC_YEARS.map((y) => /* @__PURE__ */ (void 0)("option", {
																value: y,
																children: translateAcademicYear(y, lang)
															}, y, false, {
																fileName: _jsxFileName,
																lineNumber: 1083,
																columnNumber: 58
															}, this))]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1076,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1072,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)(Label, {
															htmlFor: `edit-pw-${member.id}`,
															children: t("admin.membersNewPasswordOpt")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1089,
															columnNumber: 31
														}, this), /* @__PURE__ */ (void 0)(Input, {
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
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1092,
															columnNumber: 31
														}, this)] }, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1088,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("div", {
															className: "flex flex-wrap items-center justify-between gap-2 sm:col-span-2",
															children: [/* @__PURE__ */ (void 0)(Button, {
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
																children: [/* @__PURE__ */ (void 0)(KeyRound, { className: "h-3.5 w-3.5" }, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1124,
																	columnNumber: 33
																}, this), resettingUserId === member.id ? t("admin.pwResetSending") : member.telegramLinked && member.telegramActive ? t("admin.pwResetSendBtn") : t("admin.pwResetSetBtn")]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1098,
																columnNumber: 31
															}, this), /* @__PURE__ */ (void 0)("div", {
																className: "flex gap-2",
																children: [/* @__PURE__ */ (void 0)(Button, {
																	type: "button",
																	size: "sm",
																	variant: "outline",
																	onClick: () => setEditingMemberId(null),
																	children: t("admin.membersCancelEdit")
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1128,
																	columnNumber: 33
																}, this), /* @__PURE__ */ (void 0)(Button, {
																	type: "submit",
																	size: "sm",
																	variant: "brand",
																	disabled: savingMemberEdit,
																	children: savingMemberEdit ? t("admin.membersSavingEdit") : t("admin.membersSaveEdit")
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1131,
																	columnNumber: 33
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1127,
																columnNumber: 31
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1097,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 997,
													columnNumber: 39
												}, this),
												resetResultByUserId[member.id] && /* @__PURE__ */ (void 0)("div", {
													className: "mt-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs",
													children: [
														/* @__PURE__ */ (void 0)("div", {
															className: "flex flex-wrap items-center justify-between gap-2",
															children: [/* @__PURE__ */ (void 0)("span", {
																className: "font-bold text-emerald-800 dark:text-emerald-300",
																children: t("admin.pwResetCreatedBoxTitle")
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 1140,
																columnNumber: 31
															}, this), /* @__PURE__ */ (void 0)("div", {
																className: "flex items-center gap-2",
																children: [/* @__PURE__ */ (void 0)("button", {
																	type: "button",
																	onClick: async () => {
																		await navigator.clipboard.writeText(resetResultByUserId[member.id]?.temporaryPassword ?? "");
																		toast.success(t("admin.pwResetCopiedPw"));
																	},
																	className: "inline-flex items-center gap-1 rounded border border-emerald-600/30 bg-background px-2 py-0.5 font-semibold hover:bg-secondary",
																	children: [/* @__PURE__ */ (void 0)(Copy, { className: "h-3 w-3" }, void 0, false, {
																		fileName: _jsxFileName,
																		lineNumber: 1148,
																		columnNumber: 35
																	}, this), t("admin.pwResetCopyPw")]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 1144,
																	columnNumber: 33
																}, this), /* @__PURE__ */ (void 0)("button", {
																	type: "button",
																	onClick: () => setResetResultByUserId((prev) => ({
																		...prev,
																		[member.id]: null
																	})),
																	className: "text-muted-foreground hover:text-foreground",
																	children: t("admin.pwResetDismiss")
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 1151,
																	columnNumber: 33
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 1143,
																columnNumber: 31
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 1139,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("p", {
															className: "mt-1.5 select-all font-mono text-sm font-bold text-foreground",
															children: resetResultByUserId[member.id]?.temporaryPassword
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1159,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("p", {
															className: "mt-1 text-muted-foreground",
															children: resetResultByUserId[member.id]?.deliveredViaTelegram ? t("admin.pwResetViaBotNote") : t("admin.pwResetDirectNote")
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1162,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1138,
													columnNumber: 60
												}, this)
											]
										}, member.id, true, {
											fileName: _jsxFileName,
											lineNumber: 909,
											columnNumber: 22
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 896,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 845,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 763,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 566,
				columnNumber: 32
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "rounded-2xl border bg-card p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-wrap items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									className: "text-lg font-bold",
									children: "Bot Connection & Webhook Setup"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1175,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1 text-sm text-muted-foreground",
									children: [
										"Connect Telegram directly to this website so the bot replies to",
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
											className: "rounded bg-muted px-1 py-0.5 text-xs",
											children: "/start"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1181,
											columnNumber: 19
										}, this),
										",",
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
											className: "rounded bg-muted px-1 py-0.5 text-xs",
											children: "/link"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1185,
											columnNumber: 19
										}, this),
										", and ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold",
											children: "I Paid"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1188,
											columnNumber: 25
										}, this),
										" button clicks."
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1178,
									columnNumber: 17
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1174,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-wrap gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link2, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1207,
											columnNumber: 19
										}, this), runningAction === "webhook" ? "Connecting…" : "Connect Webhook Now"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1193,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageSquare, { className: "h-4 w-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1221,
											columnNumber: 19
										}, this), runningAction === "test" ? "Sending…" : "Send Test Admin Message"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1210,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1192,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1173,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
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
								].map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: cn("flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold", item.ok ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border-destructive/30 bg-destructive/10 text-destructive"),
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: item.label }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1241,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: item.ok ? "Configured" : "Missing" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1242,
										columnNumber: 19
									}, this)]
								}, item.label, true, {
									fileName: _jsxFileName,
									lineNumber: 1240,
									columnNumber: 26
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1227,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-4 space-y-1.5 rounded-xl border bg-background p-4 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold text-muted-foreground",
											children: "Registered Telegram Webhook:"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1248,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-mono text-foreground",
											children: d.webhookInfo?.url ? d.webhookInfo.url : "Not registered yet (click Connect Webhook Now)"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1251,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1247,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold text-muted-foreground",
											children: "Expected Site Webhook:"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1256,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-mono text-foreground",
											children: d.expectedWebhookUrl ?? "Set APP_BASE_URL to your https:// site URL"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1259,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1255,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold text-muted-foreground",
											children: "Pending Webhook Updates:"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1264,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold text-foreground",
											children: d.webhookInfo?.pendingUpdateCount ?? 0
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1267,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1263,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1246,
								columnNumber: 13
							}, this),
							d.webhookInfo?.lastErrorMessage && /* @__PURE__ */ (void 0)("div", {
								className: "mt-3 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive",
								children: [/* @__PURE__ */ (void 0)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1274,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
									className: "font-bold",
									children: "Last Telegram Delivery Error"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1276,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("p", {
									className: "mt-0.5",
									children: d.webhookInfo.lastErrorMessage
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1277,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1275,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1273,
								columnNumber: 49
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1172,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-lg font-bold",
							children: "Telegram Automation & Outbox"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1284,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								"Bot: ",
								d.botUsername ? `@${d.botUsername}` : "Not verified",
								" · Manually trigger update delivery or due fee reminders."
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1287,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1283,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Send, { className: "h-4 w-4" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1307,
									columnNumber: 17
								}, this), runningAction === "outbox" ? "Processing…" : "Process Update Outbox"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1293,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BellRing, { className: "h-4 w-4" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1328,
									columnNumber: 17
								}, this), runningAction === "reminders" ? "Sending…" : "Send Due Fee Reminders"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1310,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1292,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1282,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid gap-6 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "text-base font-bold",
								children: [
									"Registered Telegram Subscribers (",
									d.subscribers.length,
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1336,
								columnNumber: 15
							}, this), d.subscribers.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-sm text-muted-foreground",
								children: "No Telegram users have started the bot yet."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1339,
								columnNumber: 45
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 divide-y rounded-xl border bg-background",
								children: d.subscribers.map((sub) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex items-center justify-between gap-3 px-4 py-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "font-semibold",
										children: sub.displayName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1344,
										columnNumber: 25
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-xs text-muted-foreground",
										children: [sub.telegram_username ? `@${sub.telegram_username}` : `TG ID ${sub.telegram_user_id}`, sub.profileName ? ` · Linked to ${sub.profileName}` : " · Not linked to web profile"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1345,
										columnNumber: 25
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1343,
										columnNumber: 23
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StatusBadge, { status: sub.bot_blocked ? "BLOCKED" : sub.is_active ? "SENT" : "UNPAID" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1350,
										columnNumber: 23
									}, this)]
								}, sub.id, true, {
									fileName: _jsxFileName,
									lineNumber: 1342,
									columnNumber: 45
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1341,
								columnNumber: 24
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1335,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "rounded-2xl border bg-card p-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "text-base font-bold",
								children: "Website Update Outbox History"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1356,
								columnNumber: 15
							}, this), d.outbox.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-sm text-muted-foreground",
								children: "New published JAG posts will appear here automatically."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1359,
								columnNumber: 40
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 divide-y rounded-xl border bg-background",
								children: d.outbox.map((job) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "px-4 py-3 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "font-semibold",
												children: job.postTitle
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1364,
												columnNumber: 25
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StatusBadge, { status: job.status }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1365,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1363,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												"Attempts: ",
												job.attempt_count,
												"/",
												job.max_attempts,
												" · Created ",
												job.created_at.slice(0, 16).replace("T", " ")
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1367,
											columnNumber: 23
										}, this),
										job.last_error && /* @__PURE__ */ (void 0)("p", {
											className: "mt-1 text-xs text-destructive",
											children: job.last_error
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1371,
											columnNumber: 42
										}, this)
									]
								}, job.id, true, {
									fileName: _jsxFileName,
									lineNumber: 1362,
									columnNumber: 40
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1361,
								columnNumber: 24
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1355,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1334,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "rounded-2xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "text-base font-bold",
								children: "Recent Fee Reminder Deliveries"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1381,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Failed/Blocked deliveries: ",
									failedRemindersCount,
									" reminders ·",
									" ",
									failedPostDeliveriesCount,
									" post updates"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1384,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1380,
							columnNumber: 13
						}, this), d.reminderDeliveries.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: "No fee reminders sent yet."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1389,
							columnNumber: 50
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-3 divide-y rounded-xl border bg-background",
							children: d.reminderDeliveries.slice(0, 25).map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "font-semibold",
										children: item.subscriberName
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1394,
										columnNumber: 23
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "ml-2 text-xs text-muted-foreground",
										children: [
											item.semesterName,
											" ·",
											" ",
											item.sent_at.slice(0, 16).replace("T", " ")
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1397,
										columnNumber: 23
									}, this),
									item.error_message && /* @__PURE__ */ (void 0)("p", {
										className: "text-xs text-destructive",
										children: item.error_message
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1401,
										columnNumber: 46
									}, this)
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1393,
									columnNumber: 21
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StatusBadge, { status: item.status }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1405,
									columnNumber: 21
								}, this)]
							}, item.id, true, {
								fileName: _jsxFileName,
								lineNumber: 1392,
								columnNumber: 64
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1391,
							columnNumber: 22
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1379,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1171,
				columnNumber: 18
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 499,
		columnNumber: 10
	}, this);
}
//#endregion
export { AdminDashboardPage as component };
