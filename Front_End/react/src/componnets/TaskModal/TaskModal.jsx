
import { useEffect, useState } from "react";

function TaskModal({ task, onSave, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title || "");
      setDescription(task.description || "");
      setStatus(task.status || "todo");
      setPriority(task.priority || "medium");
    } else {
      setTitle("");
      setDescription("");
      setStatus("todo");
      setPriority("medium");
    }
  }, [task]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      alert("Digite o título da tarefa.");
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
    };

    try {
      setSaving(true);
      await onSave(taskData);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="task-modal" onClick={onClose}>
      <div
        className="task-modal__content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="task-modal__header">
          <h2>
            {task ? "Editar tarefa" : "Nova tarefa"}
          </h2>

          <button
            type="button"
            className="task-modal__close"
            onClick={onClose}
            disabled={saving}
          >
            X
          </button>
        </div>

        <form className="task-modal__form" onSubmit={handleSubmit}>
          <div className="task-modal__field">
            <label htmlFor="title">
              Título
            </label>

            <input
              id="title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="Digite o título"
              disabled={saving}
              autoFocus
            />
          </div>

          <div className="task-modal__field">
            <label htmlFor="description">
              Descrição
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Digite a descrição"
              disabled={saving}
            />
          </div>

          <div className="task-modal__row">
            <div className="task-modal__field">
              <label htmlFor="status">
                Status
              </label>

              <select
                id="status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value)
                }
                disabled={saving}
              >
                <option value="todo">
                  A fazer
                </option>

                <option value="in_progress">
                  Em andamento
                </option>

                <option value="done">
                  Concluído
                </option>
              </select>
            </div>

            <div className="task-modal__field">
              <label htmlFor="priority">
                Prioridade
              </label>

              <select
                id="priority"
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value)
                }
                disabled={saving}
              >
                <option value="low">
                  Baixa
                </option>

                <option value="medium">
                  Média
                </option>

                <option value="high">
                  Alta
                </option>
              </select>
            </div>
          </div>

          <div className="task-modal__actions">
            <button
              type="button"
              className="task-modal__button task-modal__button--cancel"
              onClick={onClose}
              disabled={saving}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="task-modal__button task-modal__button--save"
              disabled={saving}
            >
              {saving
                ? "Salvando..."
                : task
                ? "Salvar alterações"
                : "Criar tarefa"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;