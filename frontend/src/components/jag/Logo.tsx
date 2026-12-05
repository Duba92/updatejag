import { Link } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import logoUrl from "@/assets/jag-logo.jpg";
export const ORG_NAME = "Jatani Ali Generation (JAG) Students Association";

export function Logo({
  className,
  inverted,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const { t } = useLang();
  return (
    <Link
      to="/"
      className={cn("inline-flex min-w-0 items-center gap-2.5", className)}
      aria-label="JAG home"
    >
      <img
        src={logoUrl}
        alt="JAG Students Association logo"
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-background"
      />
      <span
        className={cn(
          "truncate font-display text-xl font-extrabold leading-tight",
          inverted ? "text-primary-foreground" : "text-primary",
        )}
      >
        {t("brand.short")}
      </span>
    </Link>
  );
}
