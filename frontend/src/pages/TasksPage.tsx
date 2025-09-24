import React, { useState, useEffect } from "react";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

interface ITask {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
}

const TasksPage = () => {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { logout } = useAuth();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks");
        setTasks(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTasks();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post("/tasks", { title, description });
      setTasks([...tasks, res.data]);
      setTitle("");
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateTask = async (id: string, completed: boolean) => {
    try {
      const res = await api.put(`/tasks/${id}`, { completed });
      setTasks(tasks.map((task) => (task._id === id ? res.data : task)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container p-4 mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <button onClick={logout} className="px-4 py-2 font-bold text-white bg-red-600 rounded-md">Logout</button>
      </div>
      <form onSubmit={handleCreateTask} className="mb-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full px-3 py-2 mb-2 border rounded-md"
          required
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="w-full px-3 py-2 mb-2 border rounded-md"
          required
        />
        <button type="submit" className="w-full px-4 py-2 font-bold text-white bg-blue-600 rounded-md">
          Add Task
        </button>
      </form>
      <div>
        {tasks.map((task) => (
          <div key={task._id} className="flex items-center justify-between p-4 mb-2 bg-white rounded-lg shadow-md">
            <div>
              <h2 className={`text-xl ${task.completed ? "line-through" : ""}`}>{task.title}</h2>
              <p>{task.description}</p>
            </div>
            <div className="flex items-center">
              <button onClick={() => handleUpdateTask(task._id, !task.completed)} className="px-4 py-2 mr-2 text-white bg-green-500 rounded-md">
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button onClick={() => handleDeleteTask(task._id)} className="px-4 py-2 text-white bg-red-500 rounded-md">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
