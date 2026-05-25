import { useParams, Link } from "react-router-dom";

function TaskDetail() {

  const { id } = useParams();

  const tasks = JSON.parse(
    localStorage.getItem("taskflow_data")
  ) || [];

  const task = tasks.find(
    (t) => t.id === Number(id)
  );

  if (!task) {
    return <h2>Tâche introuvable</h2>;
  }

  return (
    <div>
      <h1>Détail de la tâche</h1>

      <h2>{task.titre}</h2>

      <p>{task.description}</p>

      <strong>{task.statut}</strong>

      <br /><br />

      <Link to="/">
        Retour
      </Link>
    </div>
  );
}

export default TaskDetail;