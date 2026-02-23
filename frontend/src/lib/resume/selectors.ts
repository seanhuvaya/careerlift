import type { Resume } from "./schema";

export function getLatestJobTitle(resume: Resume): string | null {
  const first = resume.experience?.[0];
  return first?.position ?? null;
}
