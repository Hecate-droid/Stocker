import { api } from "./apiClient";

export const inventoryApi = {
  stock: () => api.request("/api/stock"),
  movements: () => api.request("/api/movements"),
  createMovement: (payload) => api.request("/api/movements", { method: "POST", body: payload }),
};
