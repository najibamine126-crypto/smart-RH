import { LucideIcon, TrendingDown, TrendingUp } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  delta?: number; // percentage
  hint?: string;
  accent?: "primary" | "ai" | "success" | "warning" | "danger";
}

export function KpiCard({ label, value, icon: Icon, delta, hint, accent = "primary" }: KpiCardProps) {
  const positive = (delta ?? 0) >= 0;
  return (
    <GlassCard className="p-5" hover>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight">{value}</div>
          {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
        </div>
        {Icon && (
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl border",
              accent === "primary" && "bg-primary/10 border-primary/30 text-primary",
              accent === "ai" && "bg-accent/10 border-accent/30 text-accent",
              accent === "success" && "bg-success/10 border-success/30 text-success",
              accent === "warning" && "bg-warning/10 border-warning/30 text-warning",
              accent === "danger" && "bg-danger/10 border-danger/30 text-danger",
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {delta !== undefined && (
        <div className="mt-4 flex items-center gap-1.5 text-xs">
          {positive ? (
            <TrendingUp className="h-3.5 w-3.5 text-success" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-danger" />
          )}
          <span className={positive ? "text-success" : "text-danger"}>
            {positive ? "+" : ""}{delta}%
          </span>
          <span className="text-muted-foreground">vs last week</span>
        </div>
      )}
    </GlassCard>
  );
}
