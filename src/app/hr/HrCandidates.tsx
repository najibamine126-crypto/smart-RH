import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { createClient } from "@/lib/supabase/client";
import { Filter, Search, Loader2 } from "lucide-react";

const stageTones: Record<string, "default" | "info" | "warning" | "success" | "danger" | "ai"> = {
  Screening: "default",
  Interview: "info",
  Evaluation: "info",
  Approval: "warning",
  Onboarding: "ai",
  Hired: "success",
  Rejected: "danger",
};

export default function HrCandidates() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stage, setStage] = useState<string>("All");
  const [query, setQuery] = useState("");
  const supabase = createClient();

  useEffect(() => {
    async function fetchCandidates() {
      try {
        const { data, error } = await supabase
          .from("candidates")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setCandidates(data || []);
      } catch (err) {
        console.error("Error fetching candidates:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchCandidates();

    // Set up real-time subscription
    const channel = supabase
      .channel("schema-db-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "candidates" },
        () => fetchCandidates()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const stages = ["All", ...Array.from(new Set(candidates.map((c) => c.stage)))];

  const filtered = candidates.filter(
    (c) =>
      (stage === "All" || c.stage === stage) &&
      (c.full_name.toLowerCase().includes(query.toLowerCase()) ||
        c.position.toLowerCase().includes(query.toLowerCase())),
  );


  return (
    <RoleLayout role="hr">
      <PageHeader title="Candidates" description="Browse and manage your hiring pipeline." />

      <GlassCard className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or position…"
              className="h-9 w-full rounded-xl border border-border bg-background/60 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            {stages.map((s) => (
              <button
                key={s}
                onClick={() => setStage(s)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  stage === s
                    ? "border-primary/50 bg-primary/15 text-primary"
                    : "border-border bg-card/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="ml-auto text-xs text-muted-foreground">{filtered.length} candidates</div>
        </div>

        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 font-medium">Candidate</th>
                  <th className="px-4 py-3 font-medium">Position</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Stage</th>
                  <th className="px-4 py-3 font-medium">AI score</th>
                  <th className="px-4 py-3 font-medium">Applied</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id} className="border-t border-border bg-card/40 transition-colors hover:bg-card/80">
                    <td className="px-4 py-3">
                      <Link to={`/hr/candidates/${c.id}`} className="flex items-center gap-3 hover:text-primary">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-primary text-xs font-semibold text-white">
                          {c.full_name.split(" ").map((n: string) => n[0]).join("")}
                        </div>
                        <div>
                          <div className="font-medium">{c.full_name}</div>
                          <div className="text-[11px] text-muted-foreground">{c.email}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{c.position}</td>
                    <td className="px-4 py-3 text-muted-foreground">{c.location || "Remote"}</td>
                    <td className="px-4 py-3">
                      <StatusPill tone={stageTones[c.stage] ?? "default"}>{c.stage}</StatusPill>
                    </td>
                    <td className="px-4 py-3">
                      <ScoreBar value={c.score} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(c.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </GlassCard>
    </RoleLayout>
  );
}

function ScoreBar({ value }: { value: number }) {
  const color = value >= 85 ? "from-success to-success" : value >= 70 ? "from-primary to-primary-glow" : "from-warning to-warning";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-secondary">
        <div className={`h-full bg-gradient-to-r ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs font-medium tabular-nums">{value}</span>
    </div>
  );
}
