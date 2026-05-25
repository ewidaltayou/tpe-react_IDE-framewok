import { useEffect, useState } from "react";

import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function Dashboard() {

  const [tasks, setTasks] = useState(() => {
    const data = localStorage.getItem("taskflow_data");

    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "taskflow_data",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const handleAddTask = (nouvelleTache) => {
    setTasks([...tasks, nouvelleTache]);
  };

  return (
    <div>
      <h1>TaskFlow</h1>

      <TaskForm onAddTask={handleAddTask} />

      <hr />

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
        />
      ))}
    </div>
  );
}

export default Dashboard;