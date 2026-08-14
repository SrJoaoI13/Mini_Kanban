export const TASK_STATUS = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  DONE: "done",
};

export const TASK_PRIORITY = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

export const STATUS_LABELS = {
  [TASK_STATUS.TODO]: "A fazer",
  [TASK_STATUS.IN_PROGRESS]: "Em andamento",
  [TASK_STATUS.DONE]: "Concluído",
};

export const PRIORITY_LABELS = {
  [TASK_PRIORITY.LOW]: "Baixa",
  [TASK_PRIORITY.MEDIUM]: "Média",
  [TASK_PRIORITY.HIGH]: "Alta",
};

export function createEmptyTask() {
  return {
    title: "",
    description: "",
    status: TASK_STATUS.TODO,
    priority: TASK_PRIORITY.MEDIUM,
  };
}

export function normalizeTask(task) {
  return {
    id: task.id,
    title: task.title || "",
    description: task.description || "",
    status: task.status || TASK_STATUS.TODO,
    priority: task.priority || TASK_PRIORITY.MEDIUM,
    created_at: task.created_at || null,
    updated_at: task.updated_at || null,
  };
}