import axios from "axios";
import { buildApiBaseUrl, isPublicApiRequest } from "./apiRequestPolicy.js";

const api = axios.create({
  baseURL: buildApiBaseUrl(import.meta.env.VITE_API_BASE_URL || ""),
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  // Old tokens must not accompany login or anonymous browsing requests.
  if (isPublicApiRequest(config)) {
    delete config.headers.Authorization;
    delete config.headers.authorization;
    return config;
  }
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;
