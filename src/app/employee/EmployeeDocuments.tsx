import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { documents } from "@/lib/mock-data";
import { Download, Eye, FileText } from "lucide-react";

export default function EmployeeDocuments() {
  return (
    <RoleLayout role="employee">
      <PageHeader title="My documents" description="View and download your contracts and policies." />

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {documents.map((d) => (
          <GlassCard key={d.id} className="flex items-center gap-3 p-4" hover>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{d.name}</div>
              <div className="text-[11px] text-muted-foreground">{d.kind} · {d.size}</div>
            </div>
            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground">
              <Eye className="h-4 w-4" />
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground">
              <Download className="h-4 w-4" />
            </button>
          </GlassCard>
        ))}
      </div>
    </RoleLayout>
  );
}
