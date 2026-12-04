import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as useLang, r as translateCategory } from "./i18n-Qhqxv8gE.mjs";
import { $ as ChevronLeft, F as Heart, Q as ChevronRight, c as Trash2, f as Share2, it as Bookmark, n as X, y as Pencil, z as Eye } from "../_libs/lucide-react.mjs";
import { d as Link, f as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./createSsrRpc-BWXbm156.mjs";
import { t as Button } from "./button-D99KYvl3.mjs";
import { t as Textarea } from "./textarea-GZsgp8zB.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as supabase, i as deletePost, m as resolveMediaUrl, r as deleteComment, s as getMyInteractions, t as addComment, v as togglePostInteraction } from "./media-CTxs-I1X.mjs";
import { s as useAuth } from "./auth-B2x2Gjzf.mjs";
import { c as postQuery, n as authorSchool, t as authorName } from "./youtube-B9TTbTcK.mjs";
import { t as YouTubeEmbed } from "./YouTubeEmbed-BQBt9l-_.mjs";
import { t as UserAvatar } from "./UserAvatar-DCJo6NIG.mjs";
import { t as Route } from "./posts._id-DdnPtCrK.mjs";
import { t as require_sanitize_html } from "../_libs/sanitize-html.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/posts._id-kumntAgU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var import_sanitize_html = /* @__PURE__ */ __toESM(require_sanitize_html());
function cleanHtml(html) {
	return (0, import_sanitize_html.default)(html, {
		allowedTags: [
			"p",
			"br",
			"h2",
			"h3",
			"strong",
			"em",
			"b",
			"i",
			"u",
			"s",
			"a",
			"ul",
			"ol",
			"li",
			"blockquote",
			"code",
			"pre",
			"hr"
		],
		allowedAttributes: { a: [
			"href",
			"target",
			"rel"
		] },
		allowedSchemes: [
			"http",
			"https",
			"mailto"
		],
		transformTags: { a: import_sanitize_html.default.simpleTransform("a", {
			target: "_blank",
			rel: "noopener noreferrer nofollow"
		}) }
	});
}
var _jsxFileName$2 = "/app/applet/frontend/src/components/jag/Gallery.tsx";
function Gallery({ images }) {
	const { t } = useLang();
	const [open, setOpen] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (open === null) return;
		const k = (e) => {
			if (e.key === "Escape") setOpen(null);
			if (e.key === "ArrowRight") setOpen((i) => (i + 1) % images.length);
			if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + images.length) % images.length);
		};
		window.addEventListener("keydown", k);
		return () => window.removeEventListener("keydown", k);
	}, [open, images.length]);
	if (!images.length) return null;
	const cur = open !== null ? images[open] : void 0;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: cn("grid gap-2", images.length === 1 ? "grid-cols-1" : "grid-cols-2"),
		children: images.map((m, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
			className: cn(images.length === 3 && i === 0 && "col-span-2"),
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				type: "button",
				onClick: () => setOpen(i),
				className: "block w-full overflow-hidden rounded-2xl",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: m.url,
					alt: m.caption ?? "",
					loading: "lazy",
					className: "aspect-[4/3] w-full object-cover object-[center_20%] transition hover:scale-[1.02]"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 41,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 36,
				columnNumber: 13
			}, this), m.caption && /* @__PURE__ */ (void 0)("figcaption", {
				className: "mt-1 text-xs text-muted-foreground",
				children: m.caption
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 49,
				columnNumber: 15
			}, this)]
		}, m.id, true, {
			fileName: _jsxFileName$2,
			lineNumber: 32,
			columnNumber: 11
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 25,
		columnNumber: 7
	}, this), open !== null && /* @__PURE__ */ (void 0)("div", {
		role: "dialog",
		"aria-modal": true,
		className: "fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4",
		onClick: () => setOpen(null),
		children: [
			/* @__PURE__ */ (void 0)("button", {
				className: "absolute right-4 top-4 text-background",
				"aria-label": t("gallery.close"),
				children: /* @__PURE__ */ (void 0)(X, { className: "h-7 w-7" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 67,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 63,
				columnNumber: 11
			}, this),
			images.length > 1 && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("button", {
				className: "absolute left-3 text-background",
				"aria-label": t("gallery.prev"),
				onClick: (e) => {
					e.stopPropagation();
					setOpen((open - 1 + images.length) % images.length);
				},
				children: /* @__PURE__ */ (void 0)(ChevronLeft, { className: "h-9 w-9" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 79,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 71,
				columnNumber: 15
			}, this), /* @__PURE__ */ (void 0)("button", {
				className: "absolute right-3 text-background",
				"aria-label": t("gallery.next"),
				onClick: (e) => {
					e.stopPropagation();
					setOpen((open + 1) % images.length);
				},
				children: /* @__PURE__ */ (void 0)(ChevronRight, { className: "h-9 w-9" }, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 89,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 81,
				columnNumber: 15
			}, this)] }, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 70,
				columnNumber: 13
			}, this),
			/* @__PURE__ */ (void 0)("figure", {
				onClick: (e) => e.stopPropagation(),
				className: "max-w-5xl",
				children: [/* @__PURE__ */ (void 0)("img", {
					src: cur?.url,
					alt: cur?.caption ?? "",
					className: "max-h-[80vh] rounded-xl object-contain"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 94,
					columnNumber: 13
				}, this), cur?.caption && /* @__PURE__ */ (void 0)("figcaption", {
					className: "mt-3 text-center text-sm text-background",
					children: cur.caption
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 100,
					columnNumber: 15
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 93,
				columnNumber: 11
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 57,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
var _jsxFileName$1 = "/app/applet/frontend/src/components/jag/Comments.tsx";
function Comments({ postId }) {
	const { user } = useAuth();
	const { t } = useLang();
	const qc = useQueryClient();
	const { data = [] } = useQuery({
		queryKey: ["comments", postId],
		queryFn: async () => {
			const { data, error } = await supabase.from("comments").select("*, author:profiles!comments_author_id_fkey(id, full_name, avatar_url)").eq("post_id", postId).order("created_at");
			if (error) throw error;
			return Promise.all(data.map(async (c) => ({
				...c,
				author: c.author ? {
					...c.author,
					avatar: await resolveMediaUrl(c.author.avatar_url)
				} : null
			})));
		}
	});
	const add = useMutation({
		mutationFn: async ({ body, parent }) => {
			await addComment({ data: {
				postId,
				body,
				parentId: parent ?? null
			} });
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["comments", postId] });
			qc.invalidateQueries({ queryKey: ["post", postId] });
		},
		onError: (e) => toast.error(e.message)
	});
	const del = useMutation({
		mutationFn: async (id) => {
			await deleteComment({ data: { commentId: id } });
		},
		onSuccess: () => qc.invalidateQueries({ queryKey: ["comments", postId] }),
		onError: (e) => toast.error(e.message)
	});
	const roots = data.filter((c) => !c.parent_id);
	const replies = (id) => data.filter((c) => c.parent_id === id);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "mt-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
				className: "text-xl font-bold",
				children: [
					t("comments.title"),
					" (",
					data.length,
					")"
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 73,
				columnNumber: 7
			}, this),
			user ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Composer, { onSubmit: (body) => add.mutateAsync({ body }) }, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 77,
				columnNumber: 9
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-4 rounded-2xl bg-secondary p-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: "/auth",
						className: "font-semibold text-brand",
						children: t("comments.signInPrefix")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 80,
						columnNumber: 11
					}, this),
					" ",
					t("comments.signInSuffix")
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 79,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				className: "mt-6 space-y-6",
				children: roots.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommentItem, {
					c,
					canDelete: c.author_id === user?.id,
					onDelete: () => del.mutate(c.id),
					onReply: user ? (body) => add.mutateAsync({
						body,
						parent: c.id
					}) : void 0
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 89,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					className: "ml-11 mt-4 space-y-4 border-l pl-4",
					children: replies(c.id).map((r) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommentItem, {
						c: r,
						canDelete: r.author_id === user?.id,
						onDelete: () => del.mutate(r.id)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 102,
						columnNumber: 19
					}, this) }, r.id, false, {
						fileName: _jsxFileName$1,
						lineNumber: 101,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 99,
					columnNumber: 13
				}, this)] }, c.id, true, {
					fileName: _jsxFileName$1,
					lineNumber: 88,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 86,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 72,
		columnNumber: 5
	}, this);
}
function CommentItem({ c, canDelete, onDelete, onReply }) {
	const { t } = useLang();
	const [replying, setReplying] = (0, import_react.useState)(false);
	const name = c.author?.full_name || "JAG student";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserAvatar, {
			name,
			src: c.author?.avatar,
			className: "h-8 w-8"
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 133,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/profile/$id",
							params: { id: c.author_id },
							className: "font-semibold hover:text-brand",
							children: name
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 136,
							columnNumber: 11
						}, this),
						" ",
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-xs text-muted-foreground",
							children: new Date(c.created_at).toLocaleDateString()
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 143,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 135,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-1 whitespace-pre-wrap text-sm",
					children: c.body
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 147,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-1 flex gap-3 text-xs font-semibold text-muted-foreground",
					children: [onReply && /* @__PURE__ */ (void 0)("button", {
						onClick: () => setReplying((v) => !v),
						className: "hover:text-brand",
						children: t("comments.reply")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 150,
						columnNumber: 13
					}, this), canDelete && /* @__PURE__ */ (void 0)("button", {
						onClick: onDelete,
						className: "hover:text-destructive",
						children: t("comments.delete")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 158,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 148,
					columnNumber: 9
				}, this),
				replying && onReply && /* @__PURE__ */ (void 0)(Composer, {
					small: true,
					onSubmit: async (b) => {
						await onReply(b);
						setReplying(false);
					}
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 164,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 134,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 132,
		columnNumber: 5
	}, this);
}
function Composer({ onSubmit, small }) {
	const { t } = useLang();
	const [v, setV] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
		className: "mt-3 space-y-2",
		onSubmit: async (e) => {
			e.preventDefault();
			if (!v.trim()) return;
			setBusy(true);
			try {
				await onSubmit(v.trim());
				setV("");
			} finally {
				setBusy(false);
			}
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Textarea, {
			value: v,
			onChange: (e) => setV(e.target.value),
			placeholder: small ? t("comments.replyPlaceholder") : t("comments.placeholder"),
			rows: small ? 2 : 3,
			maxLength: 4e3
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 202,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
			type: "submit",
			size: "sm",
			variant: "brand",
			disabled: busy || !v.trim(),
			children: small ? t("comments.reply") : t("comments.submit")
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 211,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 188,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/frontend/src/routes/posts.$id.tsx?tsr-split=component";
function PostPage() {
	const { id } = Route.useParams();
	const { user } = useAuth();
	const { t, lang } = useLang();
	const qc = useQueryClient();
	const navigate = useNavigate();
	const { data: post, isLoading } = useQuery(postQuery(id));
	(0, import_react.useEffect)(() => {
		supabase.rpc("increment_view", { _post_id: id });
	}, [id]);
	(0, import_react.useEffect)(() => {
		if (post) document.title = `${post.title} — JAG`;
	}, [post]);
	const { data: mine } = useQuery({
		queryKey: [
			"my-interactions",
			id,
			user?.id
		],
		enabled: !!user,
		queryFn: () => getMyInteractions({ data: { postId: id } })
	});
	const toggle = useMutation({
		mutationFn: async (kind) => {
			if (!user) {
				navigate({ to: "/auth" });
				return;
			}
			const result = await togglePostInteraction({ data: {
				postId: id,
				kind: kind === "likes" ? "like" : "bookmark"
			} });
			if (kind === "bookmarks") toast.success(result.active ? t("post.saved") : t("post.removedSaved"));
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ["my-interactions", id] });
			qc.invalidateQueries({ queryKey: ["post", id] });
			qc.invalidateQueries({ queryKey: ["bookmarks"] });
		},
		onError: (e) => toast.error(e.message)
	});
	const remove = async () => {
		if (!confirm(t("post.deleteConfirm"))) return;
		try {
			await deletePost({ data: { postId: id } });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Post could not be deleted.");
			return;
		}
		toast.success(t("post.deleted"));
		qc.invalidateQueries({ queryKey: ["posts"] });
		navigate({ to: "/" });
	};
	const share = async () => {
		const url = window.location.href;
		if (navigator.share) try {
			await navigator.share({
				title: post?.title ?? "JAG",
				url
			});
		} catch {}
		else {
			await navigator.clipboard.writeText(url);
			toast.success(t("post.linkCopied"));
		}
	};
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-3xl space-y-4 px-4 py-14",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-10 w-3/4 animate-pulse rounded bg-muted" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 120,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-64 animate-pulse rounded-3xl bg-muted" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 121,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 119,
		columnNumber: 25
	}, this);
	if (!post) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-xl px-4 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "text-2xl font-bold",
				children: t("post.unavailableTitle")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 124,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("post.unavailableDesc")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 125,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/explore",
				search: {
					q: "",
					tab: "all",
					sort: "latest"
				},
				className: "mt-4 inline-block font-semibold text-brand",
				children: t("post.exploreOthers")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 128,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 123,
		columnNumber: 21
	}, this);
	const isOwner = user?.id === post.author_id;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
		className: "mx-auto max-w-3xl px-4 py-6 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-wrap items-center gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
					to: "/experiences",
					search: { category: post.category },
					className: "rounded-full bg-accent px-3 py-1 font-semibold text-accent-foreground",
					children: translateCategory(post.category, lang)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 139,
					columnNumber: 9
				}, this), post.status === "draft" && /* @__PURE__ */ (void 0)("span", {
					className: "rounded-full bg-muted px-3 py-1 font-semibold",
					children: t("post.draft")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 144,
					columnNumber: 37
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 138,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "mt-3 text-[1.75rem] font-extrabold leading-tight md:mt-4 md:text-5xl",
				children: post.title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 148,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-6 flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserAvatar, {
						name: authorName(post),
						src: post.author?.avatar,
						className: "h-11 w-11"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 152,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex-1 text-sm",
						children: [post.author ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/profile/$id",
							params: { id: post.author.id },
							className: "font-semibold hover:text-brand",
							children: authorName(post)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 154,
							columnNumber: 26
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-semibold",
							children: authorName(post)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 158,
							columnNumber: 23
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-muted-foreground",
							children: [
								authorSchool(post),
								" ·",
								" ",
								new Date(post.created_at).toLocaleDateString(void 0, { dateStyle: "medium" })
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 159,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 153,
						columnNumber: 9
					}, this),
					isOwner && /* @__PURE__ */ (void 0)("div", {
						className: "flex gap-1",
						children: [/* @__PURE__ */ (void 0)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": t("post.edit"),
							asChild: true,
							children: /* @__PURE__ */ (void 0)(Link, {
								to: "/create",
								search: { edit: post.id },
								children: /* @__PURE__ */ (void 0)(Pencil, {}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 171,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 168,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 167,
							columnNumber: 13
						}, this), /* @__PURE__ */ (void 0)(Button, {
							variant: "ghost",
							size: "icon",
							"aria-label": t("post.delete"),
							onClick: remove,
							children: /* @__PURE__ */ (void 0)(Trash2, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 175,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 174,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 166,
						columnNumber: 21
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 151,
				columnNumber: 7
			}, this),
			post.images.length > 0 && /* @__PURE__ */ (void 0)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (void 0)(Gallery, { images: post.images }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 181,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 180,
				columnNumber: 34
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "prose-jag mt-8 text-[1.05rem]",
				dangerouslySetInnerHTML: { __html: cleanHtml(post.body) }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 183,
				columnNumber: 7
			}, this),
			post.youtube_id && /* @__PURE__ */ (void 0)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (void 0)(YouTubeEmbed, {
					id: post.youtube_id,
					title: post.title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 187,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 186,
				columnNumber: 27
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "sticky bottom-16 z-30 -mx-4 mt-8 flex items-center gap-1 border-y bg-background/95 px-2 py-2 backdrop-blur md:static md:mx-0 md:gap-2 md:bg-transparent md:px-0 md:py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						variant: "ghost",
						onClick: () => toggle.mutate("likes"),
						className: cn(mine?.liked && "text-destructive"),
						"aria-pressed": !!mine?.liked,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: cn(mine?.liked && "fill-current") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 192,
								columnNumber: 11
							}, this),
							" ",
							post.likeCount
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 191,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						variant: "ghost",
						onClick: () => toggle.mutate("bookmarks"),
						className: cn(mine?.saved && "text-brand"),
						"aria-pressed": !!mine?.saved,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bookmark, { className: cn(mine?.saved && "fill-current") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 196,
								columnNumber: 11
							}, this),
							" ",
							mine?.saved ? t("post.saved") : t("post.save")
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 195,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						variant: "ghost",
						onClick: share,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Share2, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 200,
								columnNumber: 11
							}, this),
							" ",
							t("post.share")
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 199,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "ml-auto flex items-center gap-1 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, { className: "h-4 w-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 203,
								columnNumber: 11
							}, this),
							" ",
							post.view_count
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 202,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 190,
				columnNumber: 7
			}, this),
			post.status === "published" && /* @__PURE__ */ (void 0)(Comments, { postId: post.id }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 206,
				columnNumber: 39
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 137,
		columnNumber: 10
	}, this);
}
//#endregion
export { PostPage as component };
