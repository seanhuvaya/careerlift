"use client";

import type { ProjectItem } from "@/types/resume";
import { FaGithub, FaGlobe } from "react-icons/fa";

interface ProjectsProps {
  data: ProjectItem[];
}

export function Projects({ data }: ProjectsProps) {
  if (!data?.length) return null;

  return (
    <section className="text-xs mb-1">
      <h2 className="font-semibold tracking-wide uppercase text-neutral-800 border-b border-neutral-200">Projects</h2>
      <div className="mt-2 space-y-3">
        {data.map((p, i) => (
          <div key={i}>
            <div className="flex items-center gap-1">
              <p className="font-bold">{p.name}</p>
              {
                (p.githubLink || p.websiteLink) && (
                  <>
                    <span>|</span>
                    <div className="flex items-center text-xs gap-2">
                      {p.githubLink && (
                        <a href={p.githubLink} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline flex items-center gap-1">
                          <FaGithub />
                          GitHub
                        </a>
                      )}
                      {p.websiteLink && (
                        <a href={p.websiteLink} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline flex items-center gap-1">
                          <FaGlobe />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </>
                )
              }
            </div>
            {p.highlights?.length > 0 && (
              <ul className="list-disc pl-5 text-justify text-neutral-800">
                {p.highlights.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
