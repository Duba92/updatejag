import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { Bookmark, Eye, Heart, Pencil, Share2, Trash2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import {
  deletePost,
  getMyInteractions,
  recordPostView,
  togglePostInteraction,
} from "@/lib/app.functions";
import { translateCategory, useLang } from "@/lib/i18n";
import {
  authorDepartment,
  authorName,
  authorSchool,
  postQuery,
  type Post,
} from "@/lib/posts";
import { cleanHtml } from "@/lib/sanitize";
import { Button } from "@/components/ui/button";
import { Gallery } from "@/components/jag/Gallery";
import { YouTubeEmbed } from "@/components/jag/YouTubeEmbed";
import { Comments } from "@/components/jag/Comments";
import { UserAvatar } from "@/components/jag/UserAvatar";
import { BackButton } from "@/components/jag/BackButton";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/posts/$id")({
  head: () => ({
    meta: [
      { title: "Student experience — JAG" },
      {
        name: "description",
        content: "Read this student's experience on JAG.",
      },
      { property: "og:title", content: "A student experience on JAG" },
      {
        property: "og:description",
        content: "Your Experience Can Guide Someone.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PostPage,
});

function PostPage() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const { t, lang } = useLang();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { data: post, isLoading } = useQuery(postQuery(id));
  const countedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (countedIdRef.current === id) return;
    countedIdRef.current = id;
    let active = true;
    void recordPostView({ data: { postId: id } })
      .then((res) => {
        if (!active) return;
        qc.setQueryData<Post | null>(["post", id], (prev) =>
          prev ? { ...prev, view_count: res.viewCount } : prev,
        );
        void qc.invalidateQueries({ queryKey: ["post", id] });
        void qc.invalidateQueries({ queryKey: ["posts"] });
      })
      .catch(() => {
        /* ignore transient view count errors */
      });
    return () => {
      active = false;
    };
  }, [id, qc]);
  useEffect(() => {
    if (post) document.title = `${post.title} — JAG`;
  }, [post]);

  const { data: mine } = useQuery({
    queryKey: ["my-interactions", id, user?.id],
    enabled: !!user,
    queryFn: () => getMyInteractions({ data: { postId: id } }),
  });

  const toggle = useMutation({
    mutationFn: async (kind: "likes" | "bookmarks") => {
      if (!user) {
        navigate({ to: "/auth" });
        return;
      }
      const result = await togglePostInteraction({
        data: { postId: id, kind: kind === "likes" ? "like" : "bookmark" },
      });
      if (kind === "bookmarks")
        toast.success(result.active ? t("post.saved") : t("post.removedSaved"));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-interactions", id] });
      qc.invalidateQueries({ queryKey: ["post", id] });
      qc.invalidateQueries({ queryKey: ["bookmarks"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const remove = async () => {
    if (!confirm(t("post.deleteConfirm"))) return;
    try {
      await deletePost({ data: { postId: id } });
    } catch (error) {
      return void toast.error(
        error instanceof Error ? error.message : "Post could not be deleted.",
      );
    }
    toast.success(t("post.deleted"));
    qc.invalidateQueries({ queryKey: ["posts"] });
    navigate({ to: "/" });
  };

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post?.title ?? "JAG", url });
      } catch {
        /* cancelled */
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast.success(t("post.linkCopied"));
    }
  };

  if (isLoading)
    return (
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-14">
        <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-64 animate-pulse rounded-3xl bg-muted" />
      </div>
    );
  if (!post)
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <BackButton fallbackTo="/" className="mb-6" />
        <h1 className="text-2xl font-bold">{t("post.unavailableTitle")}</h1>
        <p className="mt-2 text-muted-foreground">
          {t("post.unavailableDesc")}
        </p>
        <Link
          to="/explore"
          search={{ q: "", tab: "all", sort: "latest" }}
          className="mt-4 inline-block font-semibold text-brand"
        >
          {t("post.exploreOthers")}
        </Link>
      </div>
    );
  const isOwner = user?.id === post.author_id;

  return (
    <article className="mx-auto max-w-3xl px-4 py-6 md:py-14">
      <BackButton fallbackTo="/" />
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <Link
          to="/explore"
          search={{
            q: "",
            tab: "all",
            sort: "latest",
            category: post.category,
          }}
          className="rounded-full bg-accent px-3 py-1 font-semibold text-accent-foreground"
        >
          {translateCategory(post.category, lang)}
        </Link>
        {post.status === "draft" && (
          <span className="rounded-full bg-muted px-3 py-1 font-semibold">
            {t("post.draft")}
          </span>
        )}
      </div>
      <h1 className="mt-3 text-[1.75rem] font-extrabold leading-tight md:mt-4 md:text-5xl">
        {post.title}
      </h1>
      <div className="mt-6 flex items-center gap-3">
        {post.author?.id || post.author_id ? (
          <Link
            to="/profile/$id"
            params={{ id: post.author?.id ?? post.author_id }}
            className="group flex min-w-0 flex-1 items-center gap-3 text-sm"
          >
            <UserAvatar
              name={authorName(post)}
              src={post.author?.avatar}
              className="h-11 w-11 transition group-hover:ring-2 group-hover:ring-brand"
            />
            <div className="min-w-0 flex-1">
              <span className="font-semibold group-hover:text-brand group-hover:underline">
                {authorName(post)}
              </span>
              <p className="text-muted-foreground">
                {[
                  authorDepartment(post),
                  authorSchool(post),
                  new Date(post.created_at).toLocaleDateString(undefined, {
                    dateStyle: "medium",
                  }),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
          </Link>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-3 text-sm">
            <UserAvatar
              name={authorName(post)}
              src={post.author?.avatar}
              className="h-11 w-11"
            />
            <div className="min-w-0 flex-1">
              <span className="font-semibold">{authorName(post)}</span>
              <p className="text-muted-foreground">
                {[
                  authorDepartment(post),
                  authorSchool(post),
                  new Date(post.created_at).toLocaleDateString(undefined, {
                    dateStyle: "medium",
                  }),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </div>
          </div>
        )}
        {isOwner && (
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("post.edit")}
              asChild
            >
              <Link to="/create" search={{ edit: post.id }}>
                <Pencil />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("post.delete")}
              onClick={remove}
            >
              <Trash2 />
            </Button>
          </div>
        )}
      </div>

      {post.images.length > 0 && (
        <div className="mt-8">
          <Gallery images={post.images} />
        </div>
      )}
      <div
        className="prose-jag mt-8 text-[1.05rem]"
        dangerouslySetInnerHTML={{ __html: cleanHtml(post.body) }}
      />
      {post.youtube_id && (
        <div className="mt-8">
          <YouTubeEmbed id={post.youtube_id} title={post.title} />
        </div>
      )}

      <div className="sticky bottom-16 z-30 -mx-4 mt-8 flex items-center gap-1 border-y bg-background/95 px-2 py-2 backdrop-blur md:static md:mx-0 md:gap-2 md:bg-transparent md:px-0 md:py-3">
        <Button
          variant="ghost"
          onClick={() => toggle.mutate("likes")}
          className={cn(mine?.liked && "text-destructive")}
          aria-pressed={!!mine?.liked}
        >
          <Heart className={cn(mine?.liked && "fill-current")} />{" "}
          {post.likeCount}
        </Button>
        <Button
          variant="ghost"
          onClick={() => toggle.mutate("bookmarks")}
          className={cn(mine?.saved && "text-brand")}
          aria-pressed={!!mine?.saved}
        >
          <Bookmark className={cn(mine?.saved && "fill-current")} />{" "}
          {mine?.saved ? t("post.saved") : t("post.save")}
        </Button>
        <Button variant="ghost" onClick={share}>
          <Share2 /> {t("post.share")}
        </Button>
        <span className="ml-auto flex items-center gap-1 text-sm text-muted-foreground">
          <Eye className="h-4 w-4" /> {post.view_count}
        </span>
      </div>
      {post.status === "published" && <Comments postId={post.id} />}
    </article>
  );
}
