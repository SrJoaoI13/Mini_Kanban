function TaskCard({
  task,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
}) {
  const handleDragStart = (e) => {
    e.currentTarget.classList.add("task-card--dragging");
    onDragStart && onDragStart(e, task);
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove("task-card--dragging");
    onDragEnd && onDragEnd(e, task);
  };

  return (
    <article
      className="task-card task-card--priority"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="task-card__content">
        <h4>{task.title}</h4>

        {task.description && (
          <p className="task-card__description">{task.description}</p>
        )}
      </div>

      <div className="task-card__info">
        {task.priority && (
          <span
            className={`task-card__priority task-card__priority--${task.priority}`}
          >
            {task.priority === "high"
              ? "Alta"
              : task.priority === "low"
              ? "Baixa"
              : "Média"}
          </span>
        )}

        {task.created_at && (
          <small className="task-card__date">
            {new Date(task.created_at).toLocaleDateString("pt-BR")}
          </small>
        )}
      </div>

      <div className="task-card__actions">
        <button
          type="button"
          className="task-card__button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(task);
          }}
        >
          Editar
        </button>

        <button
          type="button"
          className="task-card__button task-card__button--danger"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
        >
          Excluir
        </button>
      </div>
    </article>
  );
}

export default TaskCard;