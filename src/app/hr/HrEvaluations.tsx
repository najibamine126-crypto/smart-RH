import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";

export default function HrEvaluations() {
  const items = [
    { id: "ev-1", who: "Aria Chen", role: "Senior Frontend Engineer", score: 87, status: "Submitted" },
    { id: "ev-2", who: "Marcus Okafor", role: "Product Designer", score: 92, status: "Approved" },
    { id: "ev-3", who: "Sophie Laurent", role: "Data Scientist", score: 78, status: "Draft" },
    { id: "ev-4", who: "Yuki Tanaka", role: "Senior Frontend Engineer", score: 84, status: "Submitted" },
  ];
  return (
    <RoleLayout role="hr">
      <PageHeader title="Evaluations" description="Recent candidate evaluations." />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {items.map((e) => (
          <GlassCard key={e.id} className="p-5" hover>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{e.who}</div>
                <div className="text-xs text-muted-foreground">{e.role}</div>
              </div>
              <div className="text-2xl font-semibold gradient-text">{e.score}</div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-gradient-primary" style={{ width: `${e.score}%` }} />
            </div>
            <div className="mt-3 text-xs text-muted-foreground">Status · <span className="text-foreground">{e.status}</span></div>
          </GlassCard>
        ))}
      </div>
    </RoleLayout>
  );
}
