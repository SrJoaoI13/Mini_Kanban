import { useEffect, useState } from "react";
import Header from "./componnets/Header/Header";
import KanbanBoard from "./componnets/kanbanBoard/KanbanBoard";
import TaskModal from "./componnets/TaskModal/TaskModal";
import "./componnets/Header/Header.css";
import "./componnets/kanbanBoard/KanbanBoard.css";
import "./componnets/kanbanClumn/KanbanColumn.css";
import "./componnets/TaskCard/TaskCard.css";
import "./componnets/TaskModal/TaskModal.css";

const API_URL = "http://localhost:8080/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/tasks`);

      if (!response.ok) {
        throw new Error("Não foi possível carregar as tarefas.");
      }

      const data = await response.json();

      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Erro ao conectar com o backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreateTask = () => {
    setSelectedTask(null);
    setModalOpen(true);
  };

  const handleEditTask = (task) => {
    setSelectedTask(task);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTask(null);
  };

  const handleSaveTask = async (taskData) => {
    try {
      const isEditing = Boolean(selectedTask);

      const url = isEditing
        ? `${API_URL}/tasks/${selectedTask.id}`
        : `${API_URL}/tasks`;

      const method = isEditing ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error("Erro ao salvar tarefa.");
      }

      await loadTasks();
      handleCloseModal();
    } catch (err) {
      console.error(err);
      setError("Não foi possível salvar a tarefa.");
    }
  };

  const handleDeleteTask = async (taskId) => {
    const task = tasks.find((t) => t.id === taskId);
    setTaskToDelete(task || { id: taskId, title: "esta tarefa" });
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!taskToDelete) return;

    try {
      setDeleting(true);

      const response = await fetch(`${API_URL}/tasks/${taskToDelete.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erro ao excluir tarefa.");
      }
    } catch (err) {
      console.error(err);
      setError("Não foi possível excluir a tarefa.");
    } finally {
      closeDeleteModal();
      await loadTasks();
      setDeleting(false);
    }
  };

  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
    setTaskToDelete(null);
    setDeleting(false);
  };

  const handleChangeStatus = async (task, newStatus) => {
    try {
      const updatedTask = {
        ...task,
        status: newStatus,
      };

      const response = await fetch(`${API_URL}/tasks/${task.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedTask),
      });

      if (!response.ok) {
        throw new Error("Erro ao atualizar status.");
      }

      await loadTasks();
    } catch (err) {
      console.error(err);
      setError("Não foi possível alterar o status.");
    }
  };

  return (
    <div className="app">
      <Header onCreateTask={handleCreateTask} />

      <main className="app__main">
        {error && (
          <div className="error-message">
            <strong>Erro:</strong> {error}
          </div>
        )}

        {loading ? (
          <p className="loading">Carregando tarefas...</p>
        ) : (
          <KanbanBoard
            tasks={tasks}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            onChangeStatus={handleChangeStatus}
          />
        )}
      </main>

      {modalOpen && (
        <TaskModal
          task={selectedTask}
          onSave={handleSaveTask}
          onClose={handleCloseModal}
        />
      )}

      {deleteModalOpen && taskToDelete && (
        <div
          className="delete-modal"
          onClick={closeDeleteModal}
        >
          <div
            className="delete-modal__content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="delete-modal__icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6" />
              </svg>
            </div>

            <h2 className="delete-modal__title">Excluir tarefa</h2>

            <p className="delete-modal__message">
              Tem certeza que deseja excluir{" "}
              <strong className="delete-modal__task-title">
                &ldquo;{taskToDelete.title}&rdquo;
              </strong>
              ?<br />
              <span>Essa ação não poderá ser desfeita.</span>
            </p>

            <div className="delete-modal__actions">
              <button
                type="button"
                className="delete-modal__button delete-modal__button--cancel"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="delete-modal__button delete-modal__button--confirm"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <span className="delete-modal__spinner"></span>
                    Excluindo...
                  </>
                ) : (
                  "Sim, excluir"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;