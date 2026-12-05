import { useCanGoBack, useNavigate, useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function BackButton({
  fallbackTo = "/",
  label,
  className,
}: {
  fallbackTo?: "/" | "/admin";
  label?: string;
  className?: string;
}) {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const navigate = useNavigate();
  const { t } = useLang();

  const handleBack = () => {
    if (
      canGoBack &&
      typeof window !== "undefined" &&
      window.history.length > 1
    ) {
      router.history.back();
    } else {
      void navigate({ to: fallbackTo });
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleBack}
      className={cn(
        "-ml-2 mb-3 gap-1.5 px-2.5 text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      <ArrowLeft className="h-4 w-4" />
      <span>{label ?? t("nav.back")}</span>
    </Button>
  );
}
