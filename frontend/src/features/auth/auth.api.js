import { apiFetch } from "../../services/apiClient.js";

export function registerUser(payload) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: payload,
    auth: false,
  });
}

export function loginUser(payload) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: payload,
    auth: false,
  });
}

export function logoutUser() {
  return apiFetch("/auth/logout", {
    method: "POST",
    auth: false,
  });
}

export function refreshSession() {
  return apiFetch("/auth/refresh-token", {
    method: "POST",
    auth: false,
    retry: false,
  });
}
