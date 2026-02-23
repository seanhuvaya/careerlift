"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Briefcase, FileText, History, ChevronDown, List, PlusCircle, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export type DashboardTab = "jobs" | "resumes" | "history";

interface LogoNavProps {
  currentTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  className?: string;
}

export function LogoNav({ currentTab, onTabChange, className }: LogoNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isDashboard = pathname === "/dashboard";

  const handleSelect = (tab: DashboardTab) => {
    if (isDashboard) onTabChange(tab);
    else router.push(`/dashboard?tab=${tab}`);
  };

  return (
    <nav className={cn("flex items-center gap-1", className)}>
      <Link
        href="/dashboard"
        className="mr-2 shrink-0 text-xl font-semibold text-slate-900 hover:text-slate-700"
      >
        RoleReady
      </Link>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-1 font-medium text-slate-700">
            <Briefcase className="h-4 w-4" />
            Jobs
            <ChevronDown className="h-4 w-4 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-52">
          <DropdownMenuItem onClick={() => handleSelect("jobs")}>
            <List className="mr-2 h-4 w-4" />
            View all jobs
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/jobs/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add new job
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/dashboard?tab=jobs&status=to_apply">
              Filter: To apply
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard?tab=jobs&status=applied">
              Filter: Applied
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-1 font-medium text-slate-700">
            <FileText className="h-4 w-4" />
            Resumes
            <ChevronDown className="h-4 w-4 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-52">
          <DropdownMenuItem onClick={() => handleSelect("resumes")}>
            <List className="mr-2 h-4 w-4" />
            View all base resumes
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/builder/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create new resume
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <Star className="mr-2 h-4 w-4" />
              Set primary resume
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-1 font-medium text-slate-700">
            <History className="h-4 w-4" />
            History
            <ChevronDown className="h-4 w-4 opacity-60" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-52">
          <DropdownMenuItem onClick={() => handleSelect("history")}>
            <List className="mr-2 h-4 w-4" />
            Recent tailoring runs
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleSelect("history")}>
            Tailoring analytics
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}
