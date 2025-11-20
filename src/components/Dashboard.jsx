import React, { useMemo } from "react";

const TRAIT_LABELS = {
  extraversion: "Extraversion",
  agreeableness: "Agreeableness",
  conscientiousness: "Conscientiousness",
  emotional_stability: "Emotional Stability",
  neuroticism: "Neuroticism",
  openness: "Openness to Experience",
};

export default function Dashboard({ onClose }) {
  const { scores, major } = useMemo(() => {
    const rawScores = localStorage.getItem("oceanScores");
    const savedMajor = localStorage.getItem("recommendedMajor");

    return {
      scores: rawScores ? JSON.parse(rawScores) : null,
      major: savedMajor || null,
    };
  }, []);

  const traitEntries = scores ? Object.entries(scores) : [];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          background: "radial-gradient(circle at top, #1f2937, #020617 70%)",
          borderRadius: 20,
          padding: "28px 32px",
          maxWidth: 700,
          width: "95%",
          color: "#e5e7eb",
          boxShadow: "0 30px 80px rgba(0,0,0,0.7)",
          border: "1px solid rgba(148,163,184,0.6)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
            >
              Your Orientation Dashboard
            </h2>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: 13,
                color: "#9ca3af",
              }}
            >
              Personality profile (OCEAN) + suggested major (prototype).
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "#e5e7eb",
              fontSize: 24,
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {/* Recommended major */}
        <div
          style={{
            marginBottom: 20,
            padding: "12px 16px",
            borderRadius: 12,
            background:
              "linear-gradient(120deg, rgba(56,189,248,0.12), rgba(129,140,248,0.18))",
            border: "1px solid rgba(59,130,246,0.5)",
          }}
        >
          <div
            style={{
              fontSize: 13,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#93c5fd",
              marginBottom: 4,
            }}
          >
            Recommended major (prototype)
          </div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            {major || "No recommendation yet"}
          </div>
        </div>

        {/* OCEAN stats */}
        <div>
          <h3
            style={{
              margin: "0 0 10px",
              fontSize: 16,
              fontWeight: 600,
              color: "#e5e7eb",
            }}
          >
            Personality profile (0–100%)
          </h3>

          {!scores && (
            <p style={{ fontSize: 14, color: "#9ca3af" }}>
              No test results found yet. Please complete the personality test.
            </p>
          )}

          {scores && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {traitEntries.map(([key, value]) => {
                const pct = Math.round(value * 100); // convert 0–1 → 0–100%
                return (
                  <div key={key}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 4,
                        fontSize: 13,
                      }}
                    >
                      <span>{TRAIT_LABELS[key] || key}</span>
                      <span>{pct}%</span>
                    </div>
                    <div
                      style={{
                        height: 8,
                        borderRadius: 999,
                        backgroundColor: "#111827",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${pct}%`,
                          height: "100%",
                          borderRadius: 999,
                          background:
                            "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                          transition: "width 0.4s ease",
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Note */}
        <p
          style={{
            marginTop: 18,
            fontSize: 11,
            color: "#6b7280",
            lineHeight: 1.4,
          }}
        >
          *Prototype mode: scores are normalized from 0 to 1 based on the Big
          Five test answers. The recommendation logic can be improved with real
          student data and more advanced models later.
        </p>
      </div>
    </div>
  );
}
