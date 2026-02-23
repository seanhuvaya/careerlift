/**
 * Date helpers for resume display.
 */

export function hasGraduated(graduationDate?: string): boolean {
  if (!graduationDate?.trim()) return false;
  const year = parseInt(graduationDate.replace(/\D/g, "").slice(0, 4), 10);
  if (Number.isNaN(year)) return false;
  return year < new Date().getFullYear();
}

export function getCompanyDateRange(startDate: string, endDate?: string): string {
  const start = startDate?.trim() || "—";
  const end = endDate?.trim()?.toLowerCase() === "present" ? "Present" : (endDate?.trim() || "Present");
  return `${start} – ${end}`;
}
