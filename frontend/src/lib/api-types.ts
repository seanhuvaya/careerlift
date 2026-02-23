import type { Resume } from "@/types/resume";

/** Base resume record from API: id, label, timestamps, and full Resume. */
export interface BaseResume {
  id: string;
  label: string;
  resume: Resume;
  created_at: string;
  updated_at: string;
}

/** POST /base-resumes body. */
export interface BaseResumeCreate {
  label: string;
  resume: Resume;
}

/** PUT /base-resumes/:id body (partial). */
export interface BaseResumeUpdate {
  label?: string;
  resume?: Resume;
}

export type ApplicationStatus =
  | "to_apply"
  | "applied"
  | "interviewing"
  | "offer"
  | "rejected";

export interface Job {
  id: string;
  job_title: string;
  company_name: string;
  job_description: string;
  application_status: ApplicationStatus;
  created_at: string;
  updated_at: string;
}

export interface JobCreate {
  job_description: string;
  job_title?: string;
  company_name?: string;
  application_status?: ApplicationStatus;
}

export interface JobUpdate {
  job_description?: string;
  job_title?: string;
  company_name?: string;
  application_status?: ApplicationStatus;
}

/** POST /parse-resume response. */
export interface ResumeParseResponse {
  data: Resume;
  raw_text: string;
}

/** POST /tailor-resume request. */
export interface TailorRequest {
  resume: Resume;
  job_description: string;
  tone?: string;
  focus_keywords?: string[];
}

/** POST /tailor-resume response. */
export interface TailorResponse {
  tailored_resume: Resume;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  created_at: string;
  has_base_resumes: boolean;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}
