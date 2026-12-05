import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { o as useLang, t as Button } from "./i18n-CISbAbA0.mjs";
import { U as Download, c as Trash2, d as ShieldCheck, gt as ArrowDownToLine, r as Wallet } from "../_libs/lucide-react.mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as Input } from "./input-DwZ1GQLb.mjs";
import { t as Label } from "./label-Bc8uF687.mjs";
import { c as getMyAdminAccess, d as recordWithdrawal, o as deleteWithdrawal, s as getAdminDashboard } from "./admin.functions-B98JBmbg.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/withdraw-CJHQC6Hx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WithdrawPage() {
	const qc = useQueryClient();
	const { t } = useLang();
	const loadAccess = useServerFn(getMyAdminAccess);
	const loadDashboard = useServerFn(getAdminDashboard);
	const submitWithdrawal = useServerFn(recordWithdrawal);
	const removeWithdrawal = useServerFn(deleteWithdrawal);
	const [withdrawAmount, setWithdrawAmount] = (0, import_react.useState)("");
	const [withdrawReason, setWithdrawReason] = (0, import_react.useState)("");
	const [savingWithdraw, setSavingWithdraw] = (0, import_react.useState)(false);
	const [deletingWithdrawalId, setDeletingWithdrawalId] = (0, import_react.useState)(null);
	const [withdrawFilterMode, setWithdrawFilterMode] = (0, import_react.useState)("ALL");
	const [withdrawDate, setWithdrawDate] = (0, import_react.useState)("");
	const [withdrawStartDate, setWithdrawStartDate] = (0, import_react.useState)("");
	const [withdrawEndDate, setWithdrawEndDate] = (0, import_react.useState)("");
	const [exportingWithdrawalsPdf, setExportingWithdrawalsPdf] = (0, import_react.useState)(false);
	const accessQuery = useQuery({
		queryKey: ["admin-access"],
		queryFn: loadAccess
	});
	const dashboardQuery = useQuery({
		queryKey: ["admin-dashboard"],
		queryFn: loadDashboard,
		enabled: accessQuery.data?.isAdmin === true
	});
	if (accessQuery.isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-72 animate-pulse rounded-3xl bg-muted" })]
	});
	if (!accessQuery.data?.isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "rounded-3xl border bg-card p-8 shadow-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-11 w-11 place-items-center rounded-2xl bg-brand/10 text-brand",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-extrabold",
					children: "Administrator Access Required"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "This section is restricted to JAG association administrators."
				})] })]
			})
		})]
	});
	if (dashboardQuery.isLoading || !dashboardQuery.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-4 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/admin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 h-72 animate-pulse rounded-3xl bg-muted" })]
	});
	const d = dashboardQuery.data;
	const toAddisDate = (iso) => {
		const dt = new Date(iso);
		if (Number.isNaN(dt.getTime())) return iso.slice(0, 10);
		return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Addis_Ababa" }).format(dt);
	};
	const filteredWithdrawals = d.withdrawals.filter((w) => {
		const wDate = toAddisDate(w.createdAt);
		if (withdrawFilterMode === "DATE") return withdrawDate ? wDate === withdrawDate : true;
		if (withdrawFilterMode === "RANGE") {
			if (withdrawStartDate && wDate < withdrawStartDate) return false;
			if (withdrawEndDate && wDate > withdrawEndDate) return false;
			return true;
		}
		return true;
	});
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
	const downloadWithdrawalsPdf = async () => {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/admin" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold uppercase tracking-wider text-brand",
					children: t("admin.eyebrow")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-3xl font-extrabold tracking-tight",
					children: t("admin.withdrawBtn")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-xs font-semibold text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "h-4 w-4 text-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("admin.kpiBalance") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-2xl font-extrabold",
						children: [d.balanceEtb.toLocaleString(), " ETB"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-2xl border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-bold",
					children: t("admin.withdrawTitle")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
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
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-2xl border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-base font-bold",
						children: [
							t("admin.withdrawHistory"),
							" (",
							filteredWithdrawals.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "Filter withdrawal history",
								value: withdrawFilterMode,
								onChange: (e) => setWithdrawFilterMode(e.target.value),
								className: "h-8 rounded-lg border bg-background px-2.5 text-xs font-medium",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "ALL",
										children: t("admin.withdrawFilterAll")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "DATE",
										children: t("admin.withdrawFilterDate")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "RANGE",
										children: t("admin.withdrawFilterRange")
									})
								]
							}),
							withdrawFilterMode === "DATE" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "date",
								"aria-label": "Specific withdrawal date",
								value: withdrawDate,
								onChange: (e) => setWithdrawDate(e.target.value),
								className: "h-8 w-auto text-xs"
							}),
							withdrawFilterMode === "RANGE" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "date",
										"aria-label": "Start date",
										value: withdrawStartDate,
										onChange: (e) => setWithdrawStartDate(e.target.value),
										className: "h-8 w-auto text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: "to"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "date",
										"aria-label": "End date",
										value: withdrawEndDate,
										onChange: (e) => setWithdrawEndDate(e.target.value),
										className: "h-8 w-auto text-xs"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								size: "sm",
								variant: "outline",
								className: "h-8 px-2.5 text-xs",
								disabled: exportingWithdrawalsPdf || filteredWithdrawals.length === 0,
								onClick: downloadWithdrawalsPdf,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), exportingWithdrawalsPdf ? "Exporting…" : t("admin.withdrawDownloadPdf")]
							})
						]
					})]
				}), filteredWithdrawals.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted-foreground",
					children: t("admin.withdrawEmpty")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-2",
					children: filteredWithdrawals.map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background px-3.5 py-2.5 text-xs",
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
									" · ",
									toAddisDate(w.createdAt)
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
	});
}
//#endregion
export { WithdrawPage as component };
