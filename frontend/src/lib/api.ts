export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const { headers, ...rest } = options;

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      credentials: "include",
      ...rest,
      headers: { "Content-Type": "application/json", ...headers },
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

export interface SessionResponse {
  user: AuthUser;
  tenant_name: string;
}

export function getSession(headers?: HeadersInit) {
  return request<SessionResponse>("/api/auth/session", {
    method: "GET",
    cache: "no-store",
    headers,
  });
}

export function logoutUser() {
  return request<null>("/api/auth/logout", { method: "POST" });
}

export interface Plan {
  plan_id: string;
  plan_name: string;
  scope: string;
  default_max_data_sources: number;
  default_max_dq_rules: number;
  default_max_monitored_tables: number;
}

export function getPlans(headers?: HeadersInit) {
  return request<Plan[]>("/api/plans", { method: "GET", cache: "no-store", headers });
}

export interface Product {
  product_id: string;
  product_name: string;
}

export function getProducts(headers?: HeadersInit) {
  return request<Product[]>("/api/products", { method: "GET", cache: "no-store", headers });
}

export interface BuyPlanPayload {
  plan_id: string;
  product_id: string;
  full_name: string;
  email: string;
  organization_name: string;
  phone?: string;
  notes?: string;
}

export interface License {
  license_id: string;
  product_id: string;
  plan_id: string;
  tenant_id: string;
  user_id: string;
  license_key: string;
  is_active: boolean;
  expires_at: string | null;
}

export interface BuyPlanResponse {
  message: string;
  license: License;
}

export function createLicense(payload: BuyPlanPayload) {
  return request<BuyPlanResponse>("/api/licenses", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getMyLicenses(headers?: HeadersInit) {
  return request<License[]>("/api/licenses/me", { method: "GET", cache: "no-store", headers });
}

export interface UpgradeLicensePayload {
  existing_license_key: string;
  new_plan_id: string;
}

export interface UpgradeLicenseResponse {
  message: string;
  license: License;
}

export function upgradeLicense(payload: UpgradeLicensePayload) {
  return request<UpgradeLicenseResponse>("/api/licenses/upgrade", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
