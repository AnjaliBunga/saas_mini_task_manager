import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskItem from "../components/TaskItem";
import { createTask, deleteTask, getTasks, updateTask } from "../services/api";

const Dashboard = ({ setIsAuthenticated }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.message || "Could not load tasks");
      if (err.message.toLowerCase().includes("unauthorized")) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setIsAuthenticated(false);
        navigate("/");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    loadTasks();
  }, []);

  const handleAddTask = async (event) => {
    event.preventDefault();
    if (!title.trim()) return;

    try {
      await createTask({ title: title.trim() });
      setTitle("");
      loadTasks();
    } catch (err) {
      setError(err.message || "Could not create task");
    }
  };

  const handleToggleTask = async (task) => {
    const newStatus = task.status === "Completed" ? "Pending" : "Completed";

    try {
      await updateTask(task._id, { status: newStatus });
      loadTasks();
    } catch (err) {
      setError(err.message || "Could not update task");
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);
      loadTasks();
    } catch (err) {
      setError(err.message || "Could not delete task");
    }
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Welcome {user.name || "User"}</h1>
            <p className="text-slate-500">Manage your private tasks</p>
          </div>
          <button
            className="bg-slate-800 text-white px-4 py-2 rounded-lg"
            onClick={() => {
              localStorage.clear();
              setIsAuthenticated(false);
              navigate("/");
            }}
          >
            Logout
          </button>
        </div>

        <form onSubmit={handleAddTask} className="bg-white p-4 rounded-xl shadow-sm mb-4 flex gap-2">
          <input
            className="flex-1 border rounded-lg px-3 py-2"
            placeholder="Type a new task..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Add</button>
        </form>

        {error && <p className="text-red-600 mb-3">{error}</p>}

        {loading ? (
          <p className="text-slate-600">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-slate-600">No tasks yet. Create your first task.</p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskItem key={task._id} task={task} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
