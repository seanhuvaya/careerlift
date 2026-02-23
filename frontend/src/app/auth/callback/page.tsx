"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { createApiClient } from "@/lib/api-client";

export default function AuthCallbackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { setTokens, isAuthenticated } = useAuth();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const code = searchParams.get("code");
    if (!code) {
      setError("Missing authorization code");
      return;
    }
    const redirectUri =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : "";
    const client = createApiClient(null, null);
    client
      .exchangeCodeForToken(code, redirectUri)
      .then((data) => {
        setTokens(data.access_token);
        router.replace("/dashboard");
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Sign-in failed");
      });
  }, [searchParams, setTokens, router]);

  if (isAuthenticated) {
    router.replace("/dashboard");
    return null;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-destructive">{error}</p>
        <a href="/login" className="text-primary underline">
          Back to login
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-muted-foreground">Completing sign-in…</p>
    </div>
  );
}
