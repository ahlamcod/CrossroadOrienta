// src/components/ProgressFooter.jsx
import React from "react";

export default function ProgressFooter({ currentStep = 1, onDashboardClick }) {
  // 4 steps matching your 4 crossroads
  const steps = [1, 2, 3, 4];

  // styling for each circle
  const circleStyles = (step) => {
    if (step < currentStep) {
      // completed
      return {
        border: "none",
        bg: "#ffffff",
        innerBg: "transparent",
        showInner: false,
        content: "✓",
        color: "#0f172a",
      };
    }
    if (step === currentStep) {
      // current
      return {
        border: "2px solid #ffffff",
        bg: "transparent",
        innerBg: "#ffffff",
        showInner: true,
        content: "",
        color: "#ffffff",
      };
    }
    // upcoming
    return {
      border: "none",
      bg: "rgba(148,163,184,0.4)",
      innerBg: "transparent",
      showInner: false,
      content: "",
      color: "#d1d5db",
    };
  };

  // connector line
  const lineStyles = (fromStep) => {
    const active = currentStep > fromStep;
    return {
      flex: 1,
      height: 3,
      borderRadius: 999,
      backgroundColor: active
        ? "#ffffff"
        : "rgba(148,163,184,0.4)",
      transition: "background-color 0.25s ease",
    };
  };

  return (
    <div
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          pointerEvents: "auto",
          padding: "12px 30px",
          background: "rgba(15,23,42,0.96)",
          borderTop: "1px solid rgba(148,163,184,0.6)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        {/* progress bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            flex: 1,
            maxWidth: 600,
          }}
        >
          {steps.map((step, idx) => {
            const s = circleStyles(step);
            const last = idx === steps.length - 1;
            return (
              <React.Fragment key={step}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: s.bg,
                    border: s.border,
                    color: s.color,
                    fontWeight: 700,
                    fontSize: 13,
                    boxSizing: "border-box",
                  }}
                >
                  {s.showInner && (
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: s.innerBg,
                      }}
                    />
                  )}
                  {s.content}
                </div>

                {!last && <div style={lineStyles(step)} />}
              </React.Fragment>
            );
          })}
        </div>

        {/* dashboard button */}
        <button
          onClick={onDashboardClick}
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            border: "1px solid rgba(148,163,184,0.9)",
            background: "transparent",
            color: "#e5e7eb",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          View dashboard
        </button>
      </div>
    </div>
  );
}
