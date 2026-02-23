"use client";

import type { SkillGroup } from "@/types/resume";

interface SkillsProps {
  data: SkillGroup[];
}

export function Skills({ data }: SkillsProps) {
  if (!data?.length) return null;
  return (
    <section className="text-xs mb-1">
      <h2 className="font-semibold tracking-wide uppercase text-neutral-800 border-b border-neutral-200">
        Skills
      </h2>
      <div className="mt-1">
        {data.map((group, i) => (
          <div key={i}>
            {group.category && (
              <span className="font-medium text-neutral-900">{group.category}: </span>
            )}
            {group.items?.length > 0 ? <span className="text-neutral-800">{group.items?.join(", ")}</span> : <span className="text-neutral-800">—</span>}
          </div>
        ))}
      </div>
    </section>
  );
}
