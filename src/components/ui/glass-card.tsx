import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  className?: string;
  children: ReactNode;
  elevated?: boolean;
  glow?: "primary" | "ai" | "danger" | "none";
  hover?: boolean;
}

export function GlassCard({ className, children, elevated, glow = "none", hover }: GlassCardProps) {
  return (
    <div
      className={cn(
        elevated ? "glass-elevated" : "glass",
        hover && "hover-lift",
        glow === "primary" && "glow-primary",
        glow === "ai" && "glow-ai",
        className,
      )}
    >
      {children}
    </div>
  );
}
