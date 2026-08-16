import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const API = import.meta.env.VITE_API_URL || "";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      const res = await fetch(`${API}/api/tasks`);
      if (!res.ok) throw new Error("Failed to load tasks");
      setTasks(await res.json());
    } catch (e) {
      setError(e.message);
    }
  }

  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch(`${API}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    if (res.ok) {
      setTitle("");
      loadTasks();
    }
  }

  async function toggleTask(id) {
    await fetch(`${API}/api/tasks/${id}`, { method: "PATCH" });
    loadTasks();
  }

  async function deleteTask(id) {
    await fetch(`${API}/api/tasks/${id}`, { method: "DELETE" });
    loadTasks();
  }

  useEffect(() => { loadTasks(); }, []);

  return (
    <main>
      <section className="card">
        <h1>Full Stack CI/CD Demo</h1>
        <p>React + Node.js + PostgreSQL + Jenkins</p>

        <form onSubmit={addTask}>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter a task"
          />
          <button>Add</button>
        </form>

        {error && <p className="error">{error}</p>}

        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <span
                className={task.completed ? "done" : ""}
                onClick={() => toggleTask(task.id)}
              >
                {task.title}
              </span>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);