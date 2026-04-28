const Task = require("../models/Task");

const createTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Task title is required" });
    }

    const task = await Task.create({
      title,
      userId: req.user.userId,
    });

    return res.status(201).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Server error creating task" });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: "Server error fetching tasks" });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;

    const task = await Task.findOne({ _id: id, userId: req.user.userId });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (title !== undefined) {
      task.title = title;
    }

    if (status !== undefined) {
      task.status = status;
    }

    await task.save();

    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: "Server error updating task" });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({
      _id: id,
      userId: req.user.userId,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Server error deleting task" });
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
