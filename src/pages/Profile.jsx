import React from "react";

export default function Profile() {
  const user = {
    name: "Alisha Khalid",
    email: "alisha@example.com",
    role: "Team Lead",
    joined: "January 2025",
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Your Profile</h1>

      <div style={{
        marginTop: "1rem",
        padding: "1.5rem",
        border: "1px solid #ddd",
        borderRadius: "10px",
        width: "350px"
      }}>
        <h2>{user.name}</h2>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Role:</b> {user.role}</p>
        <p><b>Joined:</b> {user.joined}</p>
      </div>
    </div>
  );
}
