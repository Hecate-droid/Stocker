import { api } from "./apiClient";

export const warehousesApi = {
  list: () => api.request("/api/warehouses"),
  get: (id) => api.request(`/api/warehouses/${id}`),
  create: (payload) => api.request("/api/warehouses", { method: "POST", body: payload }),
  update: (id, payload) => api.request(`/api/warehouses/${id}`, { method: "PUT", body: payload }),
  remove: (id) => api.request(`/api/warehouses/${id}`, { method: "DELETE" }),
};
