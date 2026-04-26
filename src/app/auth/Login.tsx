import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const presets = [
  { role: "admin" as const, email: "admin@smarthr.io", label: "Admin" },
  { role: "hr" as const, email: "hr@smarthr.io", label: "HR Manager" },
  { role: "employee" as const, email: "employee@smarthr.io", label: "Employee" },
];

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const e_ = email.toLowerCase();
    if (e_.includes("admin")) navigate("/admin");
    else if (e_.includes("hr")) navigate("/hr");
    else navigate("/employee");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-primary opacity-20 blur-[140px]" />
      </div>

      <div className="relative w-full max-w-md">
        <Link to="/" className="mb-6 flex items-center justify-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-glow-primary">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="text-base font-semibold">SmartHR</span>
        </Link>

        <GlassCard elevated className="p-7">
          <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Sign in to your SmartHR workspace.
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-border bg-card/60 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-primary py-2.5 text-sm font-medium text-white shadow-glow-primary transition-transform hover:scale-[1.01]"
            >
              Sign in <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6">
            <div className="mb-2 text-[11px] uppercase tracking-wider text-muted-foreground">
              Demo accounts
            </div>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p) => (
                <button
                  key={p.role}
                  type="button"
                  onClick={() => {
                    setEmail(p.email);
                    setPassword("demo1234");
                    setTimeout(() => navigate(`/${p.role === "hr" ? "hr" : p.role}`), 250);
                  }}
                  className="rounded-xl border border-border bg-card/60 px-2 py-2 text-xs font-medium hover:border-primary/40 hover:bg-card"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Don't have an account? <Link to="/apply" className="text-primary hover:underline">Apply for a role</Link>
        </p>
      </div>
    </div>
  );
}
