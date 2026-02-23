"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface EditableSectionProps {
  title: string;
  preview: React.ReactNode;
  children: React.ReactNode;
  onSave: () => Promise<void>;
  saving?: boolean;
  className?: string;
}

export function EditableSection({
  title,
  preview,
  children,
  onSave,
  saving = false,
  className,
}: EditableSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const handleSave = async () => {
    await onSave();
    setExpanded(false);
  };

  return (
    <div className={cn("rounded-lg border border-slate-200 bg-white", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <p className="font-medium text-slate-900">{title}</p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setExpanded((e) => !e)}
          className="shrink-0"
        >
          <Pencil className="mr-1.5 h-3.5 w-3.5" />
          Edit
        </Button>
      </div>
      {!expanded && (
        <div className="border-t border-slate-100 px-4 py-3 text-sm text-slate-600">
          {preview}
        </div>
      )}
      {expanded && (
        <div className="border-t border-slate-200 bg-slate-50/50 p-4">
          {children}
          <div className="mt-4 flex justify-end">
            <Button onClick={handleSave} disabled={saving} size="sm">
              {saving ? "Saving…" : "Save section"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
