const TaskItem = ({ task, onToggle, onDelete }) => {
  const isCompleted = task.status === "Completed";

  return (
    <div className="flex items-center justify-between border rounded-lg p-3 bg-white">
      <div>
        <p className={`font-medium ${isCompleted ? "line-through text-slate-400" : "text-slate-700"}`}>
          {task.title}
        </p>
        <p className="text-xs text-slate-500">Status: {task.status}</p>
      </div>

      <div className="flex gap-2">
        <button
          className="text-xs bg-emerald-500 text-white px-3 py-1 rounded"
          onClick={() => onToggle(task)}
        >
          {isCompleted ? "Mark Pending" : "Mark Done"}
        </button>
        <button className="text-xs bg-red-500 text-white px-3 py-1 rounded" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
