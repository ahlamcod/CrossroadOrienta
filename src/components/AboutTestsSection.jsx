// AboutTestsSection.jsx
import React from "react";

export default function AboutTestsSection() {
  return (
    <section
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "80px 24px 40px",
        color: "#f5f5f5",
        textAlign: "left",
      }}
    >
      <h2
        style={{
          fontSize: "2rem",
          marginBottom: "16px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        About the tests
      </h2>

      <p
        style={{
          fontSize: "0.98rem",
          lineHeight: 1.7,
          marginBottom: "32px",
          maxWidth: "720px",
        }}
      >
        The assessment pathway in Crossroad Orienta combines several short,
        research-inspired tests. Together, they build a profile of your
        strengths, learning preferences, and potential career directions.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px",
        }}
      >
        {/* Example test 1 */}
        <div>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "6px" }}>
            Cognitive Flexibility
          </h3>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, opacity: 0.9 }}>
            Measures how easily you adapt to new information and switch between
            tasks — a key skill for complex problem-solving and decision-making.
          </p>
        </div>

        {/* Example test 2 */}
        <div>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "6px" }}>
            Memory &amp; Recall
          </h3>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, opacity: 0.9 }}>
            Evaluates short-term and working memory, which strongly influence
            how efficiently you learn and retain new material.
          </p>
        </div>

        {/* Example test 3 */}
        <div>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "6px" }}>
            Attention &amp; Focus
          </h3>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, opacity: 0.9 }}>
            Assesses your ability to stay concentrated, filter distractions, and
            maintain accuracy over time.
          </p>
        </div>

        {/* Example test 4 */}
        <div>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "6px" }}>
            Logic &amp; Problem-Solving
          </h3>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, opacity: 0.9 }}>
            Examines your analytical reasoning and structured thinking — crucial
            for STEM fields, engineering, and strategic roles.
          </p>
        </div>

        {/* Example test 5 */}
        <div>
          <h3 style={{ fontSize: "1.05rem", marginBottom: "6px" }}>
            Spatial Reasoning
          </h3>
          <p style={{ fontSize: "0.9rem", lineHeight: 1.6, opacity: 0.9 }}>
            Looks at how you understand shapes, patterns, and space, which is
            important in architecture, design, and technical disciplines.
          </p>
        </div>
      </div>
    </section>
  );
}
