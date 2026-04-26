import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Landing from "@/app/public/Landing";
import Apply from "@/app/public/Apply";
import Login from "@/app/auth/Login";

import AdminDashboard from "@/app/admin/AdminDashboard";
import AdminUsers from "@/app/admin/AdminUsers";
import AdminJobs from "@/app/admin/AdminJobs";
import AdminEvents from "@/app/admin/AdminEvents";
import AdminSettings from "@/app/admin/AdminSettings";

import HrDashboard from "@/app/hr/HrDashboard";
import HrCandidates from "@/app/hr/HrCandidates";
import HrCandidateProfile from "@/app/hr/HrCandidateProfile";
import HrEvaluationForm from "@/app/hr/HrEvaluationForm";
import HrEvaluations from "@/app/hr/HrEvaluations";
import HrApprovals from "@/app/hr/HrApprovals";
import HrOnboarding from "@/app/hr/HrOnboarding";
import HrTalent from "@/app/hr/HrTalent";
import HrTurnover from "@/app/hr/HrTurnover";
import HrNotifications from "@/app/hr/HrNotifications";
import HrDocuments from "@/app/hr/HrDocuments";

import EmployeeProfile from "@/app/employee/EmployeeProfile";
import EmployeeOnboarding from "@/app/employee/EmployeeOnboarding";
import EmployeeDocuments from "@/app/employee/EmployeeDocuments";
import EmployeeNotifications from "@/app/employee/EmployeeNotifications";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/login" element={<Login />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/jobs" element={<AdminJobs />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/settings" element={<AdminSettings />} />

          {/* HR */}
          <Route path="/hr" element={<HrDashboard />} />
          <Route path="/hr/candidates" element={<HrCandidates />} />
          <Route path="/hr/candidates/:id" element={<HrCandidateProfile />} />
          <Route path="/hr/evaluations" element={<HrEvaluations />} />
          <Route path="/hr/evaluations/new/:id" element={<HrEvaluationForm />} />
          <Route path="/hr/approvals" element={<HrApprovals />} />
          <Route path="/hr/onboarding" element={<HrOnboarding />} />
          <Route path="/hr/talent" element={<HrTalent />} />
          <Route path="/hr/turnover" element={<HrTurnover />} />
          <Route path="/hr/notifications" element={<HrNotifications />} />
          <Route path="/hr/documents" element={<HrDocuments />} />

          {/* Employee */}
          <Route path="/employee" element={<EmployeeProfile />} />
          <Route path="/employee/onboarding" element={<EmployeeOnboarding />} />
          <Route path="/employee/documents" element={<EmployeeDocuments />} />
          <Route path="/employee/notifications" element={<EmployeeNotifications />} />

          {/* Legacy redirects */}
          <Route path="/dashboard/admin" element={<Navigate to="/admin" replace />} />
          <Route path="/dashboard/hr" element={<Navigate to="/hr" replace />} />
          <Route path="/dashboard/recruiter" element={<Navigate to="/hr" replace />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
