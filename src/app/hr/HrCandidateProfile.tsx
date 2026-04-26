import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { AiBlock } from "@/components/ui/ai-block";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, ClipboardCheck, FileText, Mail, MapPin, Phone, Send, ShieldCheck, Sparkles, Loader2 } from "lucide-react";

const tabs = ["CV", "AI Analysis", "Chatbot", "Evaluation"] as const;
type Tab = typeof tabs[number];

export default function HrCandidateProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("CV");
  const supabase = createClient();

  useEffect(() => {
    async function fetchCandidate() {
      try {
        const { data, error } = await supabase
          .from("candidates")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setCandidate(data);
      } catch (err) {
        console.error("Error fetching candidate:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCandidate();
  }, [id]);

  if (loading) {
    return (
      <RoleLayout role="hr">
        <div className="flex h-screen items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </RoleLayout>
    );
  }

  if (!candidate) {
    return (
      <RoleLayout role="hr">
        <div className="p-6 text-center">
          <h2 className="text-xl font-semibold">Candidate not found</h2>
          <Link to="/hr/candidates" className="text-primary hover:underline">Return to list</Link>
        </div>
      </RoleLayout>
    );
  }


  return (
    <RoleLayout role="hr">
      <Link to="/hr/candidates" className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to candidates
      </Link>

      <PageHeader
        title={candidate.full_name}
        description={`${candidate.position} · Applied ${new Date(candidate.created_at).toLocaleDateString()}`}
        actions={
          <>
            <button
              onClick={() => navigate(`/hr/evaluations/new/${candidate.id}`)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-3 py-2 text-sm hover:bg-secondary"
            >
              <ClipboardCheck className="h-4 w-4" /> Start evaluation
            </button>
            <button
              onClick={() => navigate("/hr/approvals")}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3.5 py-2 text-sm font-medium text-white shadow-glow-primary"
            >
              <ShieldCheck className="h-4 w-4" /> Request approval
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-primary text-lg font-semibold text-white shadow-glow-primary">
              {candidate.full_name.split(" ").map((n: string) => n[0]).join("")}
            </div>
            <div>
              <div className="font-semibold">{candidate.full_name}</div>
              <div className="text-xs text-muted-foreground">{candidate.position}</div>
              <StatusPill tone="info" className="mt-1.5">{candidate.stage}</StatusPill>
            </div>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            <Row icon={Mail} text={candidate.email} />
            <Row icon={Phone} text={candidate.phone || "+1 555 0100"} />
            <Row icon={MapPin} text={candidate.location || "Remote"} />
          </div>

          <div className="mt-5 rounded-2xl border border-border bg-background/40 p-4">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">AI Score</div>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-3xl font-semibold gradient-text">{candidate.score}</span>
              <span className="text-xs text-muted-foreground">/ 100</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-gradient-primary" style={{ width: `${candidate.score}%` }} />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-0 lg:col-span-2">
          <div className="flex items-center gap-1 border-b border-border p-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                  tab === t ? "text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab === t && <span className="absolute inset-0 -z-0 rounded-xl bg-gradient-primary opacity-90 shadow-glow-primary" />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
          <div className="p-6">
            {tab === "CV" && <CvTab candidate={candidate} />}
            {tab === "AI Analysis" && <AiAnalysisTab candidate={candidate} />}
            {tab === "Chatbot" && <ChatTab candidate={candidate} />}
            {tab === "Evaluation" && <EvaluationPreview candidate={candidate} />}
          </div>
        </GlassCard>
      </div>
    </RoleLayout>
  );
}

function Row({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <Icon className="h-3.5 w-3.5" /> <span>{text}</span>
    </div>
  );
}

function CvTab({ candidate }: { candidate: any }) {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">{candidate.full_name.replace(" ", "_")}_CV.pdf</div>
            <div className="text-xs text-muted-foreground">312 KB · uploaded {new Date(candidate.created_at).toLocaleDateString()}</div>
          </div>
        </div>
        <a 
          href={candidate.resume_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="rounded-xl border border-border bg-card/60 px-3 py-1.5 text-xs hover:bg-secondary"
        >
          Download / View
        </a>
      </div>


      <div className="rounded-2xl border border-border bg-background/40 p-5 text-sm leading-relaxed text-muted-foreground">
        <p className="mb-3">
          <span className="font-semibold text-foreground">Summary.</span> 7+ years building consumer-scale web applications with React,
          TypeScript and modern build tooling. Led design systems at two SaaS companies and shipped product surfaces for &gt;1M users.
        </p>
        <p className="mb-3">
          <span className="font-semibold text-foreground">Experience.</span> Senior Engineer at Linearity (2022–present), Frontend Lead at Forma (2019–2022),
          Engineer at Pixelworks (2017–2019).
        </p>
        <p>
          <span className="font-semibold text-foreground">Skills.</span> React, TypeScript, Node, design systems, accessibility, performance, GraphQL.
        </p>
      </div>
    </div>
  );
}

function AiAnalysisTab({ candidate }: { candidate: any }) {
  const analysis = candidate.ai_analysis;
  
  if (!analysis) {
    return <div className="text-muted-foreground text-sm">No AI analysis available yet.</div>;
  }

  const factors = [
    { label: "Technical fit", value: analysis.score },
    { label: "Experience match", value: Math.min(analysis.score + 5, 100) },
    { label: "Culture signal", value: Math.max(analysis.score - 10, 0) },
    { label: "Communication", value: candidate.chat_score || 0 },
  ];

  return (
    <div className="space-y-5">
      <AiBlock title="AI summary">
        {analysis.summary}
        <p className="mt-2 text-xs italic">Recommendation: {analysis.recommendation}</p>
      </AiBlock>
      <div className="grid grid-cols-2 gap-3">
        {factors.map((f) => (
          <div key={f.label} className="rounded-2xl border border-border bg-background/40 p-4">
            <div className="text-xs text-muted-foreground">{f.label}</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">{f.value}</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-gradient-ai" style={{ width: `${f.value}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Extracted Skills</h4>
        <div className="flex flex-wrap gap-2">
          {analysis.skills?.map((s: string) => (
            <span key={s} className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-medium border border-primary/20">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChatTab({ candidate }: { candidate: any }) {
  const transcript = candidate.chat_transcript || [];

  if (transcript.length === 0) {
    return <div className="text-muted-foreground text-sm">No interview transcript available.</div>;
  }

  return (
    <div className="space-y-3">
      {transcript.map((m: any, i: number) => (
        <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
          <div
            className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm ${
              m.from === "user"
                ? "bg-gradient-primary text-white shadow-glow-primary"
                : "border border-border bg-card/70"
            }`}
          >
            {m.text}
          </div>
        </div>
      ))}
      <div className="mt-4 p-4 rounded-2xl bg-primary/5 border border-primary/20">
        <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Interview Score</div>
        <div className="text-2xl font-bold">{candidate.chat_score}/100</div>
      </div>
    </div>
  );
}

function EvaluationPreview({ candidate }: { candidate: any }) {
  if (!candidate.score && !candidate.chat_score) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-ai text-white shadow-glow-ai">
          <Sparkles className="h-5 w-5" />
        </div>
        <h3 className="mt-3 text-base font-semibold">No evaluation yet</h3>
        <p className="mt-1 text-sm text-muted-foreground">The AI analysis and chatbot interview must be completed first.</p>
      </div>
    );
  }

  const handleDownload = () => {
    const report = generateFinalReport({
      candidateName: candidate.full_name,
      position: candidate.position,
      aiScore: candidate.score || 0,
      chatScore: candidate.chat_score || 0,
      totalScore: candidate.total_score || 0,
      summary: candidate.ai_analysis?.summary || "No summary available."
    });

    const blob = new Blob([report], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Evaluation_Report_${candidate.full_name.replace(" ", "_")}.md`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Final Evaluation</h3>
          <p className="text-sm text-muted-foreground">Consolidated AI and interview results</p>
        </div>
        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2 text-sm font-medium text-white shadow-glow-primary"
        >
          <Download className="h-4 w-4" /> Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ScoreCard label="CV AI Score" score={candidate.score} tone="ai" />
        <ScoreCard label="Interview Score" score={candidate.chat_score} tone="primary" />
        <ScoreCard label="Final Combined" score={candidate.total_score} tone="success" />
      </div>

      <GlassCard className="p-5 bg-background/20">
        <h4 className="text-sm font-semibold mb-2">Evaluation Summary</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {candidate.ai_analysis?.summary}
        </p>
        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">Recommendation</div>
          <div className="text-sm font-medium text-primary">
            {candidate.ai_analysis?.recommendation || "Proceed to final review."}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function ScoreCard({ label, score, tone }: { label: string, score: number, tone: string }) {
  const bgClass = tone === 'ai' ? 'bg-ai/10 text-ai' : tone === 'success' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary';
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-4 text-center">
      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{label}</div>
      <div className={`text-3xl font-bold ${tone === 'success' ? 'gradient-text' : ''}`}>{score || 0}</div>
    </div>
  );
}
