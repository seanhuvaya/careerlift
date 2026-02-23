"use client";

import type { Resume } from "@/types/resume";
import { Header } from "./sections/Header";
import { Summary } from "./sections/Summary";
import { Experience } from "./sections/Experience";
import { Education } from "./sections/Education";
import { Certifications } from "./sections/Certifications";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

interface ResumeTemplateProps {
  data: Resume;
  className?: string;
}

export function ResumeTemplate({ data }: ResumeTemplateProps) {
  return (
    <main className="min-h-screen mx-auto max-w-210.25 bg-white text-neutral-900 w-full p-4">
      <Header data={data.header} />
      {data.summary && <Summary text={data.summary} />}
      {data.experience && data.experience.length > 0 && <Experience data={data.experience} />}
      {data.education && data.education.length > 0 && <Education data={data.education} />}
      {data.certifications && data.certifications.length > 0 && <Certifications data={data.certifications} />}
      {data.projects && data.projects.length > 0 && <Projects data={data.projects} />}
      {data.skills && data.skills.length > 0 && <Skills data={data.skills} />}
    </main>
  );
}
