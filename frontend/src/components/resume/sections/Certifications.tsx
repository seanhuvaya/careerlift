"use client";

import type { CertificationItem } from "@/types/resume";

interface CertificationsProps {
  data: CertificationItem[];
}

export function Certifications({ data }: CertificationsProps) {
  if (!data?.length) return null;
  return (
    <section className="text-xs mb-1">
      <h2 className="font-semibold tracking-wide uppercase text-neutral-800 border-b border-neutral-200">
        Certifications
      </h2>
      <div className="mt-2 space-y-1 text-xs">
        {data.map((c, i) => (
          <div key={i} className="flex items-baseline justify-between gap-3 text-xs">
            <div>{c.title}</div>
            <div className="text-xs text-neutral-900 whitespace-nowrap">{c.date}</div>
          </div>
        ))}
      </div>
    </section>  
  );
}
