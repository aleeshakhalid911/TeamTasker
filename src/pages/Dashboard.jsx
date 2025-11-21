import React, { useState } from "react";

export default function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, name: "Design UI", status: "Pending" },
    { id: 2, name: "Setup Backend", status: "Completed" },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), name: newTask, status: "Pending" }]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Pending" ? "Completed" : "Pending" }
          : task
      )
    );
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Welcome to TeamTasker Dashboard</h1>
      <h3>Overview of your tasks:</h3>

      {/* Add Task */}
      <div style={{ margin: "1rem 0" }}>
        <input
          type="text"
          placeholder="New task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{ padding: "0.5rem", marginRight: "0.5rem" }}
        />
        <button onClick={addTask} style={{ padding: "0.5rem" }}>Add Task</button>
      </div>

      {/* Task Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>ID</th>
            <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>Task</th>
            <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>Status</th>
            <th style={{ border: "1px solid #ccc", padding: "0.5rem" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>{task.id}</td>
              <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>{task.name}</td>
              <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>{task.status}</td>
              <td style={{ border: "1px solid #ccc", padding: "0.5rem" }}>
                <button onClick={() => toggleStatus(task.id)} style={{ marginRight: "0.5rem" }}>
                  Toggle Status
                </button>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Placeholder Chart */}
      <div style={{ marginTop: "2rem" }}>
        <h3>Task Completion Chart:</h3>
        <div
          style={{
            height: "200px",
            width: "100%",
            background: "#eee",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "flex-end",
            padding: "1rem",
          }}
        >
          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                width: "40px",
                height: task.status === "Completed" ? "150px" : "50px",
                background: task.status === "Completed" ? "#4caf50" : "#f44336",
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
