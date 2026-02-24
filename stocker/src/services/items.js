import { api } from "./apiClient";

export const itemsApi = {
  list: () => api.request("/api/items"),
  get: (id) => api.request(`/api/items/${id}`),
  create: (payload) => api.request("/api/items", { method: "POST", body: payload }),
  update: (id, payload) => api.request(`/api/items/${id}`, { method: "PUT", body: payload }),
  remove: (id) => api.request(`/api/items/${id}`, { method: "DELETE" }),
};
