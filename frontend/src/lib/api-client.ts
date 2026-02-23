import type {
  BaseResume,
  BaseResumeCreate,
  Job,
  JobCreate,
  JobUpdate,
  ResumeParseResponse,
  TailorRequest,
  TailorResponse,
  TokenResponse,
} from "./api-types";

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

type TokenGetter = () => string | null;
type RefreshFn = () => Promise<boolean>;

async function request<T>(
  path: string,
  options: RequestInit,
  getToken: TokenGetter | null,
  refresh: RefreshFn | null
): Promise<T> {
  const url = `${getBaseUrl()}${path}`;
  const token = getToken?.() ?? null;
  const headers: HeadersInit = {
    ...(options.headers as Record<string, string>),
    ...(options.body && typeof options.body === "string"
      ? { "Content-Type": "application/json" }
      : {}),
  };
  if (token) (headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;

  const doFetch = () =>
    fetch(url, { ...options, headers, credentials: "include" });

  let res = await doFetch();
  if (res.status === 401 && refresh && getToken) {
    const ok = await refresh();
    if (ok) {
      const newToken = getToken();
      if (newToken) {
        (headers as Record<string, string>)["Authorization"] = `Bearer ${newToken}`;
        res = await fetch(url, { ...options, headers, credentials: "include" });
      }
    }
  }
  return handleResponse<T>(res);
}

export function createApiClient(
  getToken: TokenGetter | null,
  refresh: RefreshFn | null
) {
  return {
    async parseResume(file: File): Promise<ResumeParseResponse> {
      const formData = new FormData();
      formData.append("file", file);
      const token = getToken?.();
      const res = await fetch(`${getBaseUrl()}/parse-resume`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
        credentials: "include",
      });
      return handleResponse<ResumeParseResponse>(res);
    },

    async listBaseResumes(): Promise<BaseResume[]> {
      return request("/base-resumes", { method: "GET" }, getToken, refresh);
    },

    async createBaseResume(data: BaseResumeCreate): Promise<BaseResume> {
      return request("/base-resumes", {
        method: "POST",
        body: JSON.stringify(data),
      }, getToken, refresh);
    },

    async updateBaseResume(
      id: string,
      data: Partial<BaseResumeCreate>
    ): Promise<BaseResume> {
      return request(`/base-resumes/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }, getToken, refresh);
    },

    async deleteBaseResume(id: string): Promise<void> {
      return request(`/base-resumes/${id}`, { method: "DELETE" }, getToken, refresh);
    },

    async getBaseResume(id: string): Promise<BaseResume> {
      return request(`/base-resumes/${id}`, { method: "GET" }, getToken, refresh);
    },

    async tailorResume(params: {
      resume: import("./api-types").TailorRequest["resume"];
      job_description: string;
      tone?: string;
      focusKeywords?: string[];
    }): Promise<TailorResponse> {
      const body: TailorRequest = {
        resume: params.resume,
        job_description: params.job_description,
        tone: params.tone,
        focus_keywords: params.focusKeywords,
      };
      return request("/tailor-resume", {
        method: "POST",
        body: JSON.stringify(body),
      }, getToken, refresh);
    },

    async listJobs(): Promise<Job[]> {
      return request("/jobs", { method: "GET" }, getToken, refresh);
    },

    async createJob(data: JobCreate): Promise<Job> {
      return request("/jobs", {
        method: "POST",
        body: JSON.stringify(data),
      }, getToken, refresh);
    },

    async updateJob(id: string, data: JobUpdate): Promise<Job> {
      return request(`/jobs/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }, getToken, refresh);
    },

    async getJob(id: string): Promise<Job> {
      return request(`/jobs/${id}`, { method: "GET" }, getToken, refresh);
    },

    async healthCheck(): Promise<{ status: string }> {
      const res = await fetch(`${getBaseUrl()}/health`);
      return handleResponse<{ status: string }>(res);
    },

    async exchangeCodeForToken(
      code: string,
      redirectUri: string
    ): Promise<TokenResponse> {
      const res = await fetch(`${getBaseUrl()}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ code, redirect_uri: redirectUri }),
      });
      return handleResponse<TokenResponse>(res);
    },

    async getMe(token: string): Promise<{ id: string; email: string; name: string; created_at: string; has_base_resumes: boolean }> {
      const res = await fetch(`${getBaseUrl()}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return handleResponse(res);
    },
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;
