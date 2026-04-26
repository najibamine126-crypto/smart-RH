import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Send, Sparkles, Upload, FileText, Download } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { analyzeCV, CVAnalysis } from "@/lib/ai/gemini";
import { getChatbotResponse, ChatState } from "@/lib/ai/groq";
import { generateFinalReport, generateProcurementReport } from "@/lib/utils/reports";

interface ChatMsg {
  from: "bot" | "user";
  text: string;
}

const botScript = [
  "Hi! I'm SmartHR's assistant — congrats on submitting your application 👋",
  "I have a few quick questions to help our HR team review your profile faster.",
  "What's your earliest possible start date?",
];

export default function Apply() {
  const [submissionData, setSubmissionData] = useState<{
    candidateId: string;
    name: string;
    position: string;
    analysis: CVAnalysis;
  } | null>(null);

  return (
    <div className="min-h-screen text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow-primary">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold">SmartHR</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-12">
        {!submissionData ? (
          <ApplyForm onSubmitted={(data) => setSubmissionData(data)} />
        ) : (
          <SuccessAndChat submissionData={submissionData} />
        )}
      </div>
    </div>
  );
}


const formSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(6, "Phone number is required"),
  position: z.string().min(2, "Position is required"),
  cover_note: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

function ApplyForm({ onSubmitted }: { onSubmitted: (data: any) => void }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const supabase = createClient();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    console.log("Form submitted with data:", data);
    if (!cvFile) {
      toast.error("Please upload your CV");
      return;
    }

    try {
      setIsProcessing(true);
      
      // 1. AI Analysis with Gemini (First step for immediate feedback)
      console.log("Starting AI analysis with Gemini...");
      toast.info("AI is analyzing your CV... (this may take a few seconds)");
      
      const analysis = await analyzeCV(cvFile, data.position);
      console.log("AI Analysis complete:", analysis);

      // 2. Upload CV to Supabase Storage
      console.log("Uploading file to Supabase Storage...");
      const fileExt = cvFile.name.split(".").pop();
      const fileName = `${Math.random()}-${Date.now()}.${fileExt}`;
      const filePath = `resumes/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("resumes")
        .upload(filePath, cvFile);

      if (uploadError) {
        console.error("Storage upload error:", uploadError);
        throw new Error(`Storage error: ${uploadError.message}. Make sure the 'resumes' bucket exists in Supabase.`);
      }

      const { data: { publicUrl } } = supabase.storage
        .from("resumes")
        .getPublicUrl(filePath);
      
      console.log("File uploaded. Public URL:", publicUrl);

      // 3. Insert Candidate record with AI results
      console.log("Inserting record into 'candidates' table...");
      const { data: candidate, error: insertError } = await supabase
        .from("candidates")
        .insert({
          full_name: data.full_name,
          email: data.email,
          phone: data.phone,
          position: data.position,
          cover_note: data.cover_note,
          resume_url: publicUrl,
          status: "active",
          stage: "Analyzed",
          score: analysis.score,
          ai_analysis: analysis
        })
        .select()
        .single();

      if (insertError) {
        console.error("Database insert error:", insertError);
        throw new Error(`Database error: ${insertError.message}`);
      }

      console.log("Submission successful. Candidate ID:", candidate.id);
      toast.success("Application analyzed and submitted!");
      onSubmitted({ 
        candidateId: candidate.id, 
        name: data.full_name,
        position: data.position, 
        analysis 
      });
    } catch (error: any) {
      console.error("FULL Submission error:", error);
      toast.error(error.message || "Failed to process application");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Apply to join SmartHR</h1>
      <p className="mt-2 text-muted-foreground">
        Fill in your details below. Our AI will analyze your application in real-time.
      </p>

      <GlassCard elevated className="mt-8 p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Full name
            </label>
            <input
              {...register("full_name")}
              placeholder="Aria Chen"
              className="w-full rounded-xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {errors.full_name && <p className="mt-1 text-xs text-danger">{errors.full_name.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Email
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="aria@example.com"
              className="w-full rounded-xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Phone
            </label>
            <input
              {...register("phone")}
              type="tel"
              placeholder="+1 555 0100"
              className="w-full rounded-xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Position
            </label>
            <input
              {...register("position")}
              placeholder="Senior Frontend Engineer"
              className="w-full rounded-xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {errors.position && <p className="mt-1 text-xs text-danger">{errors.position.message}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              CV / Resume
            </label>
            <label
              htmlFor="cv"
              className={cn(
                "flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-border bg-card/60 px-4 py-5 text-sm text-muted-foreground hover:border-primary/50 hover:bg-card",
                cvFile && "border-primary/50 bg-primary/5 text-primary"
              )}
            >
              <span className="inline-flex items-center gap-2">
                <Upload className="h-4 w-4" /> 
                {cvFile ? cvFile.name : "Drop a PDF here, or click to browse"}
              </span>
              <span className="text-xs">Max 10 MB</span>
              <input 
                id="cv" 
                type="file" 
                accept=".pdf,.doc,.docx" 
                className="sr-only" 
                onChange={(e) => setCvFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Cover note (optional)
            </label>
            <textarea
              {...register("cover_note")}
              rows={4}
              placeholder="Tell us why you'd be a great fit…"
              className="w-full resize-none rounded-2xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || isProcessing}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-medium text-white shadow-glow-primary transition-transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
            >
              {(isSubmitting || isProcessing) ? "AI is processing..." : "Submit application"} 
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </GlassCard>
    </>
  );
}


function SuccessAndChat({ submissionData }: { submissionData: any }) {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [questionCount, setQuestionCount] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [finalScores, setFinalScores] = useState<{ chatScore: number; totalScore: number; report: string } | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  useEffect(() => {
    // Initial bot message
    const initialMsg = `Hi ${submissionData.name.split(" ")[0]}! I'm SmartHR's AI assistant. Congrats on your application for ${submissionData.position}! 👋 I've analyzed your CV (AI Score: ${submissionData.analysis.score}/100). I have 4 quick questions for you. Ready?`;
    setMessages([{ from: "bot", text: initialMsg }]);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const send = async () => {
    if (!input.trim() || isTyping || finalScores) return;

    const userMsg = input.trim();
    const newMessages = [...messages, { from: "user" as const, text: userMsg }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      const groqMessages = newMessages.map(m => ({
        role: m.from === "bot" ? "assistant" as const : "user" as const,
        content: m.text
      }));

      const response = await getChatbotResponse({
        messages: groqMessages,
        questionCount: questionCount + 1,
        cvSummary: submissionData.analysis.summary,
        position: submissionData.position
      });

      setMessages(prev => [...prev, { from: "bot", text: response.content }]);
      setQuestionCount(prev => prev + 1);

      if (response.score !== undefined) {
        // Interview finished
        const chatScore = response.score;
        const totalScore = Math.round((submissionData.analysis.score + chatScore) / 2);
        
        const report = generateFinalReport({
          candidateName: submissionData.name,
          position: submissionData.position,
          aiScore: submissionData.analysis.score,
          chatScore: chatScore,
          totalScore: totalScore,
          summary: submissionData.analysis.summary
        });

        setFinalScores({ chatScore, totalScore, report });

        // Update Supabase
        await supabase
          .from("candidates")
          .update({
            chat_score: chatScore,
            total_score: totalScore,
            stage: totalScore >= 70 ? "Approval" : "Review Pending",
            chat_transcript: newMessages
          })
          .eq("id", submissionData.candidateId);
          
        toast.success("Interview completed! Final report generated.");
      }
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("Failed to get AI response");
    } finally {
      setIsTyping(false);
    }
  };

  const downloadReport = () => {
    if (!finalScores) return;
    const blob = new Blob([finalScores.report], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Evaluation_Report_${submissionData.name.replace(" ", "_")}.md`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <GlassCard elevated className="flex items-center justify-between p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-success/10 text-success ring-1 ring-success/30">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Application analyzed</h2>
            <p className="text-sm text-muted-foreground">
              CV AI Score: <span className="font-bold text-foreground">{submissionData.analysis.score}/100</span>
            </p>
          </div>
        </div>
        {finalScores && (
          <button 
            onClick={downloadReport}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-3 py-2 text-sm hover:bg-secondary"
          >
            <Download className="h-4 w-4" /> Report
          </button>
        )}
      </GlassCard>

      <GlassCard className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-ai shadow-glow-ai">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold">SmartHR Assistant</div>
              <div className="text-[11px] text-muted-foreground">Question {Math.min(questionCount + 1, 4)} of 4</div>
            </div>
          </div>
          {finalScores && (
            <div className="text-xs font-medium text-success">Interview Complete</div>
          )}
        </div>

        <div className="h-[400px] space-y-3 overflow-y-auto p-5 scrollbar-thin">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex animate-fade-in ${m.from === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm ${
                  m.from === "user"
                    ? "bg-gradient-primary text-white shadow-glow-primary"
                    : "border border-border bg-card/70 text-foreground"
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-[75%] rounded-2xl border border-border bg-card/70 px-3.5 py-2 text-sm text-muted-foreground animate-pulse">
                Thinking...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {!finalScores ? (
          <div className="flex items-center gap-2 border-t border-border p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              disabled={isTyping}
              placeholder="Type your reply…"
              className="flex-1 rounded-xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              onClick={send}
              disabled={isTyping || !input.trim()}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gradient-primary px-3 text-sm font-medium text-white shadow-glow-primary disabled:opacity-50"
            >
              Send <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="border-t border-border p-5 text-center">
            <div className="mb-4">
              <div className="text-2xl font-bold gradient-text">Final Score: {finalScores.totalScore}/100</div>
              <p className="text-sm text-muted-foreground mt-1">Excellent job! We've saved your evaluation report.</p>
            </div>
            <button
              onClick={() => window.location.href = "/"}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-6 py-2 text-sm hover:bg-secondary"
            >
              Back to Home
            </button>
          </div>
        )}
      </GlassCard>
    </div>
  );
}
