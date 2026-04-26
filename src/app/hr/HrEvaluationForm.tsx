import { useEffect, useState, useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { AiBlock } from "@/components/ui/ai-block";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Send, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";

const criteria = [
  { id: "tech", label: "Technical depth", weight: 0.3, ai: 9 },
  { id: "exp", label: "Relevant experience", weight: 0.25, ai: 8 },
  { id: "comm", label: "Communication", weight: 0.2, ai: 8 },
  { id: "culture", label: "Culture & values", weight: 0.15, ai: 9 },
  { id: "growth", label: "Growth potential", weight: 0.1, ai: 8 },
];

export default function HrEvaluationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const supabase = createClient();

  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(criteria.map((c) => [c.id, 7])),
  );
  const [notes, setNotes] = useState("");

  useEffect(() => {
    async function fetchCandidate() {
      const { data } = await supabase
        .from("candidates")
        .select("*")
        .eq("id", id)
        .single();
      
      setCandidate(data);
      setLoading(false);
    }
    fetchCandidate();
  }, [id]);

  const total = useMemo(
    () => Math.round(criteria.reduce((acc, c) => acc + (scores[c.id] ?? 0) * c.weight * 10, 0)),
    [scores],
  );

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      const { error } = await supabase
        .from("candidates")
        .update({
          score: total,
          stage: "Approval",
          status: "active"
        })
        .eq("id", id);

      if (error) throw error;
      toast.success("Evaluation submitted and approval requested!");
      navigate("/hr/approvals");
    } catch (err: any) {
      toast.error(err.message || "Failed to submit evaluation");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return (
    <RoleLayout role="hr">
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    </RoleLayout>
  );

  if (!candidate) return null;


  return (
    <RoleLayout role="hr">
      <Link to={`/hr/candidates/${candidate.id}`} className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to candidate
      </Link>

      <PageHeader
        title={`Evaluating ${candidate.full_name}`}
        description={`${candidate.position} · structured scoring with AI suggestions`}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-6 lg:col-span-2">
          <div className="space-y-5">
            {criteria.map((c) => (
              <div key={c.id} className="rounded-2xl border border-border bg-background/40 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{c.label}</div>
                    <div className="text-[11px] text-muted-foreground">Weight {(c.weight * 100).toFixed(0)}%</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[11px] text-accent">
                      <Sparkles className="h-3 w-3" /> AI suggests {c.ai}
                    </span>
                    <span className="text-xl font-semibold tabular-nums">{scores[c.id]}</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={scores[c.id]}
                  onChange={(e) => setScores({ ...scores, [c.id]: Number(e.target.value) })}
                  className="w-full accent-[hsl(var(--primary))]"
                />
              </div>
            ))}

            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                placeholder="Add structured feedback…"
                className="w-full resize-none rounded-2xl border border-border bg-background/60 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <div className="flex justify-end gap-2">
              <Link
                to={`/hr/candidates/${candidate.id}`}
                className="rounded-xl border border-border px-4 py-2 text-sm hover:bg-secondary"
              >
                Cancel
              </Link>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-white shadow-glow-primary disabled:opacity-50"
              >
                {isSubmitting ? "Submitting..." : "Submit & request approval"} <Send className="h-4 w-4" />
              </button>
            </div>

          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Auto score</div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-5xl font-semibold gradient-text tabular-nums">{total}</span>
            <span className="text-sm text-muted-foreground">/ 100</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
            <div className="h-full bg-gradient-primary" style={{ width: `${total}%` }} />
          </div>
          <AiBlock className="mt-5">
            Based on the CV and chatbot transcript, AI recommends a <b>strong hire</b>.
            Suggested salary band: €88–95k. Risk factors: none flagged.
          </AiBlock>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-background/40 p-3 text-center">
              <div className="text-[11px] text-muted-foreground">Decision</div>
              <div className="mt-1 text-sm font-medium text-success">Hire</div>
            </div>
            <div className="rounded-2xl border border-border bg-background/40 p-3 text-center">
              <div className="text-[11px] text-muted-foreground">Confidence</div>
              <div className="mt-1 text-sm font-medium gradient-text-ai">High</div>
            </div>
          </div>
        </GlassCard>
      </div>
    </RoleLayout>
  );
}
