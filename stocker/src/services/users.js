import { api } from "./apiClient";

export const usersApi = {
  list: () => api.request("/api/users"),
};
