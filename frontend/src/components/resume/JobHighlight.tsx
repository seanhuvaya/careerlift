"use client";

import { useState, useEffect } from "react";
import type { ExperienceItem } from "@/types/resume";

/** Format dates for display (e.g. "2020 – Present"). */
function formatDates(startDate: string, endDate: string): string {
  const end = endDate?.trim()?.toLowerCase() === "present" ? "Present" : (endDate?.trim() || "Present");
  return `${startDate?.trim() || "—"} – ${end}`;
}

export interface JobHighlightProps {
  entry: ExperienceItem;
  isEditable?: boolean;
  onChange?: (updatedEntry: ExperienceItem) => void;
}

export function JobHighlight({ entry, isEditable = false, onChange }: JobHighlightProps) {
  const [localHighlights, setLocalHighlights] = useState(entry.highlights ?? []);

  useEffect(() => {
    setLocalHighlights(entry.highlights ?? []);
  }, [entry.highlights]);

  const updateEntry = (patch: Partial<ExperienceItem>) => {
    const updated = { ...entry, ...patch };
    onChange?.(updated);
  };

  const datesStr = formatDates(entry.startDate ?? "", entry.endDate ?? "");

  return (
    <div className="mb-8 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border-l-4 border-blue-500">
      <div className="flex justify-between items-start mb-4">
        <input
          defaultValue={entry.organization}
          className="text-xl font-bold text-gray-900 bg-transparent border-none focus:outline-none w-1/2"
          readOnly={!isEditable}
          onChange={(e) => isEditable && updateEntry({ organization: e.target.value })}
        />
        <input
          defaultValue={datesStr}
          className="text-sm text-gray-500 bg-transparent border-none focus:outline-none w-1/4 text-right"
          readOnly={!isEditable}
          onChange={(e) => isEditable && updateEntry({ endDate: e.target.value })}
        />
      </div>
      <div className="mb-4">
        <input
          defaultValue={entry.position}
          className="text-lg font-semibold text-gray-800 bg-transparent border-none focus:outline-none"
          readOnly={!isEditable}
          placeholder="Job Title"
          onChange={(e) => isEditable && updateEntry({ position: e.target.value })}
        />
      </div>
      <ul className="space-y-2">
        {localHighlights.map((highlight: string, i: number) => (
          <li key={i} className="flex items-start group">
            <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0" />
            {isEditable ? (
              <textarea
                value={highlight}
                onChange={(e) => {
                  const newHighlights = [...localHighlights];
                  newHighlights[i] = e.target.value;
                  setLocalHighlights(newHighlights);
                  updateEntry({ highlights: newHighlights });
                }}
                className="w-full bg-transparent border-none focus:outline-none resize-none text-gray-700 leading-relaxed min-h-[1.25rem]"
                rows={1}
              />
            ) : (
              <span className="text-gray-700 leading-relaxed">{highlight}</span>
            )}
          </li>
        ))}
        {isEditable && (
          <li>
            <button
              type="button"
              className="text-blue-500 hover:text-blue-700 text-sm mt-2"
              onClick={() => {
                const newHighlights = [...localHighlights, ""];
                setLocalHighlights(newHighlights);
                updateEntry({ highlights: newHighlights });
              }}
            >
              + Add highlight
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}
