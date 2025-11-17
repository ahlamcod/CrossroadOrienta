// src/components/Login.jsx
import React, { useState } from "react";
import AuthLayout from "./AuthLayout";

export default function Login({ onLoggedIn, onGoToSignup }) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }

    // Prototype: any non-empty email+password = success
    if (onLoggedIn) onLoggedIn(form);
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid rgba(148, 163, 184, 0.55)",
    backgroundColor: "rgba(15, 23, 42, 0.85)",
    color: "#e5e7eb",
    fontSize: "0.95rem",
    outline: "none",
  };

  const labelStyle = {
    fontSize: "0.85rem",
    marginBottom: "4px",
    color: "rgba(148, 163, 184, 0.95)",
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue your orientation journey and resume your tests."
      footer={
        <>
          Don&apos;t have an account yet?{" "}
          <button
            onClick={onGoToSignup}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              margin: 0,
              color: "#38bdf8",
              cursor: "pointer",
              fontSize: "0.85rem",
            }}
          >
            Create one
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={labelStyle}>Email</label>
            <input
              style={inputStyle}
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={labelStyle}>Password</label>
            <input
              style={inputStyle}
              type="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
            />
          </div>
        </div>

        {error && (
          <div
            style={{
              marginTop: "10px",
              fontSize: "0.8rem",
              color: "#fecaca",
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          style={{
            marginTop: "20px",
            width: "100%",
            background:
              "linear-gradient(135deg, #38bdf8, #4f46e5)",
            borderRadius: "999px",
            border: "none",
            padding: "10px 16px",
            fontSize: "1rem",
            fontWeight: 600,
            color: "#f9fafb",
            cursor: "pointer",
            boxShadow: "0 12px 30px rgba(37, 99, 235, 0.45)",
            transition: "transform 0.15s ease, box-shadow 0.15s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow =
              "0 16px 36px rgba(37, 99, 235, 0.6)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 12px 30px rgba(37, 99, 235, 0.45)";
          }}
        >
          Log in
        </button>

        <button
          type="button"
          style={{
            marginTop: "10px",
            width: "100%",
            background: "transparent",
            borderRadius: "999px",
            border: "1px solid rgba(148,163,184,0.6)",
            padding: "9px 16px",
            fontSize: "0.9rem",
            fontWeight: 500,
            color: "rgba(209,213,219,0.95)",
            cursor: "pointer",
          }}
        >
          I forgot my password
        </button>
      </form>
    </AuthLayout>
  );
}
