import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Brain, ShieldCheck, Workflow, Users, FileText, BarChart3 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const features = [
  { icon: Brain, title: "AI candidate analysis", body: "Automatic CV parsing, scoring and shortlist suggestions across the funnel." },
  { icon: Workflow, title: "Event-driven pipeline", body: "Every action from application to onboarding is tracked, logged and replayable." },
  { icon: ShieldCheck, title: "Approval workflows", body: "Structured approvals with salary recommendations and full audit trails." },
  { icon: Users, title: "Talent matrix", body: "9-box performance vs potential view to surface your top performers and risks." },
  { icon: FileText, title: "Auto-generated docs", body: "Offers, NDAs and contracts are produced automatically once approved." },
  { icon: BarChart3, title: "Turnover risk AI", body: "Detect early signals of attrition by team and act before it's too late." },
];

export default function Landing() {
  return (
    <div className="min-h-screen text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow-primary">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-base font-semibold tracking-tight">SmartHR</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#workflow" className="hover:text-foreground">Workflow</a>
            <a href="#cta" className="hover:text-foreground">Get started</a>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="hidden rounded-xl border border-border px-3 py-1.5 text-sm text-foreground hover:bg-secondary md:inline-flex"
            >
              Sign in
            </Link>
            <Link
              to="/apply"
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-primary px-3 py-1.5 text-sm font-medium text-white shadow-glow-primary transition-transform hover:scale-[1.02]"
            >
              Apply now <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-10%] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-primary opacity-20 blur-[140px]" />
          <div className="absolute right-[-10%] top-[40%] h-[320px] w-[520px] rounded-full bg-accent/30 opacity-20 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            <Sparkles className="h-3 w-3" /> AI-powered HR platform
          </span>
          <h1 className="mt-6 text-balance text-5xl font-semibold tracking-tight md:text-6xl">
            Hire, evaluate and grow talent with{" "}
            <span className="gradient-text">intelligent automation</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted-foreground">
            SmartHR connects every step of the employee lifecycle — from application to onboarding —
            with AI that scores candidates, drafts decisions and predicts turnover risk.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-medium text-white shadow-glow-primary transition-transform hover:scale-[1.02]"
            >
              Apply now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary"
            >
              Sign in to your workspace
            </Link>
          </div>

          {/* Floating dashboard preview */}
          <div className="relative mx-auto mt-16 max-w-5xl">
            <GlassCard elevated className="p-4 md:p-6">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  { l: "Open roles", v: "24" },
                  { l: "Active candidates", v: "186" },
                  { l: "Avg. time to hire", v: "12d" },
                  { l: "Offer accept rate", v: "92%" },
                ].map((k) => (
                  <div key={k.l} className="rounded-2xl border border-border bg-card/60 p-4 text-left">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{k.l}</div>
                    <div className="mt-1 text-2xl font-semibold">{k.v}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-2xl border border-border bg-card/60 p-4 text-left md:col-span-2">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="text-sm font-medium">Pipeline</div>
                    <div className="text-xs text-muted-foreground">Last 30 days</div>
                  </div>
                  <div className="flex h-32 items-end gap-2">
                    {[40, 60, 35, 80, 55, 90, 70, 65, 95, 50, 75, 88].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-primary/30 to-primary-glow/80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-primary-glow/10 to-accent/10 p-4 text-left">
                  <div className="mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <span className="text-xs font-semibold uppercase tracking-wider gradient-text-ai">AI insight</span>
                  </div>
                  <p className="text-sm text-foreground/90">
                    3 candidates match your Senior Frontend role with &gt;85% fit. Aria Chen recommended.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">A platform for every HR moment</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Built for HR teams that move fast and decide with data.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <GlassCard key={f.title} className="p-6" hover>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.body}</p>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto max-w-7xl px-6 pb-24">
        <GlassCard elevated className="relative overflow-hidden p-10 text-center">
          <div className="pointer-events-none absolute inset-0 bg-gradient-primary opacity-10" />
          <h2 className="relative text-3xl font-semibold tracking-tight md:text-4xl">
            Ready to apply or sign in?
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-muted-foreground">
            Submit your application in minutes — or jump back into your workspace.
          </p>
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-3 text-sm font-medium text-white shadow-glow-primary"
            >
              Apply now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-5 py-3 text-sm font-medium hover:bg-secondary"
            >
              Sign in
            </Link>
          </div>
        </GlassCard>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-primary">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
            <span>© {new Date().getFullYear()} SmartHR — Intelligent HR platform</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
