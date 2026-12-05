import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  ExternalLink,
  HeartHandshake,
  PenLine,
  PlayCircle,
  Sprout,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostCard, PostCardSkeleton } from "@/components/jag/PostCard";
import { YouTubeEmbed } from "@/components/jag/YouTubeEmbed";
import { postsQuery } from "@/lib/posts";
import { POST_CATEGORIES } from "@/lib/constants";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { getPublicBanners, getPublicDonationInfo } from "@/lib/app.functions";
import { translateCategory, useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import hero from "@/assets/jag-students-banner.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JAG Students Association — Your Experience Can Guide Someone" },
      {
        name: "description",
        content:
          "Muuxannoo dhugaa, qajeelfama, suuraa fi viidiyoo barattoota Yuunivarsiitii Haramayaa.",
      },
      {
        property: "og:title",
        content: "JAG — Muuxannoon Kee Nama Tokkoof Qajeelfama Ta'a",
      },
      {
        property: "og:description",
        content:
          "Muuxannoo dhugaa barattoota yuunivarsiitii, dhaloota itti aanuuf qoodaman.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Section({
  title,
  link,
  children,
}: {
  title: string;
  link?: boolean;
  children: React.ReactNode;
}) {
  const { t } = useLang();
  return (
    <section className="mx-auto mt-10 max-w-6xl px-4 md:mt-16">
      <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 md:mb-6">
        <h2 className="min-w-0 text-xl font-bold md:text-3xl">{title}</h2>
        {link && (
          <Link
            to="/explore"
            search={{ q: "", tab: "all", sort: "latest" }}
            className="flex shrink-0 items-center gap-1 text-sm font-semibold text-brand"
          >
            {t("section.seeAll")} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Index() {
  const { t, lang } = useLang();
  const { user, ready } = useAuth();
  const [donateOpen, setDonateOpen] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);
  const loadDonationInfo = useServerFn(getPublicDonationInfo);
  const loadPublicBanners = useServerFn(getPublicBanners);

  const { data: bannerData } = useQuery({
    queryKey: ["public-banners"],
    queryFn: () => loadPublicBanners(),
    staleTime: 30_000,
  });

  const bannerSlides =
    bannerData?.banners && bannerData.banners.length > 0
      ? bannerData.banners
      : [
          {
            id: "default-hero",
            imageUrl: hero,
            caption: "Haramaya University students together on campus",
            position: 0,
          },
        ];
  const slideCount = bannerSlides.length;
  const activeSlideIndex = slideCount > 0 ? bannerIndex % slideCount : 0;
  const bannerIntervalMs = Math.max(2, bannerData?.intervalSeconds ?? 5) * 1000;

  useEffect(() => {
    if (slideCount <= 1 || bannerPaused) return;
    const timer = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % slideCount);
    }, bannerIntervalMs);
    return () => window.clearInterval(timer);
  }, [slideCount, bannerPaused, bannerIntervalMs]);

  const { data: donationInfo, isLoading: donationLoading } = useQuery({
    queryKey: ["public-donation-info"],
    queryFn: () => loadDonationInfo(),
    enabled: donateOpen,
  });

  const { data: posts, isLoading } = useQuery(postsQuery({ limit: 30 }));
  const { data: stats } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const [p, s] = await Promise.all([
        supabase
          .from("posts")
          .select("id", { count: "exact", head: true })
          .eq("status", "published"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
      ]);
      return { posts: p.count ?? 0, students: s.count ?? 0 };
    },
  });
  const featured = posts?.filter((p) => p.featured) ?? [];
  const latest = posts?.slice(0, 6) ?? [];
  const videos = posts?.filter((p) => p.youtube_id).slice(0, 2) ?? [];
  const trending = [...(posts ?? [])]
    .sort(
      (a, b) =>
        b.view_count + b.likeCount * 5 - (a.view_count + a.likeCount * 5),
    )
    .slice(0, 5);

  return (
    <div>
      <section className="overflow-hidden bg-banner text-banner-foreground">
        <div
          className="group relative h-[260px] w-full overflow-hidden sm:h-[330px] md:h-[390px] lg:h-[430px]"
          onMouseEnter={() => setBannerPaused(true)}
          onMouseLeave={() => setBannerPaused(false)}
        >
          {bannerSlides.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.caption || `JAG banner ${idx + 1}`}
              fetchPriority={idx === 0 ? "high" : undefined}
              className={cn(
                "absolute inset-0 h-full w-full object-cover object-[center_30%] transition-opacity duration-700 ease-in-out md:object-[center_34%]",
                idx === activeSlideIndex
                  ? "opacity-100"
                  : "pointer-events-none opacity-0",
              )}
            />
          ))}
          <div className="banner-scrim pointer-events-none absolute inset-0 z-10" />
          {slideCount > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous banner"
                onClick={() =>
                  setBannerIndex((prev) => (prev - 1 + slideCount) % slideCount)
                }
                className="absolute left-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-background/60 text-foreground opacity-80 backdrop-blur-sm transition hover:bg-background/85 group-hover:opacity-100 sm:opacity-0"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next banner"
                onClick={() =>
                  setBannerIndex((prev) => (prev + 1) % slideCount)
                }
                className="absolute right-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-background/60 text-foreground opacity-80 backdrop-blur-sm transition hover:bg-background/85 group-hover:opacity-100 sm:opacity-0"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-background/50 px-2.5 py-1 backdrop-blur-sm">
                {bannerSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Show banner ${idx + 1}`}
                    onClick={() => setBannerIndex(idx)}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      idx === activeSlideIndex
                        ? "w-5 bg-primary-foreground"
                        : "w-2 bg-primary-foreground/50 hover:bg-primary-foreground/80",
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-2 sm:px-6 md:pb-12 md:pt-4">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-end md:gap-10 animate-rise">
            <div className="min-w-0">
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                {t("brand.heroTitle")}
              </h1>
              <p className="mt-3 max-w-xl font-display text-xl font-semibold leading-snug md:text-2xl">
                {t("hero.tagline")}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-banner-foreground/85 md:text-base">
                {t("hero.desc")}
              </p>
            </div>
            <div className="min-w-0">
              <div className="grid min-w-0 gap-2 sm:max-w-sm md:ml-auto md:w-full">
                <Button
                  variant="hero"
                  size="lg"
                  className="h-11 rounded-md"
                  asChild
                >
                  <Link to="/experiences">
                    {t("hero.explore")} <ArrowRight />
                  </Link>
                </Button>
                <Button
                  variant="brand"
                  size="lg"
                  className="h-11 rounded-md"
                  asChild
                >
                  <Link to="/create">{t("hero.share")}</Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="h-11 rounded-md border-banner-foreground/40 bg-banner/30 text-banner-foreground hover:bg-banner-foreground/15 hover:text-banner-foreground"
                  onClick={() => setDonateOpen(true)}
                >
                  <CreditCard /> {t("hero.donate")}
                </Button>
                {ready && !user && (
                  <Link
                    to="/auth"
                    className="justify-self-center py-2 text-sm font-semibold underline underline-offset-4"
                  >
                    {t("hero.join")}
                  </Link>
                )}
              </div>
              <div className="mt-4 grid max-w-sm grid-cols-2 gap-4 border-t border-banner-foreground/25 pt-4 text-xs md:ml-auto md:w-full">
                <div className="min-w-0">
                  <p className="font-display text-2xl font-bold">
                    {stats?.posts ?? "—"}
                  </p>
                  <p className="text-banner-foreground/80">
                    {t("stats.posts")}
                  </p>
                </div>
                <div className="min-w-0">
                  <p className="font-display text-2xl font-bold">
                    {stats?.students ?? "—"}
                  </p>
                  <p className="text-banner-foreground/80">
                    {t("stats.students")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {donateOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/70 p-4 backdrop-blur-sm"
          onClick={() => setDonateOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border bg-card p-6 text-card-foreground shadow-lift sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                  <CreditCard className="h-5 w-5" />
                </span>
                <div>
                  <h2
                    id="donate-modal-title"
                    className="text-lg font-extrabold"
                  >
                    {t("donate.title")}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {t("donate.subtitle")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={t("donate.close")}
                onClick={() => setDonateOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              {donationLoading ? (
                <div className="h-36 animate-pulse rounded-2xl bg-muted" />
              ) : !donationInfo ? (
                <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
                  {t("donate.notConfigured")}
                </p>
              ) : (
                <div className="space-y-4">
                  {donationInfo.paymentMethods.length > 0 ? (
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-muted-foreground">
                        {t("donate.account")}
                      </p>
                      {donationInfo.paymentMethods.map((method, idx) => (
                        <div
                          key={`${method.methodName}-${method.accountNumber}-${idx}`}
                          className="rounded-2xl border bg-background p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-xs font-bold uppercase tracking-wide text-brand">
                                {method.methodName}
                              </p>
                              <p className="mt-1 select-all break-all text-sm font-bold">
                                {method.accountNumber}
                              </p>
                              {method.accountHolder && (
                                <p className="mt-0.5 text-xs text-muted-foreground">
                                  {method.accountHolder}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={async () => {
                                await navigator.clipboard.writeText(
                                  method.accountNumber,
                                );
                                toast.success(t("donate.copied"));
                              }}
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold text-brand hover:bg-secondary"
                            >
                              <Copy className="h-3.5 w-3.5" />
                              {t("donate.copyAccount")}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-2xl border bg-background p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-muted-foreground">
                          {t("donate.account")}
                        </p>
                        <button
                          type="button"
                          onClick={async () => {
                            await navigator.clipboard.writeText(
                              donationInfo.paymentAccountInfo ?? "",
                            );
                            toast.success(t("donate.copied"));
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          {t("donate.copyAccount")}
                        </button>
                      </div>
                      <p className="mt-1 select-all whitespace-pre-wrap text-sm font-bold">
                        {donationInfo.paymentAccountInfo}
                      </p>
                    </div>
                  )}

                  <div className="rounded-2xl bg-secondary p-4 text-xs text-muted-foreground">
                    <p>{t("donate.telegramHint")}</p>
                    {donationInfo.botUsername && (
                      <a
                        href={`https://t.me/${donationInfo.botUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-bold text-brand hover:underline"
                      >
                        {t("donate.openBot")} (@{donationInfo.botUsername})
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDonateOpen(false)}
              >
                {t("donate.close")}
              </Button>
            </div>
          </div>
        </div>
      )}

      {featured.length > 0 && (
        <Section title={t("section.featured")} link>
          <div className="grid gap-6 md:grid-cols-2">
            {featured.slice(0, 2).map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </Section>
      )}

      <Section title={t("section.latest")} link>
        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <PostCardSkeleton key={i} />
              ))
            : latest.map((p) => <PostCard key={p.id} post={p} />)}
        </div>
        {!isLoading && !latest.length && (
          <p className="rounded-3xl border border-dashed p-10 text-center text-muted-foreground">
            {t("empty.posts")}
          </p>
        )}
      </Section>

      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="rounded-[2rem] bg-secondary p-6 md:p-12">
          <h2 className="text-2xl font-bold md:text-3xl">{t("how.title")}</h2>
          <div className="mt-6 grid grid-cols-2 gap-5 md:mt-8 lg:grid-cols-4">
            {(
              [
                { i: PenLine, tk: "how.step1.t", dk: "how.step1.d" },
                { i: BookOpen, tk: "how.step2.t", dk: "how.step2.d" },
                { i: HeartHandshake, tk: "how.step3.t", dk: "how.step3.d" },
                { i: Sprout, tk: "how.step4.t", dk: "how.step4.d" },
              ] as const
            ).map(({ i: Icon, tk, dk }, n) => (
              <div key={tk}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-bold text-brand">
                  {t("how.step")} {n + 1}
                </p>
                <p className="font-display text-base font-bold leading-snug md:text-lg">
                  {t(tk)}
                </p>
                <p className="mt-1 hidden text-sm text-muted-foreground sm:block">
                  {t(dk)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {videos[0]?.youtube_id && (
        <Section title={t("section.watch")}>
          <div className="max-w-3xl">
            <YouTubeEmbed id={videos[0].youtube_id} title={videos[0].title} />
            <Link
              to="/posts/$id"
              params={{ id: videos[0].id }}
              className="mt-2 block font-semibold hover:text-brand"
            >
              {videos[0].title}
            </Link>
          </div>
        </Section>
      )}

      {trending.length > 0 && (
        <Section title={t("section.trending")}>
          <ol className="divide-y rounded-3xl border bg-card">
            {trending.map((p, i) => (
              <li key={p.id}>
                <Link
                  to="/posts/$id"
                  params={{ id: p.id }}
                  className="flex items-center gap-4 p-4 hover:bg-secondary"
                >
                  <span className="font-display text-2xl font-extrabold text-brand/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-semibold">{p.title}</span>
                  <span className="hidden text-xs text-muted-foreground sm:block">
                    {translateCategory(p.category, lang)}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Section title={t("section.categories")}>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {POST_CATEGORIES.map((c) => (
            <Link
              key={c}
              to="/experiences"
              search={{ category: c }}
              className="shrink-0 rounded-full border bg-card px-4 py-2.5 text-sm font-medium hover:border-brand hover:text-brand"
            >
              {translateCategory(c, lang)}
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
