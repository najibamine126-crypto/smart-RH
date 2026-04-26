import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type Tone = "default" | "success" | "warning" | "danger" | "info" | "ai";

const tones: Record<Tone, string> = {
  default: "bg-secondary/60 text-foreground border-border",
  success: "bg-success/10 text-success border-success/30",
  warning: "bg-warning/10 text-warning border-warning/30",
  danger: "bg-danger/10 text-danger border-danger/30",
  info: "bg-primary/10 text-primary border-primary/30",
  ai: "bg-gradient-ai/10 text-accent border-accent/30",
};

export function StatusPill({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
