const API_URL = "http://localhost:8080/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = "Erro na requisição.";

    try {
      const data = await response.json();

      if (data.message) {
        message = data.message;
      } else if (data.error) {
        message = data.error;
      }
    } catch {
      // Resposta sem JSON
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const getTasks = async () => {
  return request("/tasks");
};

export const getTask = async (id) => {
  return request(`/tasks/${id}`);
};

export const createTask = async (task) => {
  return request("/tasks", {
    method: "POST",
    body: JSON.stringify(task),
  });
};

export const updateTask = async (id, task) => {
  return request(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(task),
  });
};

export const deleteTask = async (id) => {
  return request(`/tasks/${id}`, {
    method: "DELETE",
  });
};

export default {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
};