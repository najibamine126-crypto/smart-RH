import { Sparkles } from "lucide-react";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AiBlock({
  title = "AI Insight",
  children,
  className,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-accent/30 bg-gradient-to-br from-primary-glow/10 via-transparent to-accent/10 p-4",
        className,
      )}
    >
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-ai text-white shadow-glow-ai">
          <Sparkles className="h-3.5 w-3.5" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider gradient-text-ai">
          {title}
        </span>
      </div>
      <div className="text-sm text-foreground/90">{children}</div>
    </div>
  );
}
