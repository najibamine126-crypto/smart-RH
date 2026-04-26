import { useState } from "react";
import { RoleLayout, PageHeader } from "@/components/layouts/RoleLayout";
import { GlassCard } from "@/components/ui/glass-card";
import { StatusPill } from "@/components/ui/status-pill";
import { adminUsers } from "@/lib/mock-data";
import { Edit2, Plus, Search, Trash2, X } from "lucide-react";

export default function AdminUsers() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<typeof adminUsers[number] | null>(null);
  const [query, setQuery] = useState("");

  const filtered = adminUsers.filter(
    (u) => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <RoleLayout role="admin">
      <PageHeader
        title="Users"
        description="Manage platform accounts, roles and access."
        actions={
          <button
            onClick={() => { setEditing(null); setOpen(true); }}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-3.5 py-2 text-sm font-medium text-white shadow-glow-primary"
          >
            <Plus className="h-4 w-4" /> Add user
          </button>
        }
      />

      <GlassCard className="overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border p-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users…"
              className="h-9 w-full rounded-xl border border-border bg-background/60 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="text-xs text-muted-foreground">{filtered.length} users</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Last active</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-t border-border bg-card/40 transition-colors hover:bg-card/80">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-xs font-semibold text-white">
                        {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                  <td className="px-4 py-3">{u.role}</td>
                  <td className="px-4 py-3">
                    <StatusPill
                      tone={u.status === "active" ? "success" : u.status === "invited" ? "info" : "danger"}
                    >
                      {u.status}
                    </StatusPill>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{u.last}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => { setEditing(u); setOpen(true); }}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-danger/40 hover:text-danger">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-6 backdrop-blur-sm animate-fade-in"
          onClick={() => setOpen(false)}
        >
          <GlassCard
            elevated
            className="w-full max-w-md p-6 animate-scale-in"
          >
            <div onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">{editing ? "Edit user" : "Add user"}</h2>
                <button onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3">
                <Field label="Name" defaultValue={editing?.name} />
                <Field label="Email" defaultValue={editing?.email} />
                <div>
                  <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground">Role</label>
                  <select
                    defaultValue={editing?.role ?? "Employee"}
                    className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option>Admin</option>
                    <option>HR Manager</option>
                    <option>Employee</option>
                  </select>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button onClick={() => setOpen(false)} className="rounded-xl border border-border px-3 py-2 text-sm hover:bg-secondary">Cancel</button>
                <button onClick={() => setOpen(false)} className="rounded-xl bg-gradient-primary px-3 py-2 text-sm font-medium text-white shadow-glow-primary">
                  {editing ? "Save changes" : "Create user"}
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </RoleLayout>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </div>
  );
}
