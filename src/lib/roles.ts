import { LucideIcon } from "lucide-react";
import {
  LayoutDashboard, Users, Workflow, ScrollText, Settings,
  UserSearch, ClipboardCheck, ShieldCheck, GraduationCap, Grid3x3,
  AlertTriangle, FileText, Bell, UserCircle,
} from "lucide-react";

export type Role = "admin" | "hr" | "employee";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

export interface RoleConfig {
  id: Role;
  label: string;
  base: string;
  brandSub: string;
  nav: NavItem[];
}

export const ROLES: Record<Role, RoleConfig> = {
  admin: {
    id: "admin",
    label: "Admin Console",
    base: "/admin",
    brandSub: "System Administrator",
    nav: [
      { label: "Dashboard", to: "/admin", icon: LayoutDashboard },
      { label: "Users", to: "/admin/users", icon: Users },
      { label: "Job Queue", to: "/admin/jobs", icon: Workflow },
      { label: "Event Log", to: "/admin/events", icon: ScrollText },
      { label: "Settings", to: "/admin/settings", icon: Settings },
    ],
  },
  hr: {
    id: "hr",
    label: "HR Workspace",
    base: "/hr",
    brandSub: "HR Manager",
    nav: [
      { label: "Dashboard", to: "/hr", icon: LayoutDashboard },
      { label: "Candidates", to: "/hr/candidates", icon: UserSearch },
      { label: "Evaluations", to: "/hr/evaluations", icon: ClipboardCheck },
      { label: "Approvals", to: "/hr/approvals", icon: ShieldCheck },
      { label: "Onboarding", to: "/hr/onboarding", icon: GraduationCap },
      { label: "Talent", to: "/hr/talent", icon: Grid3x3 },
      { label: "Turnover", to: "/hr/turnover", icon: AlertTriangle },
      { label: "Documents", to: "/hr/documents", icon: FileText },
      { label: "Notifications", to: "/hr/notifications", icon: Bell },
    ],
  },
  employee: {
    id: "employee",
    label: "My Workspace",
    base: "/employee",
    brandSub: "Employee",
    nav: [
      { label: "Profile", to: "/employee", icon: UserCircle },
      { label: "Onboarding", to: "/employee/onboarding", icon: GraduationCap },
      { label: "Documents", to: "/employee/documents", icon: FileText },
      { label: "Notifications", to: "/employee/notifications", icon: Bell },
    ],
  },
};
