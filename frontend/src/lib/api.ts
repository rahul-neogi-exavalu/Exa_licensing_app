export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    throw new ApiError(0, "Unable to reach the server. Please try again.");
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    // no body
  }

  if (!response.ok) {
    const detail =
      data && typeof data === "object" && "detail" in data
        ? String((data as { detail: unknown }).detail)
        : "Something went wrong. Please try again.";
    throw new ApiError(response.status, detail);
  }

  return data as T;
}

export interface AuthUser {
  user_id: string;
  tenant_id: string;
  email: string;
  full_name: string;
}

export interface RegisterPayload {
  tenant_name: string;
  domain?: string;
  email: string;
  full_name: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  user: AuthUser;
}

export function registerUser(payload: RegisterPayload) {
  return request<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function loginUser(payload: LoginPayload) {
  return request<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface Plan {
  plan_id: string;
  plan_name: string;
  scope: string;
  default_max_data_sources: number;
  default_max_dq_rules: number;
  default_max_monitored_tables: number;
}

export function getPlans() {
  return request<Plan[]>("/api/plans", { method: "GET", cache: "no-store" });
}
