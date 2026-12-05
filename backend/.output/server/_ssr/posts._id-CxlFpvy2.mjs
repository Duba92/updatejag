import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as translateCategory, o as useLang, r as cn, t as Button } from "./i18n-CISbAbA0.mjs";
import { f as Link, p as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as ChevronRight, B as Eye, I as Heart, c as Trash2, et as ChevronLeft, f as Share2, n as X, ot as Bookmark, y as Pencil } from "../_libs/lucide-react.mjs";
import { t as BackButton } from "./BackButton-DP1jPEMJ.mjs";
import { h as resolveMediaUrl, i as deletePost, r as deleteComment, s as getMyInteractions, t as addComment, v as supabase, y as togglePostInteraction } from "./media-yKS8aMPn.mjs";
import { t as Textarea } from "./textarea-BXnOMnA9.mjs";
import { a as useQueryClient, r as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { s as useAuth } from "./auth-CDt9Ijb3.mjs";
import { l as postQuery, n as authorName, r as authorSchool, t as authorDepartment } from "./youtube-CIWwIE5_.mjs";
import { t as YouTubeEmbed } from "./YouTubeEmbed-D38yd9ZZ.mjs";
import { t as UserAvatar } from "./UserAvatar-BOmJA7MI.mjs";
import { t as Route } from "./posts._id-DH6XTq7d.mjs";
import { t as require_sanitize_html } from "../_libs/sanitize-html.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/posts._id-CxlFpvy2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("grid gap-2", images.length === 1 ? "grid-cols-1" : "grid-cols-2"),
		children: images.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
			className: cn(images.length === 3 && i === 0 && "col-span-2"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setOpen(i),
				className: "block w-full overflow-hidden rounded-2xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: m.url,
					alt: m.caption ?? "",
					loading: "lazy",
					className: "aspect-[4/3] w-full object-cover object-[center_20%] transition hover:scale-[1.02]"
				})
			}), m.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
				className: "mt-1 text-xs text-muted-foreground",
				children: m.caption
			})]
		}, m.id))
	}), open !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": true,
		className: "fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4",
		onClick: () => setOpen(null),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "absolute right-4 top-4 text-background",
				"aria-label": t("gallery.close"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-7 w-7" })
			}),
			images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "absolute left-3 text-background",
				"aria-label": t("gallery.prev"),
				onClick: (e) => {
					e.stopPropagation();
					setOpen((open - 1 + images.length) % images.length);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-9 w-9" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "absolute right-3 text-background",
				"aria-label": t("gallery.next"),
				onClick: (e) => {
					e.stopPropagation();
					setOpen((open + 1) % images.length);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-9 w-9" })
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
				onClick: (e) => e.stopPropagation(),
				className: "max-w-5xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: cur?.url,
					alt: cur?.caption ?? "",
					className: "max-h-[80vh] rounded-xl object-contain"
				}), cur?.caption && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "mt-3 text-center text-sm text-background",
					children: cur.caption
				})]
			})
		]
	})] });
}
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-xl font-bold",
				children: [
					t("comments.title"),
					" (",
					data.length,
					")"
				]
			}),
			user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, { onSubmit: (body) => add.mutateAsync({ body }) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 rounded-2xl bg-secondary p-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth",
						className: "font-semibold text-brand",
						children: t("comments.signInPrefix")
					}),
					" ",
					t("comments.signInSuffix")
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-6",
				children: roots.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentItem, {
					c,
					canDelete: c.author_id === user?.id,
					onDelete: () => del.mutate(c.id),
					onReply: user ? (body) => add.mutateAsync({
						body,
						parent: c.id
					}) : void 0
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "ml-11 mt-4 space-y-4 border-l pl-4",
					children: replies(c.id).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentItem, {
						c: r,
						canDelete: r.author_id === user?.id,
						onDelete: () => del.mutate(r.id)
					}) }, r.id))
				})] }, c.id))
			})
		]
	});
}
function CommentItem({ c, canDelete, onDelete, onReply }) {
	const { t } = useLang();
	const [replying, setReplying] = (0, import_react.useState)(false);
	const name = c.author?.full_name || "JAG student";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/profile/$id",
			params: { id: c.author_id },
			"aria-label": name,
			className: "shrink-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
				name,
				src: c.author?.avatar,
				className: "h-8 w-8"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile/$id",
							params: { id: c.author_id },
							className: "font-semibold hover:text-brand",
							children: name
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted-foreground",
							children: new Date(c.created_at).toLocaleDateString()
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 whitespace-pre-wrap text-sm",
					children: c.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1 flex gap-3 text-xs font-semibold text-muted-foreground",
					children: [onReply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setReplying((v) => !v),
						className: "hover:text-brand",
						children: t("comments.reply")
					}), canDelete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onDelete,
						className: "hover:text-destructive",
						children: t("comments.delete")
					})]
				}),
				replying && onReply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {
					small: true,
					onSubmit: async (b) => {
						await onReply(b);
						setReplying(false);
					}
				})
			]
		})]
	});
}
function Composer({ onSubmit, small }) {
	const { t } = useLang();
	const [v, setV] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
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
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
			value: v,
			onChange: (e) => setV(e.target.value),
			placeholder: small ? t("comments.replyPlaceholder") : t("comments.placeholder"),
			rows: small ? 2 : 3,
			maxLength: 4e3
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "submit",
			size: "sm",
			variant: "brand",
			disabled: busy || !v.trim(),
			children: small ? t("comments.reply") : t("comments.submit")
		})]
	});
}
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
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-4 px-4 py-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-3/4 animate-pulse rounded bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 animate-pulse rounded-3xl bg-muted" })]
	});
	if (!post) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-4 py-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, {
				fallbackTo: "/",
				className: "mb-6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold",
				children: t("post.unavailableTitle")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("post.unavailableDesc")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/explore",
				search: {
					q: "",
					tab: "all",
					sort: "latest"
				},
				className: "mt-4 inline-block font-semibold text-brand",
				children: t("post.exploreOthers")
			})
		]
	});
	const isOwner = user?.id === post.author_id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-3xl px-4 py-6 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackButton, { fallbackTo: "/" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/experiences",
					search: { category: post.category },
					className: "rounded-full bg-accent px-3 py-1 font-semibold text-accent-foreground",
					children: translateCategory(post.category, lang)
				}), post.status === "draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-muted px-3 py-1 font-semibold",
					children: t("post.draft")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-[1.75rem] font-extrabold leading-tight md:mt-4 md:text-5xl",
				children: post.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center gap-3",
				children: [post.author?.id || post.author_id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/profile/$id",
					params: { id: post.author?.id ?? post.author_id },
					className: "group flex min-w-0 flex-1 items-center gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
						name: authorName(post),
						src: post.author?.avatar,
						className: "h-11 w-11 transition group-hover:ring-2 group-hover:ring-brand"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold group-hover:text-brand group-hover:underline",
							children: authorName(post)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: [
								authorDepartment(post),
								authorSchool(post),
								new Date(post.created_at).toLocaleDateString(void 0, { dateStyle: "medium" })
							].filter(Boolean).join(" · ")
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 items-center gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserAvatar, {
						name: authorName(post),
						src: post.author?.avatar,
						className: "h-11 w-11"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: authorName(post)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground",
							children: [
								authorDepartment(post),
								authorSchool(post),
								new Date(post.created_at).toLocaleDateString(void 0, { dateStyle: "medium" })
							].filter(Boolean).join(" · ")
						})]
					})]
				}), isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": t("post.edit"),
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/create",
							search: { edit: post.id },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						"aria-label": t("post.delete"),
						onClick: remove,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
					})]
				})]
			}),
			post.images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gallery, { images: post.images })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "prose-jag mt-8 text-[1.05rem]",
				dangerouslySetInnerHTML: { __html: cleanHtml(post.body) }
			}),
			post.youtube_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(YouTubeEmbed, {
					id: post.youtube_id,
					title: post.title
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky bottom-16 z-30 -mx-4 mt-8 flex items-center gap-1 border-y bg-background/95 px-2 py-2 backdrop-blur md:static md:mx-0 md:gap-2 md:bg-transparent md:px-0 md:py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: () => toggle.mutate("likes"),
						className: cn(mine?.liked && "text-destructive"),
						"aria-pressed": !!mine?.liked,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn(mine?.liked && "fill-current") }),
							" ",
							post.likeCount
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: () => toggle.mutate("bookmarks"),
						className: cn(mine?.saved && "text-brand"),
						"aria-pressed": !!mine?.saved,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: cn(mine?.saved && "fill-current") }),
							" ",
							mine?.saved ? t("post.saved") : t("post.save")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: share,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {}),
							" ",
							t("post.share")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto flex items-center gap-1 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }),
							" ",
							post.view_count
						]
					})
				]
			}),
			post.status === "published" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comments, { postId: post.id })
		]
	});
}
//#endregion
export { PostPage as component };
