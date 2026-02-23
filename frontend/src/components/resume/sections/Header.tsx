"use client";

import type { Header as HeaderType } from "@/types/resume";
import { FaLinkedin, FaGithub, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaGlobe } from "react-icons/fa";

interface HeaderProps {
  data: HeaderType;
}

export function Header({ data }: HeaderProps) {
  const { name, email, phone, linkedin, github, website, location, relocation } = data;
  const links: { icon: React.ReactNode; href: string; label: string }[] = [];
  if (linkedin?.trim()) links.push({ icon: <FaLinkedin />, href: linkedin, label: "LinkedIn" });
  if (github?.trim()) links.push({ icon: <FaGithub />, href: github, label: "GitHub" });
  if (website?.trim()) links.push({ icon: <FaGlobe />, href: website, label: "Website" });

  return (
    <header className="mb-1">
      <div className="grid grid-cols-4 items-start w-full">
        <h1 className="text-4xl text-center col-span-3 font-lato font-bold">{name || "Your Name"}</h1>

        <div className="text-xs">
          {location && <div className="flex items-center gap-1">
            <span className="text-xs text-blue-500">
              <FaMapMarkerAlt />
            </span>
            <span>{location}</span>
          </div>}
          {relocation && <span className="text-slate-500">({relocation})</span>}
        </div>
      </div>

      <div className="grid grid-cols- gap-x-2">
        <div className="mt-1 flex justify-between text-slate-600">
          {email && <div className="flex text-sm items-center gap-2">
            <span className="text-xs text-blue-500">
              <FaEnvelope />
            </span>
            <a href={`mailto:${email}`} className="hover:underline">{email}</a>
          </div>}
          {phone && <div className="flex text-sm items-center col-span-2 gap-2">
            <span className="text-xs text-blue-500">
              <FaPhoneAlt />
            </span>
            <span>{phone}</span>
          </div>}
        </div>
        {links.length > 0 && (
          <div className="mt-1 col-span-2 flex items-center justify-between">
            {links.map(({ href, label, icon }) => (
              <div key={label} className="flex text-sm items-center gap-2">
                <span className="text-xs text-blue-500">
                  {icon}
                </span>
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                  {label}
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
