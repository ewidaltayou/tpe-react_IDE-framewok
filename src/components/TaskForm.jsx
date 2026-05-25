import { useState } from "react";

function TaskForm({ onAddTask }) {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [statut, setStatut] = useState("A faire");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!titre || !description) return;

    const task = {
      id: Date.now(),
      titre,
      description,
      statut,
    };

    onAddTask(task);

    setTitre("");
    setDescription("");
    setStatut("A faire");
  };

  return (
    <div className="form-container">
      <h2>Ajouter une tâche</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          placeholder="Titre"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
        />

        <select
          value={statut}
          onChange={(e) => setStatut(e.target.value)}
        >
          <option>A faire</option>
          <option>En cours</option>
          <option>Termine</option>
        </select>

        <button>Ajouter</button>
      </form>
    </div>
  );
}

export default TaskForm;