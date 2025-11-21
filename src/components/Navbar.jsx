import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ darkMode }) {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Teams", path: "/teams" },
    { name: "Tasks", path: "/tasks" },
    { name: "Profile", path: "/profile" },
    { name: "Sign In", path: "/signin" },
    { name: "Register", path: "/register" },
  ];

  return (
    <nav
      style={{
        display: "flex",
        gap: "10px",
        padding: "10px 20px",
        backgroundColor: darkMode ? "#121212" : "#f0f0f0",
        borderBottom: darkMode ? "2px solid #333" : "2px solid #ccc",
      }}
    >
      {menuItems.map((item, index) => (
        <Link
          key={index}
          to={item.path}
          style={{
            padding: "8px 14px",
            borderRadius: "6px",
            backgroundColor: darkMode ? "#1e88e5" : "#007bff",
            color: "#fff",
            textDecoration: "none",
            fontWeight: "500",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = darkMode ? "#1565c0" : "#0056b3";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = darkMode ? "#1e88e5" : "#007bff";
          }}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}
