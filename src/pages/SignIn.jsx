import React, { useState } from "react";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();
    alert("Sign In successful (demo)");
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Sign In</h1>

      <form onSubmit={submit} style={{ width: "300px", marginTop: "1rem" }}>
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

        <button style={{ padding: "10px", width: "100%" }}>Login</button>
      </form>
    </div>
  );
}
