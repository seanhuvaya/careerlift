/**
 * Canonical resume schema: single source of truth aligned with backend.
 * All resume state and API payloads use this shape.
 */

export interface Header {
  name: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  github: string;
  location: string;
  relocation: string;
}

export interface ExperienceItem {
  id: number;
  organization: string;
  location: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  highlights: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  date: string;
}

export interface ProjectItem {
  name: string;
  highlights: string[];
  githubLink: string;
  websiteLink: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Resume {
  id: string;
  version: string;
  header: Header;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
}

export const defaultHeader: Header = {
  name: "",
  email: "",
  phone: "",
  website: "",
  linkedin: "",
  github: "",
  location: "",
  relocation: "",
};

export const defaultResume: Resume = {
  id: "",
  version: "base",
  header: defaultHeader,
  summary: "",
  experience: [],
  education: [],
  certifications: [],
  projects: [],
  skills: [],
};
