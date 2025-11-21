import React, { useState } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Fix Navbar", status: "Pending" },
    { id: 2, name: "API Integration", status: "Completed" },
  ]);

  const [taskName, setTaskName] = useState("");

  const addTask = () => {
    if (!taskName.trim()) return;
    setTasks([...tasks, { id: Date.now(), name: taskName, status: "Pending" }]);
    setTaskName("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "Pending" ? "Completed" : "Pending" }
          : t
      )
    );
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Tasks</h1>

      {/* Add Task */}
      <div style={{ margin: "1rem 0" }}>
        <input
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Enter task name"
          style={{ padding: "8px", marginRight: "8px" }}
        />
        <button onClick={addTask} style={{ padding: "8px" }}>
          Add Task
        </button>
      </div>

      {/* List */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>ID</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Task</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Status</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((t) => (
            <tr key={t.id}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{t.id}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{t.name}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{t.status}</td>

              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                <button onClick={() => toggleStatus(t.id)} style={{ marginRight: "6px" }}>
                  Toggle
                </button>
                <button onClick={() => deleteTask(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
