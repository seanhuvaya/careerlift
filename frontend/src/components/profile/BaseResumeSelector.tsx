"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Star, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { BaseResume } from "@/lib/api-types";
import { cn } from "@/lib/utils";

const PRIMARY_STORAGE_KEY = "careerlift-primary-resume-id";

export function getPrimaryResumeId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(PRIMARY_STORAGE_KEY);
}

export function setPrimaryResumeId(id: string | null): void {
  if (typeof window === "undefined") return;
  if (id) localStorage.setItem(PRIMARY_STORAGE_KEY, id);
  else localStorage.removeItem(PRIMARY_STORAGE_KEY);
}

interface BaseResumeSelectorProps {
  resumes: BaseResume[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  primaryId: string | null;
  onSetPrimary: (id: string) => void;
  label: string;
  onLabelChange: (label: string) => void;
  onDelete: (id: string) => void;
  className?: string;
}

export function BaseResumeSelector({
  resumes,
  selectedId,
  onSelect,
  primaryId,
  onSetPrimary,
  label,
  onLabelChange,
  onDelete,
  className,
}: BaseResumeSelectorProps) {
  const [editingLabel, setEditingLabel] = useState(false);
  const [editLabelValue, setEditLabelValue] = useState(label);
  const current = resumes.find((r) => r.id === selectedId);
  const displayLabel = current?.label ?? "Select a resume";
  const lastUpdated = current?.updated_at
    ? new Date(current.updated_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
    : null;

  const handleSaveLabel = () => {
    const v = editLabelValue.trim();
    if (v) onLabelChange(v);
    setEditingLabel(false);
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="min-w-[220px] justify-between">
              <span className="truncate">
                {displayLabel}
                {primaryId === selectedId && (
                  <span className="ml-2 text-xs font-normal text-amber-600">(primary)</span>
                )}
              </span>
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="max-h-[300px] overflow-auto">
            {resumes.map((r) => (
              <DropdownMenuItem
                key={r.id}
                onClick={() => onSelect(r.id)}
                className="flex items-center justify-between"
              >
                <span className="truncate">{r.label}</span>
                {primaryId === r.id && (
                  <Star className="ml-2 h-4 w-4 fill-amber-400 text-amber-500" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {selectedId && (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSetPrimary(selectedId)}
              className={cn("shrink-0", primaryId === selectedId && "text-amber-600")}
            >
              <Star className={cn("mr-1 h-4 w-4", primaryId === selectedId && "fill-amber-400")} />
              {primaryId === selectedId ? "Primary" : "Set Primary"}
            </Button>
          </>
        )}
      </div>
      {lastUpdated && (
        <p className="text-xs text-slate-500">Last updated {lastUpdated}</p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {editingLabel ? (
          <div className="flex gap-2">
            <Input
              value={editLabelValue}
              onChange={(e) => setEditLabelValue(e.target.value)}
              placeholder="Resume label"
              className="max-w-[200px]"
              onKeyDown={(e) => e.key === "Enter" && handleSaveLabel()}
            />
            <Button size="sm" onClick={handleSaveLabel}>Save</Button>
            <Button size="sm" variant="ghost" onClick={() => setEditingLabel(false)}>Cancel</Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setEditLabelValue(displayLabel);
              setEditingLabel(true);
            }}
            disabled={!selectedId}
          >
            <Pencil className="mr-1.5 h-3.5 w-3.5" />
            Edit Label
          </Button>
        )}
        {selectedId && (
          <Button
            variant="outline"
            size="sm"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => current && confirm("Delete this base resume?") && onDelete(selectedId)}
          >
            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
            Delete
          </Button>
        )}
      </div>
    </div>
  );
}
