import { Link } from "react-router-dom";

function TaskCard({ task }) {

  const getStatusClass = () => {
    if (task.statut === "A faire") return "status-todo";
    if (task.statut === "En cours") return "status-progress";
    return "status-done";
  };

  return (
    <Link to={`/task/${task.id}`} className="task-link">
      <div className="task-card-modern">

        <div className="task-header">
          <h3 className="task-title">{task.titre}</h3>

          <span className={`task-status ${getStatusClass()}`}>
            {task.statut}
          </span>
        </div>

        <p className="task-desc">
          {task.description.length > 90
            ? task.description.substring(0, 90) + "..."
            : task.description}
        </p>

        <div className="task-footer">
          <small>ID: {task.id}</small>
        </div>

      </div>
    </Link>
  );
}

export default TaskCard;