import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { talentMatrix } from "@/lib/mock-data";

const labels = [
  ["Risk", "Inconsistent", "Rough Diamond"],
  ["Effective", "Core Player", "High Potential"],
  ["Trusted Pro", "High Performer", "Star ★"],
];

export default function HrTalent() {
  return (
    <RoleLayout role="hr">
      <PageHeader title="Talent matrix" description="9-box view: performance vs potential." />

      <GlassCard className="p-6">
        <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
          <div>← Performance →</div>
          <div>↑ Potential ↑</div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[3, 2, 1].map((row) =>
            [1, 2, 3].map((col) => {
              const tone =
                row + col >= 5 ? "from-success/20 to-success/5 border-success/30"
                  : row + col >= 4 ? "from-primary/20 to-primary/5 border-primary/30"
                  : row + col >= 3 ? "from-warning/15 to-warning/5 border-warning/30"
                  : "from-danger/15 to-danger/5 border-danger/30";
              const people = talentMatrix.filter((p) => p.perf === col && p.pot === row);
              return (
                <div
                  key={`${row}-${col}`}
                  className={`relative aspect-[5/4] rounded-2xl border bg-gradient-to-br ${tone} p-4`}
                >
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {labels[row - 1][col - 1]}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {people.map((p) => (
                      <div
                        key={p.id}
                        title={`${p.name} · ${p.role}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-[10px] font-semibold text-white shadow-glow-primary"
                      >
                        {p.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                    ))}
                  </div>
                  <div className="absolute bottom-3 right-3 text-xs font-semibold text-muted-foreground tabular-nums">
                    {people.length}
                  </div>
                </div>
              );
            }),
          )}
        </div>
      </GlassCard>
    </RoleLayout>
  );
}
