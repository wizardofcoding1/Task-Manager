import { useEffect, useState } from "react";
import {
  createTaskRequest,
  deleteTaskRequest,
  fetchMyTasks,
  updateTaskRequest,
  updateTaskStatusRequest,
} from "./tasks.api.js";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    setError("");
    setIsLoading(true);

    try {
      const data = await fetchMyTasks();
      setTasks(data.tasks || []);
    } catch (loadError) {
      setError(loadError.message || "Failed to load tasks");
    } finally {
      setIsLoading(false);
    }
  }

  async function createTask(payload) {
    const data = await createTaskRequest(payload);
    setTasks((current) => [data.task, ...current]);
    return data.task;
  }

  async function updateTask(taskId, payload) {
    const data = await updateTaskRequest(taskId, payload);
    setTasks((current) =>
      current.map((task) => (task._id === taskId ? data.task : task))
    );
    return data.task;
  }

  async function updateTaskStatus(taskId, status) {
    const data = await updateTaskStatusRequest(taskId, status);
    setTasks((current) =>
      current.map((task) => (task._id === taskId ? data.task : task))
    );
    return data.task;
  }

  async function deleteTask(taskId) {
    await deleteTaskRequest(taskId);
    setTasks((current) => current.filter((task) => task._id !== taskId));
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return {
    tasks,
    isLoading,
    error,
    loadTasks,
    createTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
  };
}
