import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { notifications } from "@/lib/mock-data";

export default function HrNotifications() {
  return (
    <RoleLayout role="hr">
      <PageHeader title="Notifications" description="Updates linked to your actions and the system." />

      <GlassCard className="overflow-hidden">
        <ul>
          {notifications.map((n, i) => (
            <li
              key={n.id}
              className={`flex items-start gap-4 border-border p-4 ${i ? "border-t" : ""} ${!n.read ? "bg-primary/[0.04]" : ""}`}
            >
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${!n.read ? "bg-primary shadow-glow-primary" : "bg-muted-foreground/40"}`} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium">{n.title}</div>
                  <div className="text-[11px] text-muted-foreground">{n.at}</div>
                </div>
                <div className="mt-0.5 text-sm text-muted-foreground">{n.body}</div>
              </div>
              <StatusPill
                tone={
                  n.level === "danger" ? "danger" : n.level === "warn" ? "warning" : n.level === "success" ? "success" : "info"
                }
              >
                {n.level}
              </StatusPill>
            </li>
          ))}
        </ul>
      </GlassCard>
    </RoleLayout>
  );
}
