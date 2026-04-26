import { useEffect, useState } from "react";
import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { AiBlock } from "@/components/ui/ai-block";
import { createClient } from "@/lib/supabase/client";
import { Check, X, Loader2, Download } from "lucide-react";
import { toast } from "sonner";
import { generateProcurementReport } from "@/lib/utils/reports";

export default function HrApprovals() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function fetchApprovals() {
      try {
        const { data } = await supabase
          .from("candidates")
          .select("*")
          .eq("stage", "Approval")
          .eq("status", "active");
        
        setItems(data || []);
        if (data && data.length > 0) setActive(data[0].id);
      } finally {
        setLoading(false);
      }
    }
    fetchApprovals();
  }, []);

  const current = items.find((i) => i.id === active);
  const [salary, setSalary] = useState(85000);

  const handleAction = async (newStage: string, status: string = "active") => {
    if (!current) return;
    try {
      setIsProcessing(true);
      const { error } = await supabase
        .from("candidates")
        .update({ stage: newStage, status: status })
        .eq("id", current.id);

      if (error) throw error;
      
      toast.success(newStage === "Onboarding" ? "Candidate approved!" : "Candidate rejected");

      if (newStage === "Onboarding") {
        // Generate and download procurement report
        const report = generateProcurementReport({
          candidateName: current.full_name,
          position: current.position,
          salary: salary
        });
        
        const blob = new Blob([report], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Procurement_Report_${current.full_name.replace(" ", "_")}.md`;
        a.click();
        toast.info("Procurement report generated and downloaded.");
      }
      
      // Refresh list
      const newItems = items.filter(i => i.id !== current.id);
      setItems(newItems);
      setActive(newItems.length > 0 ? newItems[0].id : null);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) return (
    <RoleLayout role="hr">
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    </RoleLayout>
  );

  if (items.length === 0) return (
    <RoleLayout role="hr">
      <PageHeader title="Approvals" description="Review evaluations and approve hires." />
      <GlassCard className="p-12 text-center">
        <div className="text-muted-foreground">No pending approvals at this time.</div>
      </GlassCard>
    </RoleLayout>
  );


  return (
    <RoleLayout role="hr">
      <PageHeader title="Approvals" description="Review evaluations and approve hires." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-3">
          <div className="px-2 pb-2 text-[11px] uppercase tracking-wider text-muted-foreground">Pending</div>
          <ul className="space-y-1">
            {items.map((i) => (
              <li key={i.id}>
                <button
                  onClick={() => { setActive(i.id); }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    active === i.id ? "bg-primary/15 text-foreground ring-1 ring-primary/30" : "hover:bg-secondary"
                  }`}
                >
                  <div>
                    <div className="font-medium">{i.full_name}</div>
                    <div className="text-[11px] text-muted-foreground">{i.position}</div>
                  </div>
                  <span className="text-sm font-semibold gradient-text">{i.score}</span>
                </button>
              </li>
            ))}
          </ul>
        </GlassCard>

        {current && (
          <GlassCard className="p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-muted-foreground">Approval request</div>
                <div className="mt-1 text-xl font-semibold">{current.full_name}</div>
                <div className="text-sm text-muted-foreground">{current.position}</div>
              </div>
              <StatusPill tone="warning">Pending decision</StatusPill>
            </div>

            <AiBlock className="mt-5" title="AI recommendation">
              Strong hire. Suggested band <b>€85,000–€95,000</b>.
              Comparable hires accepted at the upper band. Confidence: High.
            </AiBlock>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Proposed salary (€)
                </label>
                <input
                  type="number"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Start date
                </label>
                <input
                  type="date"
                  defaultValue="2025-06-01"
                  className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
              <button 
                onClick={() => handleAction("Rejected", "inactive")}
                disabled={isProcessing}
                className="inline-flex items-center gap-2 rounded-xl border border-danger/40 bg-danger/10 px-4 py-2 text-sm text-danger hover:shadow-glow-danger disabled:opacity-50"
              >
                <X className="h-4 w-4" /> {isProcessing ? "Processing..." : "Reject"}
              </button>
              <button 
                onClick={() => handleAction("Onboarding")}
                disabled={isProcessing}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-white shadow-glow-primary disabled:opacity-50"
              >
                <Check className="h-4 w-4" /> {isProcessing ? "Approving..." : "Approve & generate documents"}
              </button>
            </div>
          </GlassCard>
        )}

      </div>
    </RoleLayout>
  );
}
