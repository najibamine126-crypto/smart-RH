import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { onboardingChecklist } from "@/lib/mock-data";
import { Check } from "lucide-react";

const employees = [
  { id: "p-1", name: "Priya Nair", role: "QA Lead", progress: 85 },
  { id: "p-2", name: "Lucas Bianchi", role: "HR Manager", progress: 40 },
  { id: "p-3", name: "Emma Schultz", role: "Engineer", progress: 12 },
];

export default function HrOnboarding() {
  return (
    <RoleLayout role="hr">
      <PageHeader title="Onboarding" description="Track new hires through their first 90 days." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-1">
          {employees.map((e) => (
            <GlassCard key={e.id} className="p-4" hover>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary text-xs font-semibold text-white">
                    {e.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{e.name}</div>
                    <div className="text-[11px] text-muted-foreground">{e.role}</div>
                  </div>
                </div>
                <span className="text-sm font-semibold tabular-nums">{e.progress}%</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div className="h-full bg-gradient-primary" style={{ width: `${e.progress}%` }} />
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Priya Nair · Onboarding</div>
              <div className="text-xs text-muted-foreground">QA Lead · started Apr 21</div>
            </div>
            <StatusPill tone="ai">In progress</StatusPill>
          </div>

          <ul className="mt-5 space-y-2">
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
                <span className={`text-sm ${item.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{item.title}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>
    </RoleLayout>
  );
}
