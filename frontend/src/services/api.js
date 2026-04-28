const API_BASE_URL = import.meta.env.VITE_API_URL || "https://saas-mini-task-manager-backend.onrender.com";

const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const signupUser = (payload) =>
  request("/api/auth/signup", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const loginUser = (payload) =>
  request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const getTasks = () =>
  request("/api/tasks", {
    method: "GET",
  });

export const createTask = (payload) =>
  request("/api/tasks", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateTask = (taskId, payload) =>
  request(`/api/tasks/${taskId}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteTask = (taskId) =>
  request(`/api/tasks/${taskId}`, {
    method: "DELETE",
  });
