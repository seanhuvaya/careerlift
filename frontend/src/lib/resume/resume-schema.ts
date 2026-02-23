import { z } from "zod";

/** Zod schema for Resume form validation; field names match canonical schema. */
export const headerSchema = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  website: z.string(),
  linkedin: z.string(),
  github: z.string(),
  location: z.string(),
  relocation: z.string(),
});

export const experienceItemSchema = z.object({
  id: z.number(),
  organization: z.string(),
  location: z.string(),
  position: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  current: z.boolean(),
  highlights: z.array(z.string()),
});

export const educationItemSchema = z.object({
  school: z.string(),
  degree: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  location: z.string(),
});

export const certificationItemSchema = z.object({
  title: z.string(),
  date: z.string(),
});

export const projectItemSchema = z.object({
  name: z.string(),
  highlights: z.array(z.string()),
  githubLink: z.string(),
  websiteLink: z.string(),
});

export const skillGroupSchema = z.object({
  category: z.string(),
  items: z.array(z.string()),
});

export const resumeSchema = z.object({
  version: z.string(),
  header: headerSchema,
  summary: z.string(),
  experience: z.array(experienceItemSchema),
  education: z.array(educationItemSchema),
  certifications: z.array(certificationItemSchema),
  projects: z.array(projectItemSchema),
  skills: z.array(skillGroupSchema),
});

export type ResumeFormValues = z.infer<typeof resumeSchema>;
