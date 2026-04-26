import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";

const items = [
  { id: "n-1", title: "Welcome to SmartHR!", body: "Your onboarding plan has been generated. Check the Onboarding tab to get started.", at: "today", read: false },
  { id: "n-2", title: "Equipment delivered", body: "Your laptop has been shipped. Tracking #SH-29481.", at: "yesterday", read: false },
  { id: "n-3", title: "Compliance training assigned", body: "Please complete the data privacy module before May 1st.", at: "2 days ago", read: true },
];

export default function EmployeeNotifications() {
  return (
    <RoleLayout role="employee">
      <PageHeader title="Notifications" description="Personal alerts and reminders." />

      <GlassCard className="overflow-hidden">
        <ul>
          {items.map((n, i) => (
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
            </li>
          ))}
        </ul>
      </GlassCard>
    </RoleLayout>
  );
}
