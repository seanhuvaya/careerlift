/**
 * Resume schema: re-export canonical types from single source of truth.
 * Use for live preview, API payloads, and form state.
 */
export type {
  Header,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  ProjectItem,
  SkillGroup,
  Resume,
} from "@/types/resume";

export {
  defaultHeader,
  defaultResume,
} from "@/types/resume";
