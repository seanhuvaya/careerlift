"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { UserProfile } from "@/lib/api-types";

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type AuthState = {
  user: UserProfile | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
};

type AuthContextValue = AuthState & {
  login: () => void;
  logout: () => Promise<void>;
  setTokens: (accessToken: string) => void;
  refreshToken: () => Promise<boolean>;
  getAccessToken: () => string | null;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const getAccessToken = useCallback(() => accessToken, [accessToken]);

  const refreshToken = useCallback(async (): Promise<boolean> => {
    try {
      const res = await fetch(`${getBaseUrl()}/auth/refresh`, {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) return false;
      const data = await res.json();
      const token = data.access_token;
      setAccessToken(token);
      if (typeof window !== "undefined" && token) {
        sessionStorage.setItem("careerlift_access_token", token);
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  const fetchUser = useCallback(async (token: string) => {
    const res = await fetch(`${getBaseUrl()}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return res.json() as Promise<UserProfile>;
  }, []);

  useEffect(() => {
    let token: string | null = null;
    if (typeof window !== "undefined") {
      token = sessionStorage.getItem("careerlift_access_token");
    }
    if (token) {
      setAccessToken(token);
      fetchUser(token)
        .then((u) => {
          setUser(u);
          if (!u) setAccessToken(null);
        })
        .catch(() => setAccessToken(null))
        .finally(() => setIsLoading(false));
      return;
    }
    refreshToken().then(async (ok) => {
      if (ok && typeof window !== "undefined") {
        const t = sessionStorage.getItem("careerlift_access_token");
        if (t) {
          const u = await fetchUser(t);
          setUser(u);
        }
      }
      setIsLoading(false);
    });
  }, [fetchUser, refreshToken]);

  const setTokens = useCallback(
    (accessToken: string) => {
      setAccessToken(accessToken);
      if (typeof window !== "undefined") {
        sessionStorage.setItem("careerlift_access_token", accessToken);
      }
      fetchUser(accessToken).then(setUser);
    },
    [fetchUser]
  );

  const login = useCallback(() => {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    if (!clientId) {
      window.alert("Google OAuth not configured (NEXT_PUBLIC_GOOGLE_CLIENT_ID)");
      return;
    }
    const redirectUri =
      typeof window !== "undefined"
        ? `${window.location.origin}/auth/callback`
        : "";
    const scope = encodeURIComponent("openid email profile");
    const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${scope}`;
    window.location.href = url;
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    setAccessToken(null);
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("careerlift_access_token");
    }
    try {
      await fetch(`${getBaseUrl()}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } catch {}
  }, []);

  const value: AuthContextValue = {
    user,
    accessToken,
    isAuthenticated: !!user && !!accessToken,
    isLoading,
    login,
    logout,
    setTokens,
    refreshToken,
    getAccessToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
