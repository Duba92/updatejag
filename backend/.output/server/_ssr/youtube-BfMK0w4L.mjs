import { n as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { _ as supabase, a as getMyBookmarks, m as resolveMediaUrl, o as getMyDrafts } from "./media-D_6nM0E2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/youtube-BfMK0w4L.js
var SELECT = "*, author:profiles!posts_author_id_fkey(id, full_name, avatar_url, university, department), post_media(*), likes(count), comments(count)";
async function hydratePost(row) {
	const media = await Promise.all((row.post_media ?? []).sort((a, b) => a.position - b.position).map(async (m) => ({
		...m,
		url: await resolveMediaUrl(m.url) ?? ""
	})));
	return {
		...row,
		author: row.author ? {
			...row.author,
			avatar: await resolveMediaUrl(row.author.avatar_url)
		} : null,
		images: media.filter((m) => m.kind === "image"),
		likeCount: row.likes?.[0]?.count ?? 0,
		commentCount: row.comments?.[0]?.count ?? 0
	};
}
var authorName = (p) => p.author?.full_name || "JAG student";
var authorDepartment = (p) => p.author?.department || "";
var authorSchool = (p) => p.author?.university || "";
var plainText = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
var postsQuery = (opts = {}) => queryOptions({
	queryKey: ["posts", opts],
	queryFn: async () => {
		let q = supabase.from("posts").select(SELECT).eq("status", "published").order("created_at", { ascending: false }).limit(opts.limit ?? 60);
		if (opts.search) q = q.or(`title.ilike.%${opts.search.replace(/[%,()]/g, "")}%,body.ilike.%${opts.search.replace(/[%,()]/g, "")}%`);
		if (opts.category) q = q.eq("category", opts.category);
		if (opts.authorId) q = q.eq("author_id", opts.authorId);
		const { data, error } = await q;
		if (error) throw error;
		return Promise.all((data ?? []).map(hydratePost));
	}
});
var myDraftsQuery = (userId) => queryOptions({
	queryKey: ["drafts", userId],
	queryFn: async () => {
		return Promise.all((await getMyDrafts()).map(hydratePost));
	}
});
var postQuery = (id) => queryOptions({
	queryKey: ["post", id],
	queryFn: async () => {
		const { data, error } = await supabase.from("posts").select(SELECT).eq("id", id).maybeSingle();
		if (error) throw error;
		return data ? hydratePost(data) : null;
	}
});
var bookmarksQuery = (userId) => queryOptions({
	queryKey: ["bookmarks", userId],
	queryFn: async () => {
		return Promise.all((await getMyBookmarks()).map(hydratePost));
	}
});
var ID_RE = /^[A-Za-z0-9_-]{11}$/;
/** Returns the 11-character YouTube video ID, or null if the URL isn't a valid YouTube video link. */
function extractYouTubeId(input) {
	const raw = input.trim();
	if (!raw) return null;
	let url;
	try {
		url = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
	} catch {
		return null;
	}
	const host = url.hostname.replace(/^www\.|^m\./, "");
	let id = null;
	if (host === "youtu.be") id = url.pathname.slice(1).split("/")[0] ?? null;
	else if (host === "youtube.com" || host === "youtube-nocookie.com" || host === "music.youtube.com") if (url.pathname === "/watch") id = url.searchParams.get("v");
	else {
		const m = url.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/);
		if (m) id = m[2] ?? null;
	}
	return id && ID_RE.test(id) ? id : null;
}
var youtubeEmbedUrl = (id) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
var youtubeThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
var youtubeWatchUrl = (id) => `https://www.youtube.com/watch?v=${id}`;
//#endregion
export { extractYouTubeId as a, plainText as c, youtubeEmbedUrl as d, youtubeThumb as f, bookmarksQuery as i, postQuery as l, authorName as n, hydratePost as o, youtubeWatchUrl as p, authorSchool as r, myDraftsQuery as s, authorDepartment as t, postsQuery as u };
