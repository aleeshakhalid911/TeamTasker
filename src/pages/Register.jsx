import React, { useState } from "react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = (e) => {
    e.preventDefault();
    alert("Account Created (demo)");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Register</h1>

      <form onSubmit={register} style={{ width: "300px", marginTop: "1rem" }}>
        <input
          type="text"
          placeholder="Name"
          style={{ padding: "10px", width: "100%", marginBottom: "10px" }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          style={{ padding: "10px", width: "100%", marginBottom: "10px" }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={{ padding: "10px", width: "100%", marginBottom: "10px" }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={{ padding: "10px", width: "100%" }}>Create Account</button>
      </form>
    </div>
  );
}
