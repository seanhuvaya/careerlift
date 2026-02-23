"use client";

import type { EducationItem } from "@/types/resume";
import { EducationItem as EducationItemComponent } from "./EducationItem";

interface EducationProps {
  data: EducationItem[];
}

export function Education({ data }: EducationProps) {
  if (!data?.length) return null;
  return (
    <section className="text-xs mb-1">
      <h2 className="font-semibold tracking-wide uppercase text-neutral-800 border-b border-neutral-200">
        Education
      </h2>
      <div className="mt-2 space-y-1 text-xs">
        {data.map((ed, i) => (
          <EducationItemComponent key={i} data={ed} />
        ))}
      </div>
    </section>
  );
}
