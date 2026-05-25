import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function TaskDetail() {
  const { id } = useParams();

  const storedTasks = localStorage.getItem("taskflow_data");

  const tasks = storedTasks ? JSON.parse(storedTasks) : [];

  const task = tasks.find((t) => String(t.id) === String(id));

  if (!tasks.length) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="detail-card">
            <h2>⚠ Aucune tâche disponible</h2>
            <Link to="/" className="back-btn">
              Retour
            </Link>
          </div>
        </div>
      </>
    );
  }

  if (!task) {
    return (
      <>
        <Navbar />
        <div className="container">
          <div className="detail-card">
            <h2>❌ Tâche introuvable</h2>
            <p>ID demandé : {id}</p>

            <Link to="/" className="back-btn">
              Retour
            </Link>
          </div>
        </div>
      </>
    );
  }

  const getStatusClass = () => {
    if (task.statut === "A faire") return "afaire";
    if (task.statut === "En cours") return "encours";
    if (task.statut === "Termine") return "termine";
    return "";
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <div className="detail-card">

          <div className="detail-header">
            <h1>{task.titre}</h1>

            <span className={`status ${getStatusClass()}`}>
              {task.statut}
            </span>
          </div>

          <div className="detail-body">
            <h3>Description</h3>
            <p>{task.description}</p>
          </div>

          <div className="detail-footer">
            <p><strong>ID :</strong> {task.id}</p>
          </div>

          <Link to="/" className="back-btn">
            ⬅ Retour au dashboard
          </Link>

        </div>
      </div>
    </>
  );
}

export default TaskDetail;