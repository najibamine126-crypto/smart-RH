import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { ReactNode } from "react";
import { Bell, LogOut, Search, Sparkles } from "lucide-react";
import { Role, ROLES } from "@/lib/roles";
import { cn } from "@/lib/utils";

interface RoleLayoutProps {
  role: Role;
  children: ReactNode;
}

export function RoleLayout({ role, children }: RoleLayoutProps) {
  const cfg = ROLES[role];
  const navigate = useNavigate();
  const location = useLocation();

  if (!cfg) return null;

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className="fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col border-r border-border"
        style={{ background: "hsl(var(--sidebar-bg))" }}
      >
        <div className="flex h-14 items-center gap-2 border-b border-border px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary shadow-glow-primary">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-tight">SmartHR</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {cfg.brandSub}
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 scrollbar-thin">
          <div className="px-2 pb-2 text-[10px] uppercase tracking-wider text-muted-foreground">
            {cfg.label}
          </div>
          <ul className="space-y-1">
            {cfg.nav.map((item) => {
              const active =
                item.to === cfg.base
                  ? location.pathname === item.to
                  : location.pathname === item.to || location.pathname.startsWith(item.to + "/");
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === cfg.base}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all",
                      active
                        ? "text-white"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    {active && (
                      <span className="absolute inset-0 -z-0 rounded-xl bg-gradient-primary opacity-90 shadow-glow-primary" />
                    )}
                    <Icon className={cn("relative z-10 h-4 w-4", active && "text-white")} />
                    <span className="relative z-10 font-medium">{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-border p-3">
          <button
            onClick={() => navigate("/login")}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="ml-[240px] flex min-h-screen flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/70 px-6 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Search…"
                className="h-9 w-72 rounded-xl border border-border bg-card/60 pl-9 pr-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card/60 text-muted-foreground transition-colors hover:text-foreground">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-danger shadow-glow-danger" />
            </button>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-card/60 py-1.5 pl-1.5 pr-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-primary text-xs font-semibold text-white">
                {role === "admin" ? "DP" : role === "hr" ? "SK" : "PN"}
              </div>
              <div className="text-xs leading-tight">
                <div className="font-medium">
                  {role === "admin" ? "Daniel Park" : role === "hr" ? "Sarah K." : "Priya Nair"}
                </div>
                <div className="text-muted-foreground">{cfg.brandSub}</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 scrollbar-thin">
          <div className="mx-auto w-full max-w-[1400px] animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
