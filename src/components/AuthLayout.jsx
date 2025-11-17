// src/components/AuthLayout.jsx
import React from "react";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background:
          "linear-gradient(to bottom, #0a1b2e 0%, #0c2442 40%, #0d2d58 100%)",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "rgba(6, 12, 24, 0.9)",
          borderRadius: "18px",
          border: "1px solid rgba(148, 163, 184, 0.45)",
          boxShadow: "0 22px 60px rgba(15, 23, 42, 0.9)",
          padding: "32px 30px 26px",
          backdropFilter: "blur(16px)",
        }}
      >
        {/* Top label */}
        <div
          style={{
            fontSize: "0.8rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(148, 163, 184, 0.85)",
            marginBottom: "8px",
          }}
        >
          CROSSROAD ORIENTA
        </div>

        {/* Title + subtitle */}
        <h1
          style={{
            fontSize: "1.9rem",
            marginBottom: "6px",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: "0.95rem",
              color: "rgba(148, 163, 184, 0.95)",
              marginBottom: "22px",
            }}
          >
            {subtitle}
          </p>
        )}

        {/* Divider line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: "rgba(148, 163, 184, 0.9)",
            marginBottom: "18px",
          }}
        >
          <span
            style={{
              flex: 1,
              height: "1px",
              background:
                "linear-gradient(to right, transparent, rgba(148,163,184,0.5))",
              marginRight: "12px",
            }}
          />
          <span>WELCOME</span>
          <span
            style={{
              flex: 1,
              height: "1px",
              background:
                "linear-gradient(to left, transparent, rgba(148,163,184,0.5))",
              marginLeft: "12px",
            }}
          />
        </div>

        {children}

        {footer && (
          <div
            style={{
              marginTop: "18px",
              fontSize: "0.85rem",
              color: "rgba(148, 163, 184, 0.9)",
              textAlign: "center",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

