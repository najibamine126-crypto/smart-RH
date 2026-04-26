import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { Brain, Mail, Server, Shield } from "lucide-react";

export default function AdminSettings() {
  return (
    <RoleLayout role="admin">
      <PageHeader title="Settings" description="Configure AI, email and platform options." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SettingsCard icon={Brain} title="AI configuration" description="Tune the models powering candidate analysis and recommendations.">
          <FieldRow label="Default model" value="smart-hr-eval-v3" />
          <FieldRow label="Scoring threshold" value="0.78" />
          <FieldRow label="Auto shortlist" value="Enabled" toggle />
          <FieldRow label="Recommendation level" value="High confidence only" />
        </SettingsCard>

        <SettingsCard icon={Mail} title="Email" description="Configure outbound mail used by the platform.">
          <FieldRow label="From address" value="noreply@smarthr.io" />
          <FieldRow label="SMTP host" value="smtp.smarthr.io:587" />
          <FieldRow label="DKIM" value="Verified" />
          <FieldRow label="Daily send limit" value="50,000" />
        </SettingsCard>

        <SettingsCard icon={Shield} title="Security" description="Authentication and access policies.">
          <FieldRow label="MFA" value="Required" toggle />
          <FieldRow label="Session timeout" value="30 min" />
          <FieldRow label="IP allowlist" value="Off" />
        </SettingsCard>

        <SettingsCard icon={Server} title="Platform" description="Build and runtime info.">
          <FieldRow label="Version" value="2025.04.21" />
          <FieldRow label="Region" value="eu-west-1" />
          <FieldRow label="Environment" value="Production" />
          <FieldRow label="Status" value="Operational" />
        </SettingsCard>
      </div>
    </RoleLayout>
  );
}

function SettingsCard({
  icon: Icon, title, description, children,
}: {
  icon: any; title: string; description: string; children: React.ReactNode;
}) {
  return (
    <GlassCard className="p-6">
      <div className="mb-4 flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
        </div>
      </div>
      <div className="space-y-2">{children}</div>
    </GlassCard>
  );
}

function FieldRow({ label, value, toggle }: { label: string; value: string; toggle?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-3 py-2.5">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="flex items-center gap-3 text-sm">
        <span className="font-medium">{value}</span>
        {toggle && (
          <span className="relative inline-flex h-5 w-9 items-center rounded-full bg-gradient-primary p-0.5 shadow-glow-primary">
            <span className="h-4 w-4 translate-x-4 rounded-full bg-white" />
          </span>
        )}
      </div>
    </div>
  );
}
