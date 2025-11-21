import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Dashboard from "./pages/Dashboard.jsx";
import Tasks from "./pages/Tasks.jsx";
import Teams from "./pages/Teams.jsx";
import Profile from "./pages/Profile.jsx";
import SignIn from "./pages/SignIn.jsx";
import Register from "./pages/Register.jsx";

// Components
import Navbar from "./components/Navbar.jsx";

export default function App() {
  const [darkMode, setDarkMode] = useState(true); // true = dark, false = light

  const toggleMode = () => setDarkMode(!darkMode);

  const appStyle = {
    backgroundColor: darkMode ? "#111" : "#f5f5f5",
    color: darkMode ? "#fff" : "#000",
    minHeight: "100vh",
    transition: "all 0.3s"
  };

  return (
    <div style={appStyle}>
      {/* Toggle Button */}
      <div style={{ padding: "10px", textAlign: "right" }}>
        <button
          onClick={toggleMode}
          style={{
            padding: "5px 10px",
            cursor: "pointer",
            backgroundColor: darkMode ? "#444" : "#ddd",
            color: darkMode ? "#fff" : "#000",
            border: "none",
            borderRadius: "5px"
          }}
        >
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>
      </div>

      {/* Navbar */}
      <Navbar darkMode={darkMode} />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}
