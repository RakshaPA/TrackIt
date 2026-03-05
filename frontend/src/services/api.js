// frontend/src/services/api.js
// Centralised API calls with JWT token handling

const BASE = "/api";

function getToken() {
  return localStorage.getItem("access");
}

async function refreshToken() {
  const refresh = localStorage.getItem("refresh");
  if (!refresh) throw new Error("No refresh token");
  const res = await fetch(`${BASE}/token/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });
  if (!res.ok) throw new Error("Session expired");
  const data = await res.json();
  localStorage.setItem("access", data.access);
  return data.access;
}

async function request(method, path, body = null, retry = true) {
  let token = getToken();
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const opts = { method, headers };
  if (body) opts.body = JSON.stringify(body);

  let res = await fetch(`${BASE}${path}`, opts);

  // Try token refresh once on 401
  if (res.status === 401 && retry) {
    try {
      token = await refreshToken();
      headers["Authorization"] = `Bearer ${token}`;
      res = await fetch(`${BASE}${path}`, { ...opts, headers });
    } catch {
      localStorage.clear();
      window.location.href = "/login";
      return;
    }
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || Object.values(err)[0] || `Error ${res.status}`);
  }

  // 204 No Content
  if (res.status === 204) return null;
  return res.json();
}

// ── Auth ──────────────────────────────────────
export const authAPI = {
  login:    (data) => request("POST", "/token/",    data),
  refresh:  (data) => request("POST", "/token/refresh/", data),
  register: (data) => request("POST", "/register/", data),
};

// ── Bugs / Issues ─────────────────────────────
export const bugAPI = {
  list:     ()     => request("GET",    "/issues/"),
  create:   (data) => request("POST",   "/issues/",       data),
  get:      (id)   => request("GET",    `/issues/${id}/`),
  update:   (id, data) => request("PATCH", `/issues/${id}/`, data),
  delete:   (id)   => request("DELETE", `/issues/${id}/`),
};

// ── Users ─────────────────────────────────────
export const userAPI = {
  list:     ()  => request("GET", "/users/"),
  me:       ()  => request("GET", "/users/me/"),
  developers: () => request("GET", "/users/?role=developer"),
};

// ── Helpers ───────────────────────────────────
export function getCurrentUser() {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return {
      id:       payload.user_id,
      username: payload.username,
      email:    payload.email,
      role:     payload.role,
      name:     payload.name || payload.username,
    };
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.clear();
  window.location.href = "/login";
}