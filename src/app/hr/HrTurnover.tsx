import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { AiBlock } from "@/components/ui/ai-block";
import { StatusPill } from "@/components/ui/status-pill";
import { turnoverRisk } from "@/lib/mock-data";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

export default function HrTurnover() {
  return (
    <RoleLayout role="hr">
      <PageHeader title="Turnover risk" description="AI-detected attrition signals across teams." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {turnoverRisk.map((t) => {
          const tone = t.risk >= 60 ? "danger" : t.risk >= 40 ? "warning" : "success";
          const Icon = t.trend === "up" ? TrendingUp : t.trend === "down" ? TrendingDown : Minus;
          return (
            <GlassCard key={t.team} className="p-5" hover>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm text-muted-foreground">Team</div>
                  <div className="text-lg font-semibold">{t.team}</div>
                </div>
                <StatusPill tone={tone}>
                  <Icon className="h-3 w-3" /> {t.trend}
                </StatusPill>
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className={`text-4xl font-semibold tabular-nums ${tone === "danger" ? "text-danger" : tone === "warning" ? "text-warning" : "text-success"}`}>
                  {t.risk}
                </span>
                <span className="text-xs text-muted-foreground">/ 100 risk</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full"
                  style={{
                    width: `${t.risk}%`,
                    background: tone === "danger" ? "hsl(var(--danger))" : tone === "warning" ? "hsl(var(--warning))" : "hsl(var(--success))",
                  }}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {t.drivers.map((d) => (
                  <span key={d} className="rounded-full border border-border bg-card/60 px-2 py-0.5 text-[11px] text-muted-foreground">
                    {d}
                  </span>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>

      <AiBlock className="mt-6">
        Engineering risk is rising — driven by workload and a comp gap relative to market.
        Recommend a 1:1 cadence increase and a comp review for senior IC roles.
      </AiBlock>
    </RoleLayout>
  );
}
