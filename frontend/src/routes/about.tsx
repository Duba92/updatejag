import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About JAG — Students helping students" },
      {
        name: "description",
        content:
          "Why JAG exists, our community guidelines, and how we treat your information.",
      },
      { property: "og:title", content: "About JAG" },
      {
        property: "og:description",
        content: "One student's experience can become another student's guide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useLang();
  return (
    <div className="prose-jag mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">{t("about.title")}</h1>
      <p className="text-lg text-muted-foreground">{t("about.intro")}</p>
      <h2 id="guidelines">{t("about.guidelines")}</h2>
      <ul>
        <li>{t("about.g1")}</li>
        <li>{t("about.g2")}</li>
        <li>{t("about.g3")}</li>
        <li>{t("about.g4")}</li>
      </ul>
      <h2 id="privacy">{t("about.privacy")}</h2>
      <p>{t("about.privacyText")}</p>
    </div>
  );
}
