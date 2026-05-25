import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import useLocalStorage from "../hooks/useLocalStorage";

function Dashboard() {
  const [tasks, setTasks] = useLocalStorage("taskflow_data", []);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <TaskForm onAddTask={addTask} />

        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Dashboard;