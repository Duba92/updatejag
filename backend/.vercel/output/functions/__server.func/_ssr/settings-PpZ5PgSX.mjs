import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, n as translateAcademicYear } from "./i18n-Qhqxv8gE.mjs";
import { A as KeyRound, S as MessageCircle, V as ExternalLink, o as Unlink, tt as Camera } from "../_libs/lucide-react.mjs";
import { a as validateFile, n as IMAGE_TYPES, t as ACADEMIC_YEARS } from "./constants-BTsVmUlN.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { t as Input } from "./input-CHNUU2oE.mjs";
import { t as Label } from "./label-BucpE7AM.mjs";
import { m as unlinkTelegramAccount, n as createTelegramLinkCode, o as getMyTelegramStatus } from "./admin.functions-CKA-BjIc.mjs";
import { t as Textarea } from "./textarea-GZsgp8zB.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as uploadFile, h as saveMyProfile } from "./media-CTxs-I1X.mjs";
import { c as useMyProfile, n as changeMyPassword, s as useAuth } from "./auth-B2x2Gjzf.mjs";
import { t as UserAvatar } from "./UserAvatar-DCJo6NIG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-PpZ5PgSX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/frontend/src/routes/_authenticated/settings.tsx?tsr-split=component";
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
	const [f, setF] = (0, import_react.useState)({
		full_name: "",
		university: "",
		department: "",
		academic_year: "",
		bio: "",
		interests: ""
	});
	const [avatarRef, setAvatarRef] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [tgBusy, setTgBusy] = (0, import_react.useState)(false);
	const [pwForm, setPwForm] = (0, import_react.useState)({
		currentPassword: "",
		newPassword: "",
		confirmPassword: ""
	});
	const [pwBusy, setPwBusy] = (0, import_react.useState)(false);
	const [linkPayload, setLinkPayload] = (0, import_react.useState)(null);
	const tgQuery = useQuery({
		queryKey: ["my-telegram", user?.id],
		enabled: !!user,
		queryFn: loadTelegram
	});
	(0, import_react.useEffect)(() => {
		if (!me) return;
		const normalizedYear = me.academic_year === "Graduate" ? "Graduated" : me.academic_year ?? "";
		setF({
			full_name: me.full_name,
			university: me.university ?? "Haramaya University",
			department: me.department ?? "",
			academic_year: normalizedYear,
			bio: me.bio ?? "",
			interests: me.interests.join(", ")
		});
		setAvatarRef(me.avatar_url);
		setPreview(me.avatar);
	}, [me]);
	const pick = async (file) => {
		if (!file || !user) return;
		const err = validateFile(file, IMAGE_TYPES, 5);
		if (err) return void toast.error(err);
		setPreview(URL.createObjectURL(file));
		try {
			const r = await uploadFile("avatars", file, file.name);
			setAvatarRef(r.ref);
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Photo upload failed. Try again.");
		}
	};
	const save = async (e) => {
		e.preventDefault();
		if (f.full_name.trim().length < 2) return void toast.error("Please enter your full name.");
		setBusy(true);
		try {
			await saveProfile({ data: {
				fullName: f.full_name.trim().slice(0, 80),
				university: f.university.trim(),
				department: f.department.trim(),
				academicYear: f.academic_year,
				bio: f.bio.trim().slice(0, 500),
				avatarRef,
				interests: f.interests.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 12)
			} });
			toast.success(t("settings.saved"));
			qc.invalidateQueries({ queryKey: ["my-profile"] });
			navigate({
				to: "/profile/$id",
				params: { id: user.id }
			});
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Profile could not be saved.");
		} finally {
			setBusy(false);
		}
	};
	const handlePasswordChange = async (e) => {
		e.preventDefault();
		if (pwForm.newPassword.length < 8) {
			toast.error(t("pw.tooShort"));
			return;
		}
		if (pwForm.newPassword !== pwForm.confirmPassword) {
			toast.error(t("pw.mismatch"));
			return;
		}
		setPwBusy(true);
		try {
			await updatePassword({ data: {
				currentPassword: pwForm.currentPassword,
				newPassword: pwForm.newPassword
			} });
			setPwForm({
				currentPassword: "",
				newPassword: "",
				confirmPassword: ""
			});
			toast.success(t("pw.updated"));
			await refresh();
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Password could not be updated.");
		} finally {
			setPwBusy(false);
		}
	};
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mx-auto mt-10 h-96 max-w-xl animate-pulse rounded-3xl bg-muted" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 153,
		columnNumber: 25
	}, this);
	const set = (k) => (e) => setF({
		...f,
		[k]: e.target.value
	});
	const tg = tgQuery.data;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "text-3xl font-extrabold",
				children: me?.onboarded ? t("settings.editTitle") : t("settings.welcomeTitle")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 160,
				columnNumber: 7
			}, this),
			!me?.onboarded && /* @__PURE__ */ (void 0)("p", {
				className: "mt-1 text-muted-foreground",
				children: t("settings.welcomeDesc")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 163,
				columnNumber: 26
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
				onSubmit: save,
				className: "mt-8 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
						className: "flex cursor-pointer items-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserAvatar, {
									name: f.full_name || "Me",
									src: preview,
									className: "h-20 w-20 text-lg"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 169,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-brand text-brand-foreground",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Camera, { className: "h-4 w-4" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 171,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 170,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 168,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-sm font-semibold text-brand",
								children: t("settings.changePhoto")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 174,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
								type: "file",
								accept: "image/jpeg,image/png,image/webp",
								className: "sr-only",
								onChange: (e) => pick(e.target.files?.[0])
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 177,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 167,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
						htmlFor: "n",
						children: t("settings.fullName")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 180,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
						id: "n",
						required: true,
						value: f.full_name,
						onChange: set("full_name"),
						maxLength: 80
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 181,
						columnNumber: 11
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 179,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
						htmlFor: "u",
						children: t("settings.university")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 184,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
						id: "u",
						value: f.university,
						onChange: set("university"),
						placeholder: "e.g. Haramaya University"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 185,
						columnNumber: 11
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 183,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "d",
							children: t("settings.department")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 189,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
							id: "d",
							value: f.department,
							onChange: set("department")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 190,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 188,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "y",
							children: t("settings.academicYear")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 193,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
							id: "y",
							value: f.academic_year,
							onChange: set("academic_year"),
							className: "h-9 w-full rounded-md border bg-background px-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
								value: "",
								children: t("settings.selectYear")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 195,
								columnNumber: 15
							}, this), ACADEMIC_YEARS.map((y) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
								value: y,
								children: translateAcademicYear(y, lang)
							}, y, false, {
								fileName: _jsxFileName,
								lineNumber: 196,
								columnNumber: 40
							}, this))]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 194,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 192,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 187,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
						htmlFor: "b",
						children: t("settings.bio")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 203,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
						id: "b",
						value: f.bio,
						onChange: set("bio"),
						maxLength: 500,
						rows: 3
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 204,
						columnNumber: 11
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 202,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
						htmlFor: "i",
						children: t("settings.interests")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 207,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
						id: "i",
						value: f.interests,
						onChange: set("interests"),
						placeholder: "Coding, debate, photography"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 208,
						columnNumber: 11
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 206,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						type: "submit",
						variant: "brand",
						className: "w-full",
						disabled: busy,
						children: busy ? t("settings.saving") : t("settings.saveProfile")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 210,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 166,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mt-10 rounded-2xl border bg-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "h-5 w-5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 218,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 217,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-lg font-bold",
							children: t("settings.tgTitle")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 221,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-0.5 text-sm text-muted-foreground",
							children: t("settings.tgDesc")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 222,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 220,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 216,
						columnNumber: 9
					}, this),
					tg?.activeSemester && /* @__PURE__ */ (void 0)("div", {
						className: "mt-4 rounded-xl border bg-background p-4 text-sm",
						children: [
							/* @__PURE__ */ (void 0)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (void 0)("span", {
									className: "font-bold",
									children: tg.activeSemester.name
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 230,
									columnNumber: 15
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "rounded-md border px-2 py-0.5 text-xs font-bold",
									children: tg.paymentStatus
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 231,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 229,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									t("settings.tgContribution"),
									":",
									" ",
									tg.activeSemester.contributionAmountEtb,
									" ETB ·",
									" ",
									tg.activeSemester.startDate,
									" – ",
									tg.activeSemester.endDate
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 235,
								columnNumber: 13
							}, this),
							tg.verificationNote && /* @__PURE__ */ (void 0)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									t("settings.tgAdminNote"),
									": ",
									tg.verificationNote
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 240,
								columnNumber: 37
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 228,
						columnNumber: 32
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-4",
						children: tg?.linked && tg.subscriber ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "font-semibold",
								children: [
									t("settings.tgLinked"),
									":",
									" ",
									tg.subscriber.telegramUsername ? `@${tg.subscriber.telegramUsername}` : tg.subscriber.firstName || "Telegram account"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 248,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs text-muted-foreground",
								children: tg.subscriber.botBlocked ? t("settings.tgBlocked") : tg.subscriber.isActive ? t("settings.tgActive") : t("settings.tgPaused")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 252,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 247,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								disabled: tgBusy,
								onClick: async () => {
									setTgBusy(true);
									try {
										await unlinkTelegram();
										setLinkPayload(null);
										toast.success(t("settings.tgUnlinked"));
										await qc.invalidateQueries({ queryKey: ["my-telegram"] });
									} catch (error) {
										toast.error(error instanceof Error ? error.message : "Failed to unlink Telegram.");
									} finally {
										setTgBusy(false);
									}
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Unlink, { className: "h-4 w-4" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 271,
										columnNumber: 17
									}, this),
									" ",
									t("settings.tgUnlink")
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 256,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 246,
							columnNumber: 42
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "button",
								variant: "outline",
								disabled: tgBusy,
								onClick: async () => {
									setTgBusy(true);
									try {
										const res = await generateLinkCode();
										setLinkPayload({
											token: res.token,
											deepLinkUrl: res.deepLinkUrl
										});
										toast.success(t("settings.tgGeneratedToast"));
									} catch (error) {
										toast.error(error instanceof Error ? error.message : "Could not generate link code.");
									} finally {
										setTgBusy(false);
									}
								},
								children: tgBusy ? t("settings.tgGenerating") : t("settings.tgGenerate")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 274,
								columnNumber: 15
							}, this), linkPayload && /* @__PURE__ */ (void 0)("div", {
								className: "rounded-xl border bg-background p-4 text-sm",
								children: [
									/* @__PURE__ */ (void 0)("p", {
										className: "font-semibold",
										children: t("settings.tgStepTitle")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 293,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: t("settings.tgStepDesc")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 294,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("code", {
										className: "mt-2 block select-all rounded-lg bg-muted px-3 py-2 text-xs font-bold",
										children: ["/link ", linkPayload.token]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 297,
										columnNumber: 19
									}, this),
									linkPayload.deepLinkUrl && /* @__PURE__ */ (void 0)("a", {
										href: linkPayload.deepLinkUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline",
										children: [
											t("settings.tgOpenDirect"),
											" ",
											/* @__PURE__ */ (void 0)(ExternalLink, { className: "h-3.5 w-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 302,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 300,
										columnNumber: 47
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 292,
								columnNumber: 31
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 273,
							columnNumber: 22
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 245,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 215,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mt-8 rounded-2xl border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KeyRound, { className: "h-5 w-5" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 312,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 311,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "text-lg font-bold",
						children: t("pw.sectionTitle")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 315,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-0.5 text-sm text-muted-foreground",
						children: t("pw.sectionDesc")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 316,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 314,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 310,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: handlePasswordChange,
					className: "mt-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
							htmlFor: "cur-pw",
							children: t("pw.current")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 324,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
							id: "cur-pw",
							type: "password",
							required: true,
							autoComplete: "current-password",
							value: pwForm.currentPassword,
							onChange: (e) => setPwForm({
								...pwForm,
								currentPassword: e.target.value
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 325,
							columnNumber: 13
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 323,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
								htmlFor: "new-pw",
								children: t("pw.new")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 332,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
								id: "new-pw",
								type: "password",
								required: true,
								minLength: 8,
								maxLength: 128,
								autoComplete: "new-password",
								value: pwForm.newPassword,
								onChange: (e) => setPwForm({
									...pwForm,
									newPassword: e.target.value
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 333,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 331,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
								htmlFor: "confirm-pw",
								children: t("pw.confirm")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 339,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
								id: "confirm-pw",
								type: "password",
								required: true,
								minLength: 8,
								maxLength: 128,
								autoComplete: "new-password",
								value: pwForm.confirmPassword,
								onChange: (e) => setPwForm({
									...pwForm,
									confirmPassword: e.target.value
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 340,
								columnNumber: 15
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 338,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 330,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "submit",
							variant: "outline",
							className: "w-full",
							disabled: pwBusy,
							children: pwBusy ? t("pw.saving") : t("pw.submit")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 346,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 322,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 309,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 159,
		columnNumber: 10
	}, this);
}
//#endregion
export { Settings as component };
