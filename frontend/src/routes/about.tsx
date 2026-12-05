import { createFileRoute } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Building2,
  Compass,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Lock,
  PenLine,
  Quote,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { BackButton } from "@/components/jag/BackButton";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About JAG — Jatani Ali History & Students Association" },
      {
        name: "description",
        content:
          "The complete history, educational advice, and leadership model of Major Jatani Ali Tandhu for members of JAG Students Association.",
      },
      { property: "og:title", content: "About JAG — History of Jatani Ali" },
      {
        property: "og:description",
        content:
          "Learn the full story of Major Jatani Ali Tandhu and his call to educate our children: Ilmaan teessani barsiifadhaa!",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useLang();

  const facts = [
    { label: t("about.factOriginLabel"), value: t("about.factOriginValue") },
    { label: t("about.factEraLabel"), value: t("about.factEraValue") },
    { label: t("about.factEduLabel"), value: t("about.factEduValue") },
    { label: t("about.factRoleLabel"), value: t("about.factRoleValue") },
  ];

  const timeline = [
    {
      period: t("about.stage1Period"),
      title: t("about.stage1Title"),
      body: t("about.stage1Body"),
    },
    {
      period: t("about.stage2Period"),
      title: t("about.stage2Title"),
      body: t("about.stage2Body"),
    },
    {
      period: t("about.stage3Period"),
      title: t("about.stage3Title"),
      body: t("about.stage3Body"),
    },
    {
      period: t("about.stage4Period"),
      title: t("about.stage4Title"),
      body: t("about.stage4Body"),
    },
    {
      period: t("about.stage5Period"),
      title: t("about.stage5Title"),
      body: t("about.stage5Body"),
    },
  ];

  const pillars = [
    {
      icon: GraduationCap,
      title: t("about.pillar1Title"),
      desc: t("about.pillar1Desc"),
    },
    {
      icon: Building2,
      title: t("about.pillar2Title"),
      desc: t("about.pillar2Desc"),
    },
    {
      icon: Landmark,
      title: t("about.pillar3Title"),
      desc: t("about.pillar3Desc"),
    },
  ];

  const memberModel = [
    {
      icon: Award,
      title: t("about.model1Title"),
      desc: t("about.model1Desc"),
    },
    {
      icon: Users,
      title: t("about.model2Title"),
      desc: t("about.model2Desc"),
    },
    {
      icon: HeartHandshake,
      title: t("about.model3Title"),
      desc: t("about.model3Desc"),
    },
    {
      icon: Compass,
      title: t("about.model4Title"),
      desc: t("about.model4Desc"),
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 md:py-16">
      <BackButton fallbackTo="/" className="-mb-6" />
      <header className="grid gap-8 md:grid-cols-[minmax(0,1fr)_280px] md:items-center">
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand">
            {t("about.eyebrow")}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t("about.title")}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("about.intro")}
          </p>
        </div>

        <figure className="mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border bg-card p-2 shadow-card">
          <img
            src="/assets/duba/Commemorative_Portrait_of_Kumaalaa_Jaatanii_Alii_Tandhuu_6c5c5401.png"
            alt={t("about.portraitAlt")}
            className="h-auto w-full rounded-xl object-contain"
          />
        </figure>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="rounded-xl border bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {fact.label}
            </p>
            <p className="mt-1 text-sm font-bold text-foreground">
              {fact.value}
            </p>
          </div>
        ))}
      </div>

      <blockquote className="rounded-xl border border-brand/25 bg-accent/50 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <Quote className="mt-1 h-6 w-6 shrink-0 text-brand" />
          <div className="space-y-2.5">
            <p className="font-display text-xl font-bold text-foreground sm:text-2xl">
              {t("about.quote")}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {t("about.quoteContext")}
            </p>
            <footer className="text-sm font-semibold text-brand">
              — {t("about.quoteAttribution")}
            </footer>
          </div>
        </div>
      </blockquote>

      <section className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-brand">
            <BookOpen className="h-5 w-5" />
            <h2 className="text-2xl font-bold text-foreground">
              {t("about.historyTitle")}
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            {t("about.historyLead")}
          </p>
        </div>

        <div className="relative space-y-6 border-l-2 border-brand/30 pl-6">
          {timeline.map((item) => (
            <article
              key={item.title}
              className="relative rounded-xl border bg-card p-5 shadow-card"
            >
              <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-background bg-brand" />
              <p className="text-xs font-bold uppercase tracking-wider text-brand">
                {item.period}
              </p>
              <h3 className="mt-1 text-lg font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-brand">
            <GraduationCap className="h-5 w-5" />
            <h2 className="text-2xl font-bold text-foreground">
              {t("about.adviceTitle")}
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            {t("about.adviceIntro")}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col rounded-xl border bg-card p-5 shadow-card"
            >
              <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-accent text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-brand">
            <Compass className="h-5 w-5" />
            <h2 className="text-2xl font-bold text-foreground">
              {t("about.modelTitle")}
            </h2>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            {t("about.modelLead")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {memberModel.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border bg-card p-5 shadow-card"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent text-brand">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-foreground">{title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border bg-banner p-6 text-banner-foreground sm:p-7">
          <div className="flex items-start gap-3">
            <Sprout className="mt-0.5 h-6 w-6 shrink-0" />
            <div className="space-y-2">
              <h3 className="text-lg font-bold">
                {t("about.jagConnectionTitle")}
              </h3>
              <p className="text-sm leading-relaxed text-banner-foreground/90 sm:text-base">
                {t("about.jagConnectionBody")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6 border-t pt-8">
        <div id="guidelines" className="rounded-xl border bg-card p-6 sm:p-8">
          <div className="mb-3 flex items-center gap-2 text-brand">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-xl font-bold text-foreground">
              {t("about.guidelines")}
            </h2>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>{t("about.g1")}</li>
            <li>{t("about.g2")}</li>
            <li>{t("about.g3")}</li>
            <li>{t("about.g4")}</li>
          </ul>

          <div className="mt-6 border-t pt-6">
            <h3 className="text-lg font-bold text-foreground">
              {t("how.title")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("about.howLead")}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {(
                [
                  { i: PenLine, tk: "how.step1.t", dk: "how.step1.d" },
                  { i: BookOpen, tk: "how.step2.t", dk: "how.step2.d" },
                  { i: HeartHandshake, tk: "how.step3.t", dk: "how.step3.d" },
                  { i: Sprout, tk: "how.step4.t", dk: "how.step4.d" },
                ] as const
              ).map(({ i: Icon, tk, dk }, n) => (
                <div
                  key={tk}
                  className="flex items-start gap-3 rounded-xl border bg-background p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                      {t("how.step")} {n + 1}
                    </p>
                    <p className="font-display text-base font-bold leading-snug text-foreground">
                      {t(tk)}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {t(dk)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="privacy" className="rounded-xl border bg-card p-6 sm:p-8">
          <div className="mb-3 flex items-center gap-2 text-brand">
            <Lock className="h-5 w-5" />
            <h2 className="text-xl font-bold text-foreground">
              {t("about.privacy")}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("about.privacyLead")}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              {
                title: t("about.privacySec1Title"),
                body: t("about.privacySec1Body"),
              },
              {
                title: t("about.privacySec2Title"),
                body: t("about.privacySec2Body"),
              },
              {
                title: t("about.privacySec3Title"),
                body: t("about.privacySec3Body"),
              },
              {
                title: t("about.privacySec4Title"),
                body: t("about.privacySec4Body"),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border bg-background p-4"
              >
                <h3 className="text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
