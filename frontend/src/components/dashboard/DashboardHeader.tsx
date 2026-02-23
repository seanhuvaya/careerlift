"use client";

import { LogoNav, type DashboardTab } from "./LogoNav";
import { UserMenu } from "./UserMenu";
import { Menu, Briefcase, FileText, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DashboardHeaderProps {
  currentTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
}

export function DashboardHeader({ currentTab, onTabChange }: DashboardHeaderProps) {

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuItem onClick={() => onTabChange("jobs")}>
                <Briefcase className="mr-2 h-4 w-4" />
                Jobs
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onTabChange("resumes")}>
                <FileText className="mr-2 h-4 w-4" />
                Resumes
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onTabChange("history")}>
                <History className="mr-2 h-4 w-4" />
                History
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <LogoNav currentTab={currentTab} onTabChange={onTabChange} className="hidden lg:flex" />
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
