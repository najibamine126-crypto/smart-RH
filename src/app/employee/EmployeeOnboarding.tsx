import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { onboardingChecklist } from "@/lib/mock-data";
import { Check } from "lucide-react";

export default function EmployeeOnboarding() {
  const done = onboardingChecklist.filter((i) => i.done).length;
  const pct = Math.round((done / onboardingChecklist.length) * 100);

  return (
    <RoleLayout role="employee">
      <PageHeader title="My onboarding" description="Track your first-week progress." />

      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground">Progress</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl font-semibold gradient-text tabular-nums">{pct}%</span>
              <span className="text-xs text-muted-foreground">{done} of {onboardingChecklist.length} tasks</span>
            </div>
          </div>
          <StatusPill tone="ai">In progress</StatusPill>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
          <div className="h-full bg-gradient-primary" style={{ width: `${pct}%` }} />
        </div>
      </GlassCard>

      <GlassCard className="mt-4 p-6">
        <div className="text-sm font-semibold">Checklist</div>
        <ul className="mt-4 space-y-2">
          {onboardingChecklist.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-xl border border-border bg-background/40 px-3 py-2.5"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                  item.done ? "border-success/40 bg-success/15 text-success" : "border-border bg-background/60 text-muted-foreground"
                }`}
              >
                {item.done && <Check className="h-3 w-3" />}
              </span>
              <span className={`text-sm ${item.done ? "text-muted-foreground line-through" : ""}`}>{item.title}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </RoleLayout>
  );
}
