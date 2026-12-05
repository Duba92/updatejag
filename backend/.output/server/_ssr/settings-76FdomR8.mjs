import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as translateAcademicYear, o as useLang, t as Button } from "./i18n-CISbAbA0.mjs";
import { p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as KeyRound, H as ExternalLink, S as MessageCircle, o as Unlink, rt as Camera } from "../_libs/lucide-react.mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { a as validateFile, n as IMAGE_TYPES, t as ACADEMIC_YEARS } from "./constants-BTsVmUlN.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as Input } from "./input-DwZ1GQLb.mjs";
import { t as Label } from "./label-Bc8uF687.mjs";
import { g as saveMyProfile, x as uploadFile } from "./media-yKS8aMPn.mjs";
import { b as unlinkTelegramAccount, l as getMyTelegramStatus, r as createTelegramLinkCode } from "./admin.functions-B98JBmbg.mjs";
import { t as Textarea } from "./textarea-BXnOMnA9.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as useMyProfile, n as changeMyPassword, s as useAuth } from "./auth-CDt9Ijb3.mjs";
import { t as UserAvatar } from "./UserAvatar-BOmJA7MI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-76FdomR8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
		if (pwForm.newPassword.length < 4) {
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
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mt-10 h-96 max-w-xl animate-pulse rounded-3xl bg-muted" });
	const set = (k) => (e) => setF({
		...f,
		[k]: e.target.value
	});
	const tg = tgQuery.data;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold",
				children: me?.onboarded ? t("settings.editTitle") : t("settings.welcomeTitle")
			}),
			!me?.onboarded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: t("settings.welcomeDesc")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "mt-8 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex cursor-pointer items-center gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
									name: f.full_name || "Me",
									src: preview,
									className: "h-20 w-20 text-lg"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-brand text-brand-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-semibold text-brand",
								children: t("settings.changePhoto")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/jpeg,image/png,image/webp",
								className: "sr-only",
								onChange: (e) => pick(e.target.files?.[0])
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "n",
						children: t("settings.fullName")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "n",
						required: true,
						value: f.full_name,
						onChange: set("full_name"),
						maxLength: 80
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "u",
						children: t("settings.university")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "u",
						value: f.university,
						onChange: set("university"),
						placeholder: "e.g. Haramaya University"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "d",
							children: t("settings.department")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "d",
							value: f.department,
							onChange: set("department")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "y",
							children: t("settings.academicYear")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							id: "y",
							value: f.academic_year,
							onChange: set("academic_year"),
							className: "h-9 w-full rounded-md border bg-background px-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: t("settings.selectYear")
							}), ACADEMIC_YEARS.map((y) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: y,
								children: translateAcademicYear(y, lang)
							}, y))]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "b",
						children: t("settings.bio")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "b",
						value: f.bio,
						onChange: set("bio"),
						maxLength: 500,
						rows: 3
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "i",
						children: t("settings.interests")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "i",
						value: f.interests,
						onChange: set("interests"),
						placeholder: "Coding, debate, photography"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "brand",
						className: "w-full",
						disabled: busy,
						children: busy ? t("settings.saving") : t("settings.saveProfile")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-10 rounded-2xl border bg-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold",
							children: t("settings.tgTitle")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-sm text-muted-foreground",
							children: t("settings.tgDesc")
						})] })]
					}),
					tg?.activeSemester && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 rounded-xl border bg-background p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold",
									children: tg.activeSemester.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md border px-2 py-0.5 text-xs font-bold",
									children: tg.paymentStatus
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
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
							}),
							tg.verificationNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									t("settings.tgAdminNote"),
									": ",
									tg.verificationNote
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: tg?.linked && tg.subscriber ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-semibold",
								children: [
									t("settings.tgLinked"),
									":",
									" ",
									tg.subscriber.telegramUsername ? `@${tg.subscriber.telegramUsername}` : tg.subscriber.firstName || "Telegram account"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: tg.subscriber.botBlocked ? t("settings.tgBlocked") : tg.subscriber.isActive ? t("settings.tgActive") : t("settings.tgPaused")
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Unlink, { className: "h-4 w-4" }),
									" ",
									t("settings.tgUnlink")
								]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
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
							}), linkPayload && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border bg-background p-4 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold",
										children: t("settings.tgStepTitle")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: t("settings.tgStepDesc")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", {
										className: "mt-2 block select-all rounded-lg bg-muted px-3 py-2 text-xs font-bold",
										children: ["/link ", linkPayload.token]
									}),
									linkPayload.deepLinkUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: linkPayload.deepLinkUrl,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline",
										children: [
											t("settings.tgOpenDirect"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })
										]
									})
								]
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 rounded-2xl border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold",
						children: t("pw.sectionTitle")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-sm text-muted-foreground",
						children: t("pw.sectionDesc")
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handlePasswordChange,
					className: "mt-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "cur-pw",
							children: t("pw.current")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "cur-pw",
							type: "password",
							required: true,
							autoComplete: "current-password",
							value: pwForm.currentPassword,
							onChange: (e) => setPwForm({
								...pwForm,
								currentPassword: e.target.value
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "new-pw",
								children: t("pw.new")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "new-pw",
								type: "password",
								required: true,
								minLength: 4,
								maxLength: 128,
								autoComplete: "new-password",
								value: pwForm.newPassword,
								onChange: (e) => setPwForm({
									...pwForm,
									newPassword: e.target.value
								})
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "confirm-pw",
								children: t("pw.confirm")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "confirm-pw",
								type: "password",
								required: true,
								minLength: 4,
								maxLength: 128,
								autoComplete: "new-password",
								value: pwForm.confirmPassword,
								onChange: (e) => setPwForm({
									...pwForm,
									confirmPassword: e.target.value
								})
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							variant: "outline",
							className: "w-full",
							disabled: pwBusy,
							children: pwBusy ? t("pw.saving") : t("pw.submit")
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { Settings as component };
