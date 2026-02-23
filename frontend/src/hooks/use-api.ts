"use client";

import { useMemo } from "react";
import { useAuth } from "@/contexts/auth-context";
import { createApiClient } from "@/lib/api-client";

export function useApi() {
  const { getAccessToken, refreshToken } = useAuth();
  return useMemo(
    () => createApiClient(getAccessToken, refreshToken),
    [getAccessToken, refreshToken]
  );
}
