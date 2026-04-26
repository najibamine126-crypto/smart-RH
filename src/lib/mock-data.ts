// Mock data shared across the prototype
export const candidates = [
  { id: "c-001", name: "Aria Chen", position: "Senior Frontend Engineer", stage: "Evaluation", score: 87, applied: "2025-04-12", status: "active", email: "aria.chen@example.com", location: "Remote · EU" },
  { id: "c-002", name: "Marcus Okafor", position: "Product Designer", stage: "Approval", score: 92, applied: "2025-04-10", status: "active", email: "marcus.o@example.com", location: "Berlin" },
  { id: "c-003", name: "Sophie Laurent", position: "Data Scientist", stage: "Interview", score: 78, applied: "2025-04-15", status: "active", email: "s.laurent@example.com", location: "Paris" },
  { id: "c-004", name: "Diego Ramirez", position: "DevOps Engineer", stage: "Screening", score: 71, applied: "2025-04-18", status: "active", email: "d.ramirez@example.com", location: "Madrid" },
  { id: "c-005", name: "Yuki Tanaka", position: "Senior Frontend Engineer", stage: "Evaluation", score: 84, applied: "2025-04-14", status: "active", email: "y.tanaka@example.com", location: "Remote · APAC" },
  { id: "c-006", name: "Hannah Weiss", position: "HR Business Partner", stage: "Approval", score: 89, applied: "2025-04-09", status: "active", email: "h.weiss@example.com", location: "Vienna" },
  { id: "c-007", name: "Liam O'Connor", position: "Backend Engineer", stage: "Rejected", score: 54, applied: "2025-04-05", status: "archived", email: "liam.o@example.com", location: "Dublin" },
  { id: "c-008", name: "Priya Nair", position: "QA Lead", stage: "Onboarding", score: 91, applied: "2025-03-28", status: "hired", email: "p.nair@example.com", location: "Bangalore" },
];

export const events = [
  { id: "e-001", type: "candidate_created", actor: "system", subject: "Aria Chen", at: "2 min ago", level: "info" },
  { id: "e-002", type: "evaluation_submitted", actor: "Sarah K.", subject: "Marcus Okafor", at: "12 min ago", level: "info" },
  { id: "e-003", type: "approval_requested", actor: "Sarah K.", subject: "Marcus Okafor", at: "14 min ago", level: "warn" },
  { id: "e-004", type: "document_generated", actor: "system", subject: "Offer letter — Priya Nair", at: "1 h ago", level: "info" },
  { id: "e-005", type: "employee_created", actor: "system", subject: "Priya Nair", at: "1 h ago", level: "success" },
  { id: "e-006", type: "risk_detected", actor: "AI", subject: "Engineering team — turnover risk", at: "3 h ago", level: "danger" },
  { id: "e-007", type: "candidate_created", actor: "system", subject: "Diego Ramirez", at: "5 h ago", level: "info" },
];

export const jobs = [
  { id: "j-1041", name: "CV parse — Aria Chen", status: "succeeded", duration: "1.2s", at: "2 min ago" },
  { id: "j-1042", name: "AI evaluation — Marcus Okafor", status: "succeeded", duration: "8.4s", at: "12 min ago" },
  { id: "j-1043", name: "PDF generation — Offer letter", status: "running", duration: "—", at: "now" },
  { id: "j-1044", name: "Email dispatch — onboarding kit", status: "queued", duration: "—", at: "now" },
  { id: "j-1045", name: "Turnover risk scan", status: "failed", duration: "0.3s", at: "1 h ago" },
  { id: "j-1046", name: "Embedding refresh", status: "succeeded", duration: "44s", at: "3 h ago" },
];

export const adminUsers = [
  { id: "u-1", name: "Sarah Kowalski", email: "sarah.k@smarthr.io", role: "HR Manager", status: "active", last: "2 min ago" },
  { id: "u-2", name: "Daniel Park", email: "daniel.p@smarthr.io", role: "Admin", status: "active", last: "1 h ago" },
  { id: "u-3", name: "Priya Nair", email: "p.nair@smarthr.io", role: "Employee", status: "active", last: "today" },
  { id: "u-4", name: "Lucas Bianchi", email: "l.bianchi@smarthr.io", role: "HR Manager", status: "invited", last: "—" },
  { id: "u-5", name: "Emma Schultz", email: "e.schultz@smarthr.io", role: "Employee", status: "disabled", last: "12 d ago" },
];

export const notifications = [
  { id: "n-1", title: "New candidate to review", body: "Aria Chen submitted an application for Senior Frontend Engineer.", at: "2 min ago", read: false, level: "info" },
  { id: "n-2", title: "Approval pending", body: "Marcus Okafor evaluation awaits your decision.", at: "14 min ago", read: false, level: "warn" },
  { id: "n-3", title: "Documents generated", body: "Offer letter for Priya Nair is ready.", at: "1 h ago", read: true, level: "success" },
  { id: "n-4", title: "Turnover risk alert", body: "AI detected elevated risk in the Engineering team.", at: "3 h ago", read: true, level: "danger" },
];

export const onboardingChecklist = [
  { id: "o-1", title: "Sign offer letter", done: true },
  { id: "o-2", title: "Submit ID & tax documents", done: true },
  { id: "o-3", title: "Equipment request", done: true },
  { id: "o-4", title: "Workspace & access setup", done: false },
  { id: "o-5", title: "Welcome session with manager", done: false },
  { id: "o-6", title: "Compliance training", done: false },
  { id: "o-7", title: "Buddy assignment", done: false },
];

export const documents = [
  { id: "d-1", name: "Offer Letter — Priya Nair.pdf", kind: "Offer", size: "184 KB", at: "1 h ago" },
  { id: "d-2", name: "NDA — Priya Nair.pdf", kind: "Legal", size: "92 KB", at: "1 h ago" },
  { id: "d-3", name: "Employment Contract — Priya Nair.pdf", kind: "Contract", size: "312 KB", at: "1 h ago" },
  { id: "d-4", name: "Onboarding Plan — Q2.pdf", kind: "Onboarding", size: "248 KB", at: "yesterday" },
];

export const talentMatrix = [
  // 9-box: x = performance (1..3), y = potential (1..3)
  { id: "t-1", name: "Priya N.", role: "QA Lead", perf: 3, pot: 3 },
  { id: "t-2", name: "Marcus O.", role: "Designer", perf: 3, pot: 2 },
  { id: "t-3", name: "Aria C.", role: "Frontend", perf: 2, pot: 3 },
  { id: "t-4", name: "Yuki T.", role: "Frontend", perf: 2, pot: 2 },
  { id: "t-5", name: "Diego R.", role: "DevOps", perf: 2, pot: 1 },
  { id: "t-6", name: "Sophie L.", role: "Data", perf: 1, pot: 3 },
  { id: "t-7", name: "Hannah W.", role: "HRBP", perf: 3, pot: 1 },
  { id: "t-8", name: "Liam O.", role: "Backend", perf: 1, pot: 1 },
];

export const turnoverRisk = [
  { team: "Engineering", risk: 72, trend: "up", drivers: ["Workload", "Comp gap"] },
  { team: "Design", risk: 38, trend: "flat", drivers: ["Career path"] },
  { team: "Data", risk: 54, trend: "up", drivers: ["Manager change"] },
  { team: "Operations", risk: 22, trend: "down", drivers: ["Recent hires"] },
];
