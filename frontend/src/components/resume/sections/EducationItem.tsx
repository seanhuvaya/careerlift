"use client";

import type { EducationItem as EducationItemType } from "@/types/resume";

interface EducationItemProps {
  data: EducationItemType;
}

export function EducationItem({ data }: EducationItemProps) {
  const { school, location, degree, startDate, endDate } = data;
  const dateStr = [startDate, endDate].filter(Boolean).join(" – ") || endDate || startDate;
  return (
    <div className="break-inside-avoid">
      <div className="flex items-baseline justify-between gap-3 text-xs">
        <div>
          <p className="font-semibold text-neutral-800">{school}– {location && <span className="font-normal text-neutral-800">{location}</span>}</p>
          <p className="italic">{degree}</p>
        </div>
        <p className="text-xs text-neutral-900 whitespace-nowrap">{dateStr}</p>
      </div>

    </div>
  );
}
