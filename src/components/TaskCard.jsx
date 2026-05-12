function TaskCard({ task, onEdit, onDelete }) {
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id);
    }
  };

  return (
    <article className="task-card fade-in">
      <div className="task-card-head">
        <div>
          <h3>{task.taskName}</h3>
          <p>{task.employeeName} • {task.department}</p>
        </div>
        <span className={`badge ${task.status.toLowerCase().replaceAll(" ", "-")}`}>{task.status}</span>
      </div>

      <p className="task-description">{task.description || "No description added."}</p>

      <div className="task-meta">
        <span className={`pill ${task.priority.toLowerCase()}`}>{task.priority} Priority</span>
        <span>{task.dueDate ? `Due: ${task.dueDate}` : "No due date"}</span>
      </div>

      <div className="card-actions">
        <button className="secondary-btn" onClick={() => onEdit(task)}>Edit</button>
        <button className="danger-btn" onClick={handleDelete}>Remove</button>
      </div>
    </article>
  );
}

export default TaskCard;
