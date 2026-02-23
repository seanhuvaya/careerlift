"use client";

import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface OnboardingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OnboardingModal({ open, onOpenChange }: OnboardingModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showClose={true}>
        <DialogHeader>
          <DialogTitle>Create your first base resume</DialogTitle>
          <DialogDescription>
            You need at least one base resume before you can tailor for jobs. You can upload an existing resume (PDF or DOCX) or build one from scratch.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 py-4">
          <Button asChild>
            <Link href="/builder/new" onClick={() => onOpenChange(false)}>
              Upload resume or build from scratch
            </Link>
          </Button>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            I&apos;ll do this later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
