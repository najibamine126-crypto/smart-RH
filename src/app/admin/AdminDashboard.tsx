import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { KpiCard } from "@/components/ui/kpi-card";
import { StatusPill } from "@/components/ui/status-pill";
import { AiBlock } from "@/components/ui/ai-block";
import { Activity, Cpu, Database, ScrollText, Users, Workflow, Zap } from "lucide-react";
import { events } from "@/lib/mock-data";

export default function AdminDashboard() {
  return (
    <RoleLayout role="admin">
      <PageHeader
        title="System overview"
        description="Live health and recent activity across the SmartHR platform."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active users" value="1,284" icon={Users} delta={4.2} hint="across all roles" />
        <KpiCard label="Jobs / hour" value="312" icon={Workflow} delta={-1.4} accent="ai" />
        <KpiCard label="API latency p95" value="184ms" icon={Zap} delta={-8} accent="success" />
        <KpiCard label="Errors (24h)" value="3" icon={Activity} delta={-50} accent="success" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">System health</div>
              <div className="text-xs text-muted-foreground">Past 24 hours</div>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="h-2 w-2 rounded-full bg-success shadow-[0_0_8px_hsl(var(--success))]" />
              <span className="text-success">All services operational</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "API gateway", icon: Zap, val: "100%" },
              { label: "Database", icon: Database, val: "99.98%" },
              { label: "AI workers", icon: Cpu, val: "100%" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="rounded-2xl border border-border bg-card/60 p-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon className="h-3.5 w-3.5" /> {s.label}
                  </div>
                  <div className="mt-2 text-xl font-semibold">{s.val}</div>
                  <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-[97%] bg-gradient-primary" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6">
            <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Throughput
            </div>
            <div className="flex h-32 items-end gap-1.5">
              {[40, 55, 32, 70, 60, 90, 75, 65, 88, 72, 58, 80, 92, 70, 55, 68, 84, 76, 60, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-primary/30 to-primary-glow/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <ScrollText className="h-4 w-4 text-muted-foreground" />
            <div className="text-sm font-semibold">Recent events</div>
          </div>
          <ul className="space-y-3">
            {events.slice(0, 6).map((e) => (
              <li key={e.id} className="flex items-start gap-3">
                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shadow-glow-primary" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm">
                    <span className="font-medium">{e.type}</span>
                    <span className="text-muted-foreground"> · {e.subject}</span>
                  </div>
                  <div className="text-[11px] text-muted-foreground">{e.actor} · {e.at}</div>
                </div>
                <StatusPill
                  tone={
                    e.level === "danger" ? "danger" : e.level === "warn" ? "warning" : e.level === "success" ? "success" : "info"
                  }
                >
                  {e.level}
                </StatusPill>
              </li>
            ))}
          </ul>

          <AiBlock className="mt-5">
            Job queue is healthy. The turnover risk model flagged Engineering — recommend HR review.
          </AiBlock>
        </GlassCard>
      </div>
    </RoleLayout>
  );
}
