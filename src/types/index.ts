export type UserRole = "admin" | "hr_manager" | "recruiter" | "employee";

export interface Profile {
  id: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
}

export interface Candidate {
  id: string;
  full_name: string;
  email: string;
  cv_url: string;
  status: "applied" | "analyzed" | "interviewed" | "evaluated" | "approved" | "rejected" | "onboarded";
  ai_score?: number;
  ai_analysis?: any;
  created_at: string;
}

export interface Evaluation {
  id: string;
  candidate_id: string;
  recruiter_id: string;
  score: number;
  comments: string;
  criteria_scores: Record<string, number>;
  created_at: string;
}

export interface Document {
  id: string;
  title: string;
  type: "interview_report" | "approval_request" | "contract";
  url: string;
  candidate_id: string;
  created_at: string;
}

export interface WorkflowState {
  id: string;
  entity_id: string;
  entity_type: "candidate" | "employee";
  current_state: string;
  updated_at: string;
}
