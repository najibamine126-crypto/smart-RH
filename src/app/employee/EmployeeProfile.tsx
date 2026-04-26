import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { Briefcase, Building, Calendar, Mail, MapPin, Phone, User } from "lucide-react";

export default function EmployeeProfile() {
  return (
    <RoleLayout role="employee">
      <PageHeader title="My profile" description="Your personal information on record." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <GlassCard className="p-6">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-primary text-2xl font-semibold text-white shadow-glow-primary">
              PN
            </div>
            <div className="mt-4 text-lg font-semibold">Priya Nair</div>
            <div className="text-sm text-muted-foreground">QA Lead</div>
            <StatusPill tone="success" className="mt-3">Active</StatusPill>
          </div>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-2">
          <div className="text-sm font-semibold">Personal information</div>
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            <Field icon={User} label="Full name" value="Priya Nair" />
            <Field icon={Mail} label="Email" value="p.nair@smarthr.io" />
            <Field icon={Phone} label="Phone" value="+91 555 2200" />
            <Field icon={MapPin} label="Location" value="Bangalore, IN" />
            <Field icon={Briefcase} label="Role" value="QA Lead" />
            <Field icon={Building} label="Department" value="Engineering" />
            <Field icon={Calendar} label="Start date" value="Apr 21, 2025" />
            <Field icon={User} label="Manager" value="Sarah Kowalski" />
          </div>
        </GlassCard>
      </div>
    </RoleLayout>
  );
}

function Field({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="truncate text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}
