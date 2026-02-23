"use client";

import { cn } from "@/lib/utils";

const STEPS = [
  { id: 0, label: "Personal" },
  { id: 1, label: "Education" },
  { id: 2, label: "Experience" },
  { id: 3, label: "Skills" },
  { id: 4, label: "Projects" },
  { id: 5, label: "Summary & Upload" },
];

interface StepperProps {
  currentStep: number;
  className?: string;
}

export function Stepper({ currentStep, className }: StepperProps) {
  return (
    <nav aria-label="Progress" className={cn("w-full", className)}>
      <ol className="flex items-center justify-between gap-2">
        {STEPS.map((step, index) => {
          const isComplete = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          return (
            <li
              key={step.id}
              className={cn(
                "flex flex-1 items-center after:content-[''] last:after:hidden",
                index < STEPS.length - 1 && "after:ml-2 after:h-0.5 after:flex-1 after:rounded",
                index < STEPS.length - 1 && (isComplete ? "after:bg-primary" : "after:bg-muted")
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-medium transition-colors",
                  isCurrent && "border-primary bg-primary text-primary-foreground",
                  isComplete && !isCurrent && "border-primary bg-primary text-primary-foreground",
                  !isCurrent && !isComplete && "border-muted-foreground/30 bg-background"
                )}
              >
                {isComplete && !isCurrent ? step.id + 1 : step.id + 1}
              </div>
              <span
                className={cn(
                  "ml-2 hidden text-sm font-medium sm:inline",
                  isCurrent ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export { STEPS };
