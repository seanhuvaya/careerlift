import type { Resume, ExperienceItem, ProjectItem } from "@/types/resume";

/**
 * Format a single experience item as plain text (for copy/download).
 */
export function experienceItemToText(item: ExperienceItem): string {
  const end = item.endDate?.trim()?.toLowerCase() === "present" ? "Present" : (item.endDate?.trim() || "Present");
  const dates = `${item.startDate?.trim() || "—"} – ${end}`;
  const lines = [
    item.organization,
    `${item.position} | ${dates}`,
    ...(item.highlights ?? []).map((h) => `• ${h}`),
  ];
  return lines.join("\n");
}

/**
 * Format a project as plain text.
 */
export function projectItemToText(p: ProjectItem): string {
  const lines = [p.name, ...(p.highlights ?? []).map((h) => `• ${h}`)];
  return lines.join("\n");
}

/**
 * Convert full Resume to plain text for copy/download.
 */
export function resumeToText(resume: Resume): string {
  const lines: string[] = [];
  if (resume.summary) {
    lines.push(`Summary: ${resume.summary}`, "");
  }
  lines.push("Experience", "");
  for (const e of resume.experience ?? []) {
    lines.push(experienceItemToText(e), "");
  }
  if (resume.projects?.length) {
    lines.push("Projects", "");
    for (const p of resume.projects) {
      lines.push(projectItemToText(p), "");
    }
  }
  if (resume.skills?.length) {
    const flat = resume.skills.flatMap((g) => g.items ?? []);
    if (flat.length) lines.push("Skills: " + flat.join(", "));
  }
  return lines.join("\n").trim();
}
