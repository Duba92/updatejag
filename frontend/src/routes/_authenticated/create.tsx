import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  X,
  Youtube,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { uploadFile } from "@/lib/media";
import { hydratePost, type Media } from "@/lib/posts";
import {
  addPostMedia,
  getOwnedPost,
  removePostMedia,
  savePostText,
  updatePostMedia,
} from "@/lib/app.functions";
import {
  IMAGE_TYPES,
  MAX_IMAGE_MB,
  MAX_IMAGES,
  POST_CATEGORIES,
  validateFile,
} from "@/lib/constants";
import { translateCategory, useLang } from "@/lib/i18n";
import { extractYouTubeId } from "@/lib/youtube";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RichEditor } from "@/components/jag/RichEditor";
import { YouTubeEmbed } from "@/components/jag/YouTubeEmbed";
import { BackButton } from "@/components/jag/BackButton";

export const Route = createFileRoute("/_authenticated/create")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { edit?: string | undefined } => ({
    edit: typeof s["edit"] === "string" ? (s["edit"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Share your experience — JAG" },
      {
        name: "description",
        content:
          "Write, add photos and YouTube videos to share your experience.",
      },
      { property: "og:title", content: "Share your experience — JAG" },
      {
        property: "og:description",
        content: "Your experience can guide someone.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Create,
});

type Img = {
  key: string;
  preview: string;
  caption: string;
  file?: File;
  existing?: Media;
  status?: "uploading" | "done" | "error";
};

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

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<string>(POST_CATEGORIES[0]);
  const [wasPublished, setWasPublished] = useState(false);
  const [notifyOnUpdate, setNotifyOnUpdate] = useState(false);
  const [images, setImages] = useState<Img[]>([]);
  const [removed, setRemoved] = useState<Media[]>([]);
  const [yt, setYt] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (!edit) return;
    loadOwnedPost({ data: { postId: edit } })
      .then(async (row) => {
        if (!row) return void toast.error("You can only edit your own posts.");
        const p = await hydratePost(row);
        setTitle(p.title);
        setBody(p.body);
        setCategory(p.category);
        setWasPublished(p.status === "published");
        setYt(p.youtube_url ?? "");
        setImages(
          p.images.map((m) => ({
            key: m.id,
            preview: m.url,
            caption: m.caption ?? "",
            existing: m,
            status: "done",
          })),
        );
      })
      .catch((error: unknown) =>
        toast.error(
          error instanceof Error
            ? error.message
            : "The post could not be loaded.",
        ),
      );
  }, [edit, loadOwnedPost]);

  const ytId = yt.trim() ? extractYouTubeId(yt) : null;
  const ytInvalid = !!yt.trim() && !ytId;

  const addImages = (files: FileList | null) => {
    if (!files) return;
    const next: Img[] = [];
    for (const f of Array.from(files)) {
      const err = validateFile(f, IMAGE_TYPES, MAX_IMAGE_MB);
      if (err) {
        toast.error(err);
        continue;
      }
      next.push({
        key: crypto.randomUUID(),
        preview: URL.createObjectURL(f),
        caption: "",
        file: f,
      });
    }
    setImages((cur) => {
      const all = [...cur, ...next];
      if (all.length > MAX_IMAGES)
        toast.error(`Up to ${MAX_IMAGES} photos per post.`);
      return all.slice(0, MAX_IMAGES);
    });
  };
  const removeImage = (img: Img) => {
    if (img.existing) setRemoved((r) => [...r, img.existing!]);
    setImages((cur) => cur.filter((i) => i.key !== img.key));
  };

  const save = async (status: "draft" | "published") => {
    if (!user) return;
    if (title.trim().length < 4)
      return void toast.error(
        "Give your post a title (at least 4 characters).",
      );
    if (
      status === "published" &&
      body.replace(/<[^>]+>/g, "").trim().length < 10 &&
      !images.length &&
      !ytId
    )
      return void toast.error(
        "Add some writing, a photo, or a video before publishing.",
      );
    if (ytInvalid) return void toast.error(t("create.youtubeInvalid"));
    setBusy(status);
    try {
      const postId = await saveText({
        data: {
          postId: edit,
          title: title.trim().slice(0, 200),
          body,
          category,
          status,
          tags: [],
          youtubeUrl: ytId ? yt.trim() : null,
          youtubeId: ytId,
          audioTitle: null,
          notifyOnUpdate:
            status === "published" && wasPublished ? notifyOnUpdate : false,
        },
      });

      for (const m of removed) {
        await removeMedia({ data: { mediaId: m.id } });
      }
      setRemoved([]);

      const failures: string[] = [];
      for (const [i, img] of images.entries()) {
        if (img.existing) {
          await updateMedia({
            data: {
              mediaId: img.existing.id,
              caption: img.caption || null,
              position: i,
            },
          });
          continue;
        }
        setImages((cur) =>
          cur.map((c) =>
            c.key === img.key ? { ...c, status: "uploading" } : c,
          ),
        );
        try {
          const up = await uploadFile("post-images", img.file!, img.file!.name);
          await addMedia({
            data: {
              postId,
              kind: "image",
              bucket: up.bucket as "post-images",
              path: `${up.bucket}/${up.path}`,
              ref: up.ref,
              caption: img.caption || null,
              position: i,
            },
          });
          setImages((cur) =>
            cur.map((c) => (c.key === img.key ? { ...c, status: "done" } : c)),
          );
        } catch {
          failures.push(img.file!.name);
          setImages((cur) =>
            cur.map((c) => (c.key === img.key ? { ...c, status: "error" } : c)),
          );
        }
      }
      qc.invalidateQueries({ queryKey: ["posts"] });
      qc.invalidateQueries({ queryKey: ["post", postId] });
      qc.invalidateQueries({ queryKey: ["drafts"] });
      if (failures.length) {
        toast.error(
          `Saved, but these files didn't upload: ${failures.join(", ")}. Open the post to edit and try again.`,
        );
      } else
        toast.success(
          status === "draft" ? t("create.savedDraft") : t("create.published"),
        );
      navigate({ to: "/posts/$id", params: { id: postId } });
    } catch (e) {
      toast.error(
        (e as Error).message || "Something went wrong saving your post.",
      );
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <BackButton fallbackTo="/" />
      <h1 className="text-3xl font-extrabold">
        {edit ? t("create.editTitle") : t("create.newTitle")}
      </h1>
      <p className="mt-1 text-muted-foreground">{t("create.subtitle")}</p>

      <div className="mt-8 space-y-6">
        <div>
          <Label htmlFor="t">{t("create.titleLabel")}</Label>
          <Input
            id="t"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
            placeholder={t("create.titlePlaceholder")}
            className="mt-1 h-12 text-lg font-semibold"
          />
        </div>
        <div>
          <Label htmlFor="c">{t("create.categoryLabel")}</Label>
          <select
            id="c"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 h-10 w-full rounded-md border bg-background px-3 text-sm"
          >
            {POST_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {translateCategory(c, lang)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label>{t("create.storyLabel")}</Label>
          <div className="mt-1">
            <RichEditor value={body} onChange={setBody} />
          </div>
        </div>

        <fieldset className="rounded-2xl border p-4">
          <legend className="px-2 text-sm font-semibold">
            {t("create.photosLegend")}
          </legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {images.map((img) => (
              <div key={img.key} className="space-y-1">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={img.preview}
                    alt=""
                    className="aspect-square w-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label={t("create.removePhoto")}
                    onClick={() => removeImage(img)}
                    className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-background/90"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  {img.status === "uploading" && (
                    <span className="absolute inset-0 grid place-items-center bg-background/60">
                      <Loader2 className="h-6 w-6 animate-spin" />
                    </span>
                  )}
                  {img.status === "error" && (
                    <span className="absolute bottom-1 left-1 flex items-center gap-1 rounded bg-destructive px-1.5 text-xs text-destructive-foreground">
                      <AlertCircle className="h-3 w-3" />
                      Failed
                    </span>
                  )}
                  {img.status === "done" && !img.existing && (
                    <CheckCircle2 className="absolute bottom-1 left-1 h-5 w-5 text-brand" />
                  )}
                </div>
                <Input
                  value={img.caption}
                  onChange={(e) =>
                    setImages((cur) =>
                      cur.map((c) =>
                        c.key === img.key
                          ? { ...c, caption: e.target.value }
                          : c,
                      ),
                    )
                  }
                  placeholder={t("create.captionPlaceholder")}
                  className="h-8 text-xs"
                  maxLength={200}
                />
              </div>
            ))}
            {images.length < MAX_IMAGES && (
              <label className="grid aspect-square cursor-pointer place-items-center rounded-xl border-2 border-dashed text-muted-foreground hover:border-brand hover:text-brand">
                <span className="flex flex-col items-center gap-1 text-xs font-semibold">
                  <ImagePlus className="h-6 w-6" />
                  {t("create.addPhotos")}
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    addImages(e.target.files);
                    e.target.value = "";
                  }}
                />
              </label>
            )}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            {t("create.photosHint")}
          </p>
        </fieldset>

        <fieldset className="rounded-2xl border p-4">
          <legend className="px-2 text-sm font-semibold">
            {t("create.youtubeLegend")}
          </legend>
          <div className="relative">
            <Youtube className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={yt}
              onChange={(e) => setYt(e.target.value)}
              placeholder="https://youtube.com/watch?v=… or youtu.be/…"
              className="pl-9"
              aria-invalid={ytInvalid}
            />
          </div>
          {ytInvalid && (
            <p className="mt-2 text-xs text-destructive">
              {t("create.youtubeInvalid")}
            </p>
          )}
          {ytId && (
            <div className="mt-3">
              <YouTubeEmbed id={ytId} />
            </div>
          )}
        </fieldset>

        {edit && wasPublished && (
          <label className="flex items-center gap-2.5 rounded-2xl border bg-card px-4 py-3 text-sm font-medium">
            <input
              type="checkbox"
              checked={notifyOnUpdate}
              onChange={(e) => setNotifyOnUpdate(e.target.checked)}
              className="h-4 w-4 accent-brand"
            />
            {t("create.notifyUpdate")}
          </label>
        )}

        <div className="sticky bottom-20 flex gap-3 rounded-2xl border bg-background/95 p-3 shadow-card backdrop-blur md:bottom-4">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            disabled={!!busy}
            onClick={() => save("draft")}
          >
            {busy === "draft" ? <Loader2 className="animate-spin" /> : null}
            {t("create.saveDraft")}
          </Button>
          <Button
            type="button"
            variant="brand"
            className="flex-1"
            disabled={!!busy}
            onClick={() => save("published")}
          >
            {busy === "published" ? <Loader2 className="animate-spin" /> : null}
            {t("create.publish")}
          </Button>
        </div>
      </div>
    </div>
  );
}
