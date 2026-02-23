"use client";

import type { ExperienceItem as ExperienceItemType } from "@/types/resume";
import { getCompanyDateRange } from "@/lib/resume/dates";

interface ExperienceItemProps {
  item: ExperienceItemType;
}

export function ExperienceItem({ item }: ExperienceItemProps) {
  const dateRange = getCompanyDateRange(item.startDate, item.endDate);
  return (
    <div className="break-inside-avoid">
      <h3 className="font-bold">{item.position} - <span className="font-semibold italic">{item.organization}</span></h3>
      <p className="font-semibold text-neutral-800">{item.location} | {dateRange}</p>
      {item.highlights?.length > 0 && (
        <ul className="list-disc pl-5 text-justify text-neutral-800">
          {item.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}
    </div>


  );
}
