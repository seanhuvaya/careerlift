"use client";

import type { ExperienceItem } from "@/types/resume";
import { ExperienceItem as ExperienceItemComponent } from "./ExperienceItem";

interface ExperienceProps {
  data: ExperienceItem[];
}

export function Experience({ data }: ExperienceProps) {
  if (!data?.length) return null;
  return (
    <section className="text-xs mb-1">
      <h2 className="font-semibold tracking-wide uppercase text-neutral-800 border-b border-neutral-200">
        Experience
      </h2>
      <div className="mt-2 space-y-1">
        {data.map((item) => (
          <ExperienceItemComponent key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
