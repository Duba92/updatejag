import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as translateCategory, o as useLang, r as cn, t as Button } from "./i18n-CISbAbA0.mjs";
import { p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as ListOrdered, E as List, O as Link2, P as ImagePlus, R as Heading2, T as LoaderCircle, X as CircleCheck, Z as CircleAlert, ct as Bold, g as Quote, j as Italic, n as X, t as Youtube } from "../_libs/lucide-react.mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { a as validateFile, n as IMAGE_TYPES, r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as Input } from "./input-DwZ1GQLb.mjs";
import { t as Label } from "./label-Bc8uF687.mjs";
import { _ as savePostText, b as updatePostMedia, m as removePostMedia, n as addPostMedia, u as getOwnedPost, x as uploadFile } from "./media-yKS8aMPn.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { s as useAuth } from "./auth-CDt9Ijb3.mjs";
import { t as Route } from "./create-CVQGG1BT.mjs";
import { a as extractYouTubeId, o as hydratePost } from "./youtube-CIWwIE5_.mjs";
import { t as YouTubeEmbed } from "./YouTubeEmbed-D38yd9ZZ.mjs";
import { n as useEditor, t as EditorContent } from "../_libs/fast-equals+tiptap__react.mjs";
import { t as src_default } from "../_libs/tiptap__starter-kit.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/create-cm8PjI0t.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RichEditor({ value, onChange }) {
	const { t } = useLang();
	const editor = useEditor({
		immediatelyRender: false,
		extensions: [src_default.configure({
			heading: { levels: [2, 3] },
			link: { openOnClick: false }
		})],
		content: value,
		editorProps: { attributes: {
			class: "prose-jag px-4 py-3",
			"aria-label": t("create.storyLabel")
		} },
		onUpdate: ({ editor }) => onChange(editor.getHTML())
	});
	(0, import_react.useEffect)(() => {
		if (editor && value && editor.getHTML() !== value && !editor.isFocused) editor.commands.setContent(value);
	}, [value, editor]);
	if (!editor) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 animate-pulse rounded-2xl border bg-muted" });
	const B = ({ on, active, label, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		onClick: on,
		className: cn("grid h-8 w-8 place-items-center rounded-md", active ? "bg-primary text-primary-foreground" : "hover:bg-accent"),
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-background focus-within:ring-2 focus-within:ring-ring",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-1 border-b p-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B, {
					label: t("rich.heading"),
					active: editor.isActive("heading", { level: 2 }),
					on: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading2, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B, {
					label: t("rich.bold"),
					active: editor.isActive("bold"),
					on: () => editor.chain().focus().toggleBold().run(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bold, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B, {
					label: t("rich.italic"),
					active: editor.isActive("italic"),
					on: () => editor.chain().focus().toggleItalic().run(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Italic, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B, {
					label: t("rich.bullet"),
					active: editor.isActive("bulletList"),
					on: () => editor.chain().focus().toggleBulletList().run(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B, {
					label: t("rich.numbered"),
					active: editor.isActive("orderedList"),
					on: () => editor.chain().focus().toggleOrderedList().run(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListOrdered, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B, {
					label: t("rich.quote"),
					active: editor.isActive("blockquote"),
					on: () => editor.chain().focus().toggleBlockquote().run(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(B, {
					label: t("rich.link"),
					active: editor.isActive("link"),
					on: () => {
						const url = prompt("Link URL", editor.getAttributes("link")["href"] ?? "https://");
						if (url === null) return;
						if (!url) editor.chain().focus().unsetLink().run();
						else if (/^https?:\/\//.test(url)) editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorContent, { editor })]
	});
}
function Create() {
	const { edit } = Route.useSearch();
	const { user } = useAuth();
	const { t, lang } = useLang();
	const qc = useQueryClient();
	const navigate = useNavigate();
	const loadOwnedPost = useServerFn(getOwnedPost);
	const saveText = useServerFn(savePostText);
	const addMedia = useServerFn(addPostMedia);
	const updateMedia = useServerFn(updatePostMedia);
	const removeMedia = useServerFn(removePostMedia);
	const [title, setTitle] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)(POST_CATEGORIES[0]);
	const [wasPublished, setWasPublished] = (0, import_react.useState)(false);
	const [notifyOnUpdate, setNotifyOnUpdate] = (0, import_react.useState)(false);
	const [images, setImages] = (0, import_react.useState)([]);
	const [removed, setRemoved] = (0, import_react.useState)([]);
	const [yt, setYt] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!edit) return;
		loadOwnedPost({ data: { postId: edit } }).then(async (row) => {
			if (!row) return void toast.error("You can only edit your own posts.");
			const p = await hydratePost(row);
			setTitle(p.title);
			setBody(p.body);
			setCategory(p.category);
			setWasPublished(p.status === "published");
			setYt(p.youtube_url ?? "");
			setImages(p.images.map((m) => ({
				key: m.id,
				preview: m.url,
				caption: m.caption ?? "",
				existing: m,
				status: "done"
			})));
		}).catch((error) => toast.error(error instanceof Error ? error.message : "The post could not be loaded."));
	}, [edit, loadOwnedPost]);
	const ytId = yt.trim() ? extractYouTubeId(yt) : null;
	const ytInvalid = !!yt.trim() && !ytId;
	const addImages = (files) => {
		if (!files) return;
		const next = [];
		for (const f of Array.from(files)) {
			const err = validateFile(f, IMAGE_TYPES, 10);
			if (err) {
				toast.error(err);
				continue;
			}
			next.push({
				key: crypto.randomUUID(),
				preview: URL.createObjectURL(f),
				caption: "",
				file: f
			});
		}
		setImages((cur) => {
			const all = [...cur, ...next];
			if (all.length > 8) toast.error(`Up to 8 photos per post.`);
			return all.slice(0, 8);
		});
	};
	const removeImage = (img) => {
		if (img.existing) setRemoved((r) => [...r, img.existing]);
		setImages((cur) => cur.filter((i) => i.key !== img.key));
	};
	const save = async (status) => {
		if (!user) return;
		if (title.trim().length < 4) return void toast.error("Give your post a title (at least 4 characters).");
		if (status === "published" && body.replace(/<[^>]+>/g, "").trim().length < 10 && !images.length && !ytId) return void toast.error("Add some writing, a photo, or a video before publishing.");
		if (ytInvalid) return void toast.error(t("create.youtubeInvalid"));
		setBusy(status);
		try {
			const postId = await saveText({ data: {
				postId: edit,
				title: title.trim().slice(0, 200),
				body,
				category,
				status,
				tags: [],
				youtubeUrl: ytId ? yt.trim() : null,
				youtubeId: ytId,
				audioTitle: null,
				notifyOnUpdate: status === "published" && wasPublished ? notifyOnUpdate : false
			} });
			for (const m of removed) await removeMedia({ data: { mediaId: m.id } });
			setRemoved([]);
			const failures = [];
			for (const [i, img] of images.entries()) {
				if (img.existing) {
					await updateMedia({ data: {
						mediaId: img.existing.id,
						caption: img.caption || null,
						position: i
					} });
					continue;
				}
				setImages((cur) => cur.map((c) => c.key === img.key ? {
					...c,
					status: "uploading"
				} : c));
				try {
					const up = await uploadFile("post-images", img.file, img.file.name);
					await addMedia({ data: {
						postId,
						kind: "image",
						bucket: up.bucket,
						path: `${up.bucket}/${up.path}`,
						ref: up.ref,
						caption: img.caption || null,
						position: i
					} });
					setImages((cur) => cur.map((c) => c.key === img.key ? {
						...c,
						status: "done"
					} : c));
				} catch {
					failures.push(img.file.name);
					setImages((cur) => cur.map((c) => c.key === img.key ? {
						...c,
						status: "error"
					} : c));
				}
			}
			qc.invalidateQueries({ queryKey: ["posts"] });
			qc.invalidateQueries({ queryKey: ["post", postId] });
			qc.invalidateQueries({ queryKey: ["drafts"] });
			if (failures.length) toast.error(`Saved, but these files didn't upload: ${failures.join(", ")}. Open the post to edit and try again.`);
			else toast.success(status === "draft" ? t("create.savedDraft") : t("create.published"));
			navigate({
				to: "/posts/$id",
				params: { id: postId }
			});
		} catch (e) {
			toast.error(e.message || "Something went wrong saving your post.");
		} finally {
			setBusy(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold",
				children: edit ? t("create.editTitle") : t("create.newTitle")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: t("create.subtitle")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "t",
						children: t("create.titleLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "t",
						value: title,
						onChange: (e) => setTitle(e.target.value),
						maxLength: 200,
						placeholder: t("create.titlePlaceholder"),
						className: "mt-1 h-12 text-lg font-semibold"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "c",
						children: t("create.categoryLabel")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "c",
						value: category,
						onChange: (e) => setCategory(e.target.value),
						className: "mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm",
						children: POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c,
							children: translateCategory(c, lang)
						}, c))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("create.storyLabel") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichEditor, {
							value: body,
							onChange: setBody
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "rounded-2xl border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "px-2 text-sm font-semibold",
								children: t("create.photosLegend")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
								children: [images.map((img) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative overflow-hidden rounded-xl",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: img.preview,
												alt: "",
												className: "aspect-square w-full object-cover"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": t("create.removePhoto"),
												onClick: () => removeImage(img),
												className: "absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-background/90",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
											}),
											img.status === "uploading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute inset-0 grid place-items-center bg-background/60",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin" })
											}),
											img.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "absolute bottom-1 left-1 flex items-center gap-1 rounded bg-destructive px-1.5 text-xs text-destructive-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-3 w-3" }), "Failed"]
											}),
											img.status === "done" && !img.existing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "absolute bottom-1 left-1 h-5 w-5 text-brand" })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: img.caption,
										onChange: (e) => setImages((cur) => cur.map((c) => c.key === img.key ? {
											...c,
											caption: e.target.value
										} : c)),
										placeholder: t("create.captionPlaceholder"),
										className: "h-8 text-xs",
										maxLength: 200
									})]
								}, img.key)), images.length < 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "grid aspect-square cursor-pointer place-items-center rounded-xl border-2 border-dashed text-muted-foreground hover:border-brand hover:text-brand",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex flex-col items-center gap-1 text-xs font-semibold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-6 w-6" }), t("create.addPhotos")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										multiple: true,
										accept: "image/jpeg,image/png,image/webp",
										className: "sr-only",
										onChange: (e) => {
											addImages(e.target.files);
											e.target.value = "";
										}
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: t("create.photosHint")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "rounded-2xl border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "px-2 text-sm font-semibold",
								children: t("create.youtubeLegend")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Youtube, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: yt,
									onChange: (e) => setYt(e.target.value),
									placeholder: "https://youtube.com/watch?v=… or youtu.be/…",
									className: "pl-9",
									"aria-invalid": ytInvalid
								})]
							}),
							ytInvalid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-destructive",
								children: t("create.youtubeInvalid")
							}),
							ytId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YouTubeEmbed, { id: ytId })
							})
						]
					}),
					edit && wasPublished && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2.5 rounded-2xl border bg-card px-4 py-3 text-sm font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: notifyOnUpdate,
							onChange: (e) => setNotifyOnUpdate(e.target.checked),
							className: "h-4 w-4 accent-brand"
						}), t("create.notifyUpdate")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sticky bottom-20 flex gap-3 rounded-2xl border bg-background/95 p-3 shadow-card backdrop-blur md:bottom-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							className: "flex-1",
							disabled: !!busy,
							onClick: () => save("draft"),
							children: [busy === "draft" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, t("create.saveDraft")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "brand",
							className: "flex-1",
							disabled: !!busy,
							onClick: () => save("published"),
							children: [busy === "published" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, t("create.publish")]
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { Create as component };
