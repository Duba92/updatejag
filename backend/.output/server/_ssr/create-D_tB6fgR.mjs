import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, r as translateCategory } from "./i18n-Qhqxv8gE.mjs";
import { D as ListOrdered, E as List, L as Heading2, N as ImagePlus, O as Link2, T as LoaderCircle, X as CircleCheck, Z as CircleAlert, g as Quote, j as Italic, n as X, ot as Bold, t as Youtube } from "../_libs/lucide-react.mjs";
import { a as validateFile, n as IMAGE_TYPES, r as POST_CATEGORIES } from "./constants-BTsVmUlN.mjs";
import { f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useServerFn } from "./useServerFn-CFBSDb1o.mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { t as Input } from "./input-CHNUU2oE.mjs";
import { t as Label } from "./label-BucpE7AM.mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { b as uploadFile, g as savePostText, n as addPostMedia, p as removePostMedia, u as getOwnedPost, y as updatePostMedia } from "./media-CTxs-I1X.mjs";
import { s as useAuth } from "./auth-B2x2Gjzf.mjs";
import { t as Route } from "./create-Cved5DqE.mjs";
import { a as hydratePost, i as extractYouTubeId } from "./youtube-B9TTbTcK.mjs";
import { t as YouTubeEmbed } from "./YouTubeEmbed-BQBt9l-_.mjs";
import { n as useEditor, t as EditorContent } from "../_libs/fast-equals+tiptap__react.mjs";
import { t as src_default } from "../_libs/tiptap__starter-kit.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/create-D_tB6fgR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/app/applet/frontend/src/components/jag/RichEditor.tsx";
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
	if (!editor) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-64 animate-pulse rounded-2xl border bg-muted" }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 46,
		columnNumber: 12
	}, this);
	const B = ({ on, active, label, children }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		type: "button",
		"aria-label": label,
		onClick: on,
		className: cn("grid h-8 w-8 place-items-center rounded-md", active ? "bg-primary text-primary-foreground" : "hover:bg-accent"),
		children
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 58,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "rounded-2xl border bg-background focus-within:ring-2 focus-within:ring-ring",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap gap-1 border-b p-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(B, {
					label: t("rich.heading"),
					active: editor.isActive("heading", { level: 2 }),
					on: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heading2, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 78,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 73,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(B, {
					label: t("rich.bold"),
					active: editor.isActive("bold"),
					on: () => editor.chain().focus().toggleBold().run(),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bold, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 85,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 80,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(B, {
					label: t("rich.italic"),
					active: editor.isActive("italic"),
					on: () => editor.chain().focus().toggleItalic().run(),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Italic, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 92,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 87,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(B, {
					label: t("rich.bullet"),
					active: editor.isActive("bulletList"),
					on: () => editor.chain().focus().toggleBulletList().run(),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(List, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 99,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 94,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(B, {
					label: t("rich.numbered"),
					active: editor.isActive("orderedList"),
					on: () => editor.chain().focus().toggleOrderedList().run(),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ListOrdered, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 106,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 101,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(B, {
					label: t("rich.quote"),
					active: editor.isActive("blockquote"),
					on: () => editor.chain().focus().toggleBlockquote().run(),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Quote, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 113,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 108,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(B, {
					label: t("rich.link"),
					active: editor.isActive("link"),
					on: () => {
						const url = prompt("Link URL", editor.getAttributes("link")["href"] ?? "https://");
						if (url === null) return;
						if (!url) editor.chain().focus().unsetLink().run();
						else if (/^https?:\/\//.test(url)) editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
					},
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link2, { className: "h-4 w-4" }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 134,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 115,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 72,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EditorContent, { editor }, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 137,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 71,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/frontend/src/routes/_authenticated/create.tsx?tsr-split=component";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "text-3xl font-extrabold",
				children: edit ? t("create.editTitle") : t("create.newTitle")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 201,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-1 text-muted-foreground",
				children: t("create.subtitle")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 204,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
						htmlFor: "t",
						children: t("create.titleLabel")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 208,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
						id: "t",
						value: title,
						onChange: (e) => setTitle(e.target.value),
						maxLength: 200,
						placeholder: t("create.titlePlaceholder"),
						className: "mt-1 h-12 text-lg font-semibold"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 209,
						columnNumber: 11
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 207,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
						htmlFor: "c",
						children: t("create.categoryLabel")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 212,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
						id: "c",
						value: category,
						onChange: (e) => setCategory(e.target.value),
						className: "mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm",
						children: POST_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
							value: c,
							children: translateCategory(c, lang)
						}, c, false, {
							fileName: _jsxFileName,
							lineNumber: 214,
							columnNumber: 39
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 213,
						columnNumber: 11
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 211,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, { children: t("create.storyLabel") }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 220,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RichEditor, {
							value: body,
							onChange: setBody
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 222,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 221,
						columnNumber: 11
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 219,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("fieldset", {
						className: "rounded-2xl border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("legend", {
								className: "px-2 text-sm font-semibold",
								children: t("create.photosLegend")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 227,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "grid grid-cols-2 gap-3 sm:grid-cols-3",
								children: [images.map((img) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "relative overflow-hidden rounded-xl",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
												src: img.preview,
												alt: "",
												className: "aspect-square w-full object-cover"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 233,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
												type: "button",
												"aria-label": t("create.removePhoto"),
												onClick: () => removeImage(img),
												className: "absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-background/90",
												children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, { className: "h-4 w-4" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 235,
													columnNumber: 21
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 234,
												columnNumber: 19
											}, this),
											img.status === "uploading" && /* @__PURE__ */ (void 0)("span", {
												className: "absolute inset-0 grid place-items-center bg-background/60",
												children: /* @__PURE__ */ (void 0)(LoaderCircle, { className: "h-6 w-6 animate-spin" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 238,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 237,
												columnNumber: 50
											}, this),
											img.status === "error" && /* @__PURE__ */ (void 0)("span", {
												className: "absolute bottom-1 left-1 flex items-center gap-1 rounded bg-destructive px-1.5 text-xs text-destructive-foreground",
												children: [/* @__PURE__ */ (void 0)(CircleAlert, { className: "h-3 w-3" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 241,
													columnNumber: 23
												}, this), "Failed"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 240,
												columnNumber: 46
											}, this),
											img.status === "done" && !img.existing && /* @__PURE__ */ (void 0)(CircleCheck, { className: "absolute bottom-1 left-1 h-5 w-5 text-brand" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 244,
												columnNumber: 62
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 232,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										value: img.caption,
										onChange: (e) => setImages((cur) => cur.map((c) => c.key === img.key ? {
											...c,
											caption: e.target.value
										} : c)),
										placeholder: t("create.captionPlaceholder"),
										className: "h-8 text-xs",
										maxLength: 200
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 246,
										columnNumber: 17
									}, this)]
								}, img.key, true, {
									fileName: _jsxFileName,
									lineNumber: 231,
									columnNumber: 32
								}, this)), images.length < 8 && /* @__PURE__ */ (void 0)("label", {
									className: "grid aspect-square cursor-pointer place-items-center rounded-xl border-2 border-dashed text-muted-foreground hover:border-brand hover:text-brand",
									children: [/* @__PURE__ */ (void 0)("span", {
										className: "flex flex-col items-center gap-1 text-xs font-semibold",
										children: [/* @__PURE__ */ (void 0)(ImagePlus, { className: "h-6 w-6" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 253,
											columnNumber: 19
										}, this), t("create.addPhotos")]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 252,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("input", {
										type: "file",
										multiple: true,
										accept: "image/jpeg,image/png,image/webp",
										className: "sr-only",
										onChange: (e) => {
											addImages(e.target.files);
											e.target.value = "";
										}
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 256,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 251,
									columnNumber: 44
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 230,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: t("create.photosHint")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 262,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 226,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("fieldset", {
						className: "rounded-2xl border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("legend", {
								className: "px-2 text-sm font-semibold",
								children: t("create.youtubeLegend")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 268,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Youtube, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 272,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									value: yt,
									onChange: (e) => setYt(e.target.value),
									placeholder: "https://youtube.com/watch?v=… or youtu.be/…",
									className: "pl-9",
									"aria-invalid": ytInvalid
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 273,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 271,
								columnNumber: 11
							}, this),
							ytInvalid && /* @__PURE__ */ (void 0)("p", {
								className: "mt-2 text-xs text-destructive",
								children: t("create.youtubeInvalid")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 275,
								columnNumber: 25
							}, this),
							ytId && /* @__PURE__ */ (void 0)("div", {
								className: "mt-3",
								children: /* @__PURE__ */ (void 0)(YouTubeEmbed, { id: ytId }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 279,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 278,
								columnNumber: 20
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 267,
						columnNumber: 9
					}, this),
					edit && wasPublished && /* @__PURE__ */ (void 0)("label", {
						className: "flex items-center gap-2.5 rounded-2xl border bg-card px-4 py-3 text-sm font-medium",
						children: [/* @__PURE__ */ (void 0)("input", {
							type: "checkbox",
							checked: notifyOnUpdate,
							onChange: (e) => setNotifyOnUpdate(e.target.checked),
							className: "h-4 w-4 accent-brand"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 284,
							columnNumber: 13
						}, this), t("create.notifyUpdate")]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 283,
						columnNumber: 34
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "sticky bottom-20 flex gap-3 rounded-2xl border bg-background/95 p-3 shadow-card backdrop-blur md:bottom-4",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "button",
							variant: "outline",
							className: "flex-1",
							disabled: !!busy,
							onClick: () => save("draft"),
							children: [busy === "draft" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "animate-spin" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 290,
								columnNumber: 33
							}, this) : null, t("create.saveDraft")]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 289,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "button",
							variant: "brand",
							className: "flex-1",
							disabled: !!busy,
							onClick: () => save("published"),
							children: [busy === "published" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "animate-spin" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 294,
								columnNumber: 37
							}, this) : null, t("create.publish")]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 293,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 288,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 206,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 200,
		columnNumber: 10
	}, this);
}
//#endregion
export { Create as component };
