import { z } from "zod";

export const personalInfoSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email").or(z.literal("")),
  phone: z.string(),
  location: z.string(),
  linkedin: z.string(),
  portfolio: z.string(),
});

export const educationEntrySchema = z.object({
  institution: z.string(),
  degree: z.string(),
  field: z.string(),
  start_date: z.string(),
  end_date: z.string(),
  description: z.string(),
});

export const workExperienceEntrySchema = z.object({
  company: z.string(),
  title: z.string(),
  location: z.string(),
  start_date: z.string(),
  end_date: z.string(),
  description: z.string(),
  bullets: z.array(z.string()),
});

export const projectEntrySchema = z.object({
  name: z.string(),
  url: z.string(),
  description: z.string(),
  technologies: z.array(z.string()),
});

export const baseResumeFormSchema = z.object({
  label: z.string().min(1, "Label is required"),
  personal_info: personalInfoSchema,
  education: z.array(educationEntrySchema),
  work_experience: z.array(workExperienceEntrySchema),
  skills: z.array(z.string()),
  projects: z.array(projectEntrySchema),
  summary: z.string(),
});

export type BaseResumeFormValues = z.infer<typeof baseResumeFormSchema>;

export const defaultPersonalInfo = {
  name: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  portfolio: "",
};

export const defaultEducationEntry = {
  institution: "",
  degree: "",
  field: "",
  start_date: "",
  end_date: "",
  description: "",
};

export const defaultWorkEntry = {
  company: "",
  title: "",
  location: "",
  start_date: "",
  end_date: "",
  description: "",
  bullets: [] as string[],
};

export const defaultProjectEntry = {
  name: "",
  url: "",
  description: "",
  technologies: [] as string[],
};

export const defaultFormValues: BaseResumeFormValues = {
  label: "",
  personal_info: defaultPersonalInfo,
  education: [defaultEducationEntry],
  work_experience: [defaultWorkEntry],
  skills: [],
  projects: [defaultProjectEntry],
  summary: "",
};

const BUILDER_STORAGE_KEY = "careerlift-builder-draft";

export function loadBuilderDraft(): BaseResumeFormValues | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(BUILDER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BaseResumeFormValues;
    return baseResumeFormSchema.safeParse(parsed).success ? parsed : null;
  } catch {
    return null;
  }
}

export function saveBuilderDraft(values: BaseResumeFormValues): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BUILDER_STORAGE_KEY, JSON.stringify(values));
  } catch {}
}

export function clearBuilderDraft(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(BUILDER_STORAGE_KEY);
  } catch {}
}
