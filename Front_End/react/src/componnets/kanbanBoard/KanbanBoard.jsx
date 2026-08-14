import { useState, useRef } from "react";
import KanbanColumn from "../kanbanClumn/KanbanColumn";

function KanbanBoard({
  tasks,
  onEditTask,
  onDeleteTask,
  onChangeStatus,
}) {
  const [dragOverColumn, setDragOverColumn] = useState(null);
  const draggingTaskRef = useRef(null);

  const columns = [
    { id: "todo", title: "A fazer" },
    { id: "in_progress", title: "Em andamento" },
    { id: "done", title: "Concluído" },
  ];

  const handleDragStart = (e, task) => {
    draggingTaskRef.current = task;

    try {
      e.dataTransfer.setData("text/plain", String(task.id));
      e.dataTransfer.effectAllowed = "move";
    } catch {
      // noop
    }
  };

  const handleDragEnd = () => {
    draggingTaskRef.current = null;
    setDragOverColumn(null);
  };

  const handleDrop = async (newStatus) => {
    const task = draggingTaskRef.current;
    draggingTaskRef.current = null;
    setDragOverColumn(null);

    if (!task || task.status === newStatus) return;

    await onChangeStatus(task, newStatus);
  };

  return (
    <section className="kanban-board">
      <div className="kanban-board__header">
        <h2>Quadro de tarefas</h2>
      </div>

      <div className="kanban-board__columns">
        {columns.map((column) => {
          const columnTasks = tasks.filter(
            (task) => task.status === column.id
          );

          return (
            <KanbanColumn
              key={column.id}
              title={column.title}
              status={column.id}
              tasks={columnTasks}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
              onDropTask={handleDrop}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              isDragOver={dragOverColumn === column.id}
              onDragOverColumn={(st) => setDragOverColumn(st)}
              onDragLeaveColumn={(st) =>
                dragOverColumn === st && setDragOverColumn(null)
              }
            />
          );
        })}
      </div>
    </section>
  );
}

export default KanbanBoard;