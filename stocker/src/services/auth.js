import { api, setToken, clearToken } from "./apiClient";

export async function login(username, password) {
  const data = await api.request("/api/auth/login", {
    method: "POST",
    auth: false,
    body: { username, password },
  });
  if (data.token) setToken(data.token);
  return data;
}

export async function register(username, password) {
  const data = await api.request("/api/auth/register", {
    method: "POST",
    auth: false,
    body: { username, password },
  });
  if (data.token) setToken(data.token);
  return data;
}

export function logout() {
  clearToken();
}
