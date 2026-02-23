"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, LogOut, User } from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { Button } from "@/components/ui/button";

const appLink = { href: "/dashboard", label: "Dashboard", icon: Home };

export function Nav() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();

  const isHome = pathname === "/";
  return (
    <nav
      className={cn(
        "sticky top-0 z-40 border-b transition-colors",
        isHome ? "border-slate-200/60 bg-white/80 backdrop-blur-sm" : "border-border bg-card"
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-lg font-semibold text-foreground hover:text-foreground/90"
          >
            Careerlift
          </Link>
          {isAuthenticated && (() => {
            const Icon = appLink.icon;
            return (
              <Link
                href={appLink.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  pathname === appLink.href
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {appLink.label}
              </Link>
            );
          })()}
        </div>
        <div className="flex items-center gap-2">
          {isAuthenticated && user ? (
            <>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                {user.name || user.email}
              </span>
              <Button variant="ghost" size="sm" onClick={() => logout()}>
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button asChild size="sm" className={isHome ? "bg-slate-900 text-white hover:bg-slate-800" : ""}>
              <Link href="/login">Sign in</Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
