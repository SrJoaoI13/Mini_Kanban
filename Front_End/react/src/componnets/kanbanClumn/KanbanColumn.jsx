import TaskCard from "../TaskCard/TaskCard";

function KanbanColumn({
  title,
  status,
  tasks,
  onEditTask,
  onDeleteTask,
  onDropTask,
  onDragStart,
  onDragEnd,
  isDragOver,
  onDragOverColumn,
  onDragLeaveColumn,
}) {
  return (
    <div
      className={`kanban-column ${isDragOver ? "kanban-column--dragover" : ""}`}
      data-status={status}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOverColumn && onDragOverColumn(status);
      }}
      onDragLeave={() => onDragLeaveColumn && onDragLeaveColumn(status)}
      onDrop={(e) => {
        e.preventDefault();
        onDropTask && onDropTask(status);
      }}
    >
      <div className="kanban-column__header">
        <h3>{title}</h3>
        <span className="kanban-column__count">{tasks.length}</span>
      </div>

      <div className="kanban-column__tasks">
        {tasks.length === 0 ? (
          <p className="kanban-column__empty">
            Arraste tarefas aqui
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default KanbanColumn;