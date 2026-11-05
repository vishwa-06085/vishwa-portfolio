const BASE = "/api";
export const resumeUrls = {
  view: `${BASE}/resume/view`,
  download: `${BASE}/resume/download`,
};

function getToken() {
  return localStorage.getItem("cms_token");
}

function authHeaders(isFormData = false) {
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (!isFormData) headers["Content-Type"] = "application/json";
  return headers;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, options);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || "Request failed");
  }
  return res.json();
}

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authApi = {
  login: (username: string, password: string) =>
    request<{ token: string; username: string }>("/auth/login", {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({ username, password }),
    }),
  me: () => request<{ username: string }>("/auth/me", { headers: authHeaders() }),
};

// ── Contact messages ─────────────────────────────────────────────────────────
export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const messagesApi = {
  submit: (data: { name: string; email: string; message: string; website: string }) =>
    request<{ message: string }>("/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  getAll: () =>
    request<ContactMessage[]>("/messages", { headers: authHeaders() }),
  setRead: (id: string, isRead: boolean) =>
    request<ContactMessage>(`/messages/${id}/read`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ isRead }),
    }),
  delete: (id: string) =>
    request<{ message: string }>(`/messages/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    }),
};

// ── Profile ──────────────────────────────────────────────────────────────────
export const profileApi = {
  get: () => request<any>("/profile"),
  update: (data: any) =>
    request<any>("/profile", { method: "PUT", headers: authHeaders(), body: JSON.stringify(data) }),
  uploadPhoto: (file: File) => {
    const fd = new FormData();
    fd.append("photo", file);
    return request<{ photoUrl: string }>("/profile/photo", { method: "POST", headers: authHeaders(true), body: fd });
  },
  uploadResume: (file: File) => {
    const fd = new FormData();
    fd.append("resume", file);
    return request<{ resumeUrl: string }>("/profile/resume", { method: "POST", headers: authHeaders(true), body: fd });
  },
};

// ── Projects ─────────────────────────────────────────────────────────────────
export const projectsApi = {
  getPublic: () => request<any[]>("/projects"),
  getAll: () => request<any[]>("/projects?all=true", { headers: authHeaders() }),
  create: (data: any, image?: File) => {
    const fd = new FormData();
    fd.append("data", JSON.stringify(data));
    if (image) fd.append("image", image);
    return request<any>("/projects", { method: "POST", headers: authHeaders(true), body: fd });
  },
  update: (id: string, data: any, image?: File) => {
    const fd = new FormData();
    fd.append("data", JSON.stringify(data));
    if (image) fd.append("image", image);
    return request<any>(`/projects/${id}`, { method: "PUT", headers: authHeaders(true), body: fd });
  },
  delete: (id: string) =>
    request<any>(`/projects/${id}`, { method: "DELETE", headers: authHeaders() }),
};

// ── Skills ───────────────────────────────────────────────────────────────────
export const skillsApi = {
  get: () => request<any[]>("/skills"),
  create: (data: any) =>
    request<any>("/skills", { method: "POST", headers: authHeaders(), body: JSON.stringify(data) }),
  update: (id: string, data: any) =>
    request<any>(`/skills/${id}`, { method: "PUT", headers: authHeaders(), body: JSON.stringify(data) }),
  delete: (id: string) =>
    request<any>(`/skills/${id}`, { method: "DELETE", headers: authHeaders() }),
};

// ── Certificates ─────────────────────────────────────────────────────────────
export const certificatesApi = {
  get: () => request<any[]>("/certificates"),
  create: (data: any, image?: File) => {
    const fd = new FormData();
    fd.append("data", JSON.stringify(data));
    if (image) fd.append("image", image);
    return request<any>("/certificates", { method: "POST", headers: authHeaders(true), body: fd });
  },
  update: (id: string, data: any, image?: File) => {
    const fd = new FormData();
    fd.append("data", JSON.stringify(data));
    if (image) fd.append("image", image);
    return request<any>(`/certificates/${id}`, { method: "PUT", headers: authHeaders(true), body: fd });
  },
  delete: (id: string) =>
    request<any>(`/certificates/${id}`, { method: "DELETE", headers: authHeaders() }),
};

// ── Education ────────────────────────────────────────────────────────────────
export const educationApi = {
  get: () => request<any[]>("/education"),
  create: (data: any) =>
    request<any>("/education", { method: "POST", headers: authHeaders(), body: JSON.stringify(data) }),
  update: (id: string, data: any) =>
    request<any>(`/education/${id}`, { method: "PUT", headers: authHeaders(), body: JSON.stringify(data) }),
  delete: (id: string) =>
    request<any>(`/education/${id}`, { method: "DELETE", headers: authHeaders() }),
};

// ── Experience ───────────────────────────────────────────────────────────────
export const experienceApi = {
  get: () => request<any[]>("/experience"),
  create: (data: any) =>
    request<any>("/experience", { method: "POST", headers: authHeaders(), body: JSON.stringify(data) }),
  update: (id: string, data: any) =>
    request<any>(`/experience/${id}`, { method: "PUT", headers: authHeaders(), body: JSON.stringify(data) }),
  delete: (id: string) =>
    request<any>(`/experience/${id}`, { method: "DELETE", headers: authHeaders() }),
};
