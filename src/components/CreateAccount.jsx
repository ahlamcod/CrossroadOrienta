// src/components/CreateAccount.jsx
import React, { useState } from "react";
import AuthLayout from "./AuthLayout";

export default function CreateAccount({ onAccountCreated, onGoToLogin }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.fullName || !form.email || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Prototype: just move to the city
    if (onAccountCreated) onAccountCreated(form);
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
      title="Create your account"
      subtitle="Start your Crossroad Orienta journey and unlock your personalized orientation tests."
      footer={
        <>
          Already have an account?{" "}
          <button
            onClick={onGoToLogin}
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
            Log in
          </button>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={labelStyle}>Full name *</label>
            <input
              style={inputStyle}
              type="text"
              name="fullName"
              placeholder="Your full name"
              value={form.fullName}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={labelStyle}>Email *</label>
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
            <label style={labelStyle}>Password *</label>
            <input
              style={inputStyle}
              type="password"
              name="password"
              placeholder="At least 6 characters"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={labelStyle}>Confirm password *</label>
            <input
              style={inputStyle}
              type="password"
              name="confirmPassword"
              placeholder="Repeat your password"
              value={form.confirmPassword}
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
            borderRadius: "999px",
            padding: "10px 16px",
            fontSize: "1rem",
            fontWeight: 600,
            color: "#f9fafb",
            cursor: "pointer",
            border: "1px solid rgba(120,150,255,0.6)",
            background: "linear-gradient(135deg, rgba(56,189,248,0.7), rgba(79,70,229,0.8))",
            boxShadow: "0 10px 25px rgba(37, 99, 235, 0.55)",
            transition: "transform 0.15s ease, box-shadow 0.15s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow =
              "0 14px 32px rgba(37, 99, 235, 0.7)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow =
              "0 10px 25px rgba(37, 99, 235, 0.55)";
          }}
        >
          Create account
        </button>

        <p
          style={{
            marginTop: "10px",
            fontSize: "0.78rem",
            color: "rgba(148, 163, 184, 0.9)",
            textAlign: "center",
          }}
        >
          By creating an account, you agree to our terms of use and privacy
          policy.
        </p>
      </form>
    </AuthLayout>
  );
}
