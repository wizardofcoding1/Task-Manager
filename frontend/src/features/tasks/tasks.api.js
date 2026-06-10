import { apiFetch } from "../../services/apiClient.js";

export function fetchMyTasks() {
  return apiFetch("/tasks/my-tasks");
}

export function createTaskRequest(payload) {
  return apiFetch("/tasks", {
    method: "POST",
    body: payload,
  });
}

export function updateTaskRequest(taskId, payload) {
  return apiFetch(`/tasks/${taskId}`, {
    method: "PATCH",
    body: payload,
  });
}

export function updateTaskStatusRequest(taskId, status) {
  return apiFetch(`/tasks/${taskId}/status`, {
    method: "PATCH",
    body: { status },
  });
}

export function deleteTaskRequest(taskId) {
  return apiFetch(`/tasks/${taskId}`, {
    method: "DELETE",
  });
}
