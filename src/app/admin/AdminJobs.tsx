import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { jobs } from "@/lib/mock-data";
import { RefreshCw, Loader2 } from "lucide-react";

export default function AdminJobs() {
  return (
    <RoleLayout role="admin">
      <PageHeader title="Job queue" description="Track async jobs and retry failed runs." />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { l: "Queued", v: jobs.filter(j => j.status === "queued").length, tone: "info" as const },
          { l: "Running", v: jobs.filter(j => j.status === "running").length, tone: "ai" as const },
          { l: "Succeeded", v: jobs.filter(j => j.status === "succeeded").length, tone: "success" as const },
          { l: "Failed", v: jobs.filter(j => j.status === "failed").length, tone: "danger" as const },
        ].map((k) => (
          <GlassCard key={k.l} className="p-5">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{k.l}</div>
            <div className="mt-2 flex items-end justify-between">
              <div className="text-3xl font-semibold">{k.v}</div>
              <StatusPill tone={k.tone}>{k.l.toLowerCase()}</StatusPill>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="mt-6 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="text-sm font-semibold">Recent jobs</div>
          <button className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-1.5 text-xs hover:bg-secondary">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Job</th>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Duration</th>
              <th className="px-4 py-3 font-medium">When</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j) => (
              <tr key={j.id} className="border-t border-border bg-card/40 hover:bg-card/80">
                <td className="px-4 py-3 font-medium">{j.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{j.id}</td>
                <td className="px-4 py-3">
                  <StatusPill
                    tone={
                      j.status === "succeeded" ? "success" :
                      j.status === "running" ? "ai" :
                      j.status === "queued" ? "info" : "danger"
                    }
                  >
                    {j.status === "running" && <Loader2 className="h-3 w-3 animate-spin" />}
                    {j.status}
                  </StatusPill>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{j.duration}</td>
                <td className="px-4 py-3 text-muted-foreground">{j.at}</td>
                <td className="px-4 py-3 text-right">
                  {j.status === "failed" ? (
                    <button className="rounded-lg border border-danger/40 bg-danger/10 px-2.5 py-1 text-xs text-danger hover:shadow-glow-danger">
                      Retry
                    </button>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </RoleLayout>
  );
}
