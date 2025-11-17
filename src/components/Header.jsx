// src/components/Header.jsx
import React from "react";

export default function Header({
  onLogoClick,
  onLoginClick,
  onSignupClick,
  onDashboardClick,
  user, // { name: "Ahlam" } or null
}) {
  const isLoggedIn = !!user;

  const getInitials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  const initials = isLoggedIn ? getInitials(user.name) : "";

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        width: "90%",
        padding: "10px 80px", // ★ more spacing on right & left
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "transparent",
      }}
    >
      {/* LEFT SIDE — logo + brand */}
      <button
        onClick={onLogoClick}
        style={{
          pointerEvents: "auto",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "transparent",
          border: "none",
          color: "#e5e7eb",
          cursor: "pointer",
        }}
      >
        <img
          src="/logoCrossroadOrienta.png"
          alt="logo"
          style={{
            width: 42,
            height: 42,
            filter: "brightness(0) invert(1)", // white logo
          }}
        />

        <span
          style={{
            fontSize: "1rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(226,232,240,0.95)",
          }}
        >
          CROSSROAD ORIENTA
        </span>
      </button>

      {/* RIGHT SIDE */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px", // ★ cleaner spacing
          pointerEvents: "auto",
        }}
      >
        {/* If NOT logged in */}
        {!isLoggedIn && (
          <>
            <button
              onClick={onLoginClick}
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(226,232,240,0.9)",
                fontSize: "0.9rem",
                cursor: "pointer",
                padding: "6px 10px",
              }}
            >
              Log in
            </button>

            <button
              onClick={onSignupClick}
              style={{
                background: "rgba(15,23,42,0.75)",
                borderRadius: "999px",
                border: "1px solid rgba(148,163,184,0.8)",
                padding: "8px 16px",
                fontSize: "0.9rem",
                color: "#e5e7eb",
                cursor: "pointer",
              }}
            >
              Create account
            </button>
          </>
        )}

        {/* If logged in */}
        {isLoggedIn && (
          <>
            {/* Dashboard button */}
            <button
              onClick={onDashboardClick}
              style={{
                background: "rgba(15,23,42,0.8)",
                borderRadius: "999px",
                border: "1px solid rgba(148,163,184,0.9)",
                padding: "7px 18px",
                fontSize: "0.85rem",
                color: "#e5e7eb",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Dashboard
            </button>

            {/* Welcome text + avatar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px", // ★ spacing between text & avatar
              }}
            >
              <div style={{ textAlign: "right", lineHeight: 1.2 }}>
                <div
                  style={{
                    fontSize: 11,
                    opacity: 0.65,
                    color: "rgba(226,232,240,0.9)",
                  }}
                >
                  Welcome back,
                </div>

                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#ffffff",
                    maxWidth: 160,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user.name}
                </div>
              </div>

              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  backgroundColor: "#ffffff", // ★ clean white avatar
                  border: "1px solid rgba(148,163,184,0.9)",
                  color: "#172c5dff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 15,
                  userSelect: "none",
                }}
              >
                {initials}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
