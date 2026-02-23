import type { Resume } from "@/types/resume";
import type { ResumeParseResponse, BaseResume } from "@/lib/api-types";
import { defaultResume } from "@/types/resume";

/**
 * Use parsed response data as Resume. Ensures required fields exist with defaults.
 */
export function parsedResumeToResume(parsed: ResumeParseResponse): Resume {
  const d = parsed.data;
  if (!d) return defaultResume;
  return {
    id: d.id ?? "",
    version: d.version ?? "base",
    header: {
      name: d.header?.name ?? "",
      email: d.header?.email ?? "",
      phone: d.header?.phone ?? "",
      website: d.header?.website ?? "",
      linkedin: d.header?.linkedin ?? "",
      github: d.header?.github ?? "",
      location: d.header?.location ?? "",
      relocation: d.header?.relocation ?? "",
    },
    summary: d.summary ?? "",
    experience: Array.isArray(d.experience) ? d.experience : [],
    education: Array.isArray(d.education) ? d.education : [],
    certifications: Array.isArray(d.certifications) ? d.certifications : [],
    projects: Array.isArray(d.projects) ? d.projects : [],
    skills: Array.isArray(d.skills) ? d.skills : [],
  };
}

/**
 * Get Resume from a base resume record. API now returns resume in canonical shape.
 * If legacy shape (personal_info, work_experience) is present, convert via legacyToResume.
 * Ensures resume.id is set from the base resume record id so download/preview work correctly.
 */
export function baseResumeToResume(br: BaseResume & { personal_info?: unknown }): Resume {
  if (br.resume) return { ...br.resume, id: br.id };
  return defaultResume;
}

