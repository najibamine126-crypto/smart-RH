import { useState } from "react";
import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { events } from "@/lib/mock-data";
import { ChevronDown, ChevronRight, ScrollText } from "lucide-react";

export default function AdminEvents() {
  const [openId, setOpenId] = useState<string | null>(events[0]?.id ?? null);

  return (
    <RoleLayout role="admin">
      <PageHeader title="Event log" description="Full audit trail of every system event." />

      <GlassCard className="overflow-hidden">
        <div className="flex items-center gap-2 border-b border-border p-4">
          <ScrollText className="h-4 w-4 text-muted-foreground" />
          <div className="text-sm font-semibold">All events</div>
          <span className="ml-auto text-xs text-muted-foreground">{events.length} entries</span>
        </div>

        <ul>
          {events.map((e) => {
            const open = openId === e.id;
            return (
              <li key={e.id} className="border-t border-border">
                <button
                  onClick={() => setOpenId(open ? null : e.id)}
                  className="flex w-full items-center gap-3 bg-card/40 px-4 py-3 text-left transition-colors hover:bg-card/80"
                >
                  {open ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                  <code className="text-xs text-muted-foreground">{e.id}</code>
                  <div className="flex-1">
                    <div className="text-sm">
                      <span className="font-medium">{e.type}</span>
                      <span className="text-muted-foreground"> · {e.subject}</span>
                    </div>
                    <div className="text-[11px] text-muted-foreground">{e.actor} · {e.at}</div>
                  </div>
                  <StatusPill
                    tone={
                      e.level === "danger" ? "danger" : e.level === "warn" ? "warning" : e.level === "success" ? "success" : "info"
                    }
                  >
                    {e.level}
                  </StatusPill>
                </button>
                {open && (
                  <div className="border-t border-border bg-background/60 px-12 py-4 text-xs animate-fade-in">
                    <pre className="whitespace-pre-wrap text-muted-foreground">
{JSON.stringify(
  {
    id: e.id,
    type: e.type,
    actor: e.actor,
    subject: e.subject,
    timestamp: e.at,
    level: e.level,
    payload: { source: "smarthr.core", traceId: "tr_" + e.id.slice(2) },
  },
  null,
  2,
)}
                    </pre>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </GlassCard>
    </RoleLayout>
  );
}
