import React, { useState } from "react";
import { API_BASE } from "../api";

export default function LoginPage({ onLoggedIn, token }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token || "login-request"}`
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      onLoggedIn(data);
    } catch (err) {
      setError(err.message);
    }
  }

  return React.createElement(
    "main",
    { className: "auth-panel" },
    React.createElement(
      "form",
      { onSubmit: handleSubmit },
      React.createElement("h1", null, "Welcome back"),
      React.createElement("input", {
        required: true,
        type: "email",
        placeholder: "Email",
        value: form.email,
        onChange: (event) => setForm({ ...form, email: event.target.value })
      }),
      React.createElement("input", {
        required: true,
        type: "password",
        placeholder: "Password",
        value: form.password,
        onChange: (event) => setForm({ ...form, password: event.target.value })
      }),
      error ? React.createElement("p", { className: "error" }, error) : null,
      React.createElement("button", { className: "primary", type: "submit" }, "Login")
    )
  );
}
