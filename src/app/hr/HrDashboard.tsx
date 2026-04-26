import { useEffect, useState } from "react";
import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { KpiCard } from "@/components/ui/kpi-card";
import { StatusPill } from "@/components/ui/status-pill";
import { AiBlock } from "@/components/ui/ai-block";
import { Link } from "react-router-dom";
import { Briefcase, ClipboardCheck, ShieldCheck, UserPlus, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const stages = [
  { name: "Applied", count: 142, pct: 100 },
  { name: "Screening", count: 86, pct: 60 },
  { name: "Interview", count: 41, pct: 28 },
  { name: "Evaluation", count: 22, pct: 15 },
  { name: "Approval", count: 9, pct: 6 },
  { name: "Hired", count: 5, pct: 3 },
];

export default function HrDashboard() {
  const [candidateCount, setCandidateCount] = useState(0);
  const [recentCandidates, setRecentCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch total count
        const { count } = await supabase
          .from("candidates")
          .select("*", { count: "exact", head: true });
        
        setCandidateCount(count || 0);

        // Fetch recent candidates
        const { data } = await supabase
          .from("candidates")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5);

        setRecentCandidates(data || []);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <RoleLayout role="hr">
      <PageHeader
        title="Welcome back, Sarah"
        description="Here's what's happening across your hiring pipeline today."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Active candidates" value={candidateCount.toString()} icon={Users} delta={candidateCount > 0 ? 100 : 0} />
        <KpiCard label="Open roles" value="24" icon={Briefcase} delta={2} />
        <KpiCard label="Pending evaluations" value="7" icon={ClipboardCheck} delta={-12} accent="warning" />
        <KpiCard label="Awaiting approval" value="3" icon={ShieldCheck} delta={0} accent="ai" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Pipeline funnel</div>
              <div className="text-xs text-muted-foreground">Conversion across hiring stages</div>
            </div>
          </div>
          <div className="space-y-2.5">
            {stages.map((s, i) => (
              <div key={s.name} className="flex items-center gap-3">
                <div className="w-24 shrink-0 text-xs text-muted-foreground">{s.name}</div>
                <div className="relative h-9 flex-1 overflow-hidden rounded-xl border border-border bg-background/50">
                  <div
                    className="h-full rounded-xl"
                    style={{
                      width: `${s.pct}%`,
                      background: `linear-gradient(90deg, hsl(239 84% 67% / ${0.9 - i * 0.1}), hsl(258 90% 66% / ${0.9 - i * 0.1}))`,
                      boxShadow: "0 0 24px hsl(239 84% 67% / 0.25)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-between px-3 text-xs">
                    <span className="font-medium">{s.count} candidates</span>
                    <span className="text-muted-foreground">{s.pct}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <AiBlock className="mt-6">
            Conversion from <b>Interview → Evaluation</b> dropped 8% this week. Consider revisiting interview rubrics for Engineering.
          </AiBlock>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold">Pending actions</div>
            <Link to="/hr/candidates" className="text-xs text-primary hover:underline">View all</Link>
          </div>
          <ul className="space-y-3">
            {recentCandidates.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/hr/candidates/${c.id}`}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-card/40 p-3 transition-colors hover:bg-card/80"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary text-xs font-semibold text-white">
                    {c.full_name.split(" ").map((n: string) => n[0]).join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{c.full_name}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{c.position}</div>
                  </div>
                  <StatusPill tone={c.stage === "Approval" ? "warning" : c.stage === "Evaluation" ? "info" : "default"}>
                    {c.stage}
                  </StatusPill>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            to="/hr/candidates"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary py-2 text-sm font-medium text-white shadow-glow-primary"
          >
            <UserPlus className="h-4 w-4" /> Review candidates
          </Link>
        </GlassCard>
      </div>
    </RoleLayout>
  );
}
