// src/components/LandingPageIntro.jsx
import React from "react";
import { Canvas } from "@react-three/fiber";
import GalaxyScene from "./GalaxyScene";

export default function LandingPageIntro({ onAccountCreated }) {
  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        minHeight: "100vh",
        color: "white",
        overflowX: "hidden",
      }}
    >
      {/* ===== 3D GALAXY BACKGROUND ===== */}
      <Canvas
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
        }}
        camera={{ position: [0, 0, 10], fov: 45 }}
      >
        <color attach="background" args={["#020617"]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={1.2} />
        <GalaxyScene scale={8} />
      </Canvas>

      {/* soft glow overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(56,189,248,0.3) 0, transparent 55%), " +
            "radial-gradient(circle at 80% 0%, rgba(129,140,248,0.35) 0, transparent 60%)",
          opacity: 0.8,
        }}
      />

      {/* ===== CONTENT ON TOP ===== */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {/* SECTION 1 — HERO */}
        <section
          style={{
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <p
            style={{
              marginTop: "30px",
              fontSize: "1.1rem",
              opacity: 0.7,
            }}
          >
            ─────────────── WELCOME ───────────────
          </p>
          <h1
            style={{
              fontSize: "3.8rem",
              marginBottom: "24px",
              letterSpacing: "0.15em",
            }}
          >
            CROSSROAD ORIENTA
          </h1>
          <p
            style={{
              fontSize: "1.4rem",
              maxWidth: "700px",
              lineHeight: 1.6,
              opacity: 0.9,
            }}
          >
            Discover your academic and professional path through powerful
            international orientation tests.
          </p>
        </section>

        {/* SECTION 2 — WHAT ARE THESE TESTS? */}
<section
  style={{
    minHeight: "70vh",
    padding: "120px 16px 40px",
    textAlign: "center",
  }}
>
  <h2 style={{ fontSize: "2.6rem", marginBottom: "20px" }}>
    What Are These Tests?
  </h2>
  <p
    style={{
      maxWidth: "800px",
      margin: "0 auto",
      fontSize: "1.15rem",
      lineHeight: 1.7,
      opacity: 0.9,
    }}
  >
    The Crossroad Orienta pathway combines personality, cognitive ability,
    well-being, and motivation assessments that are widely used in education
    and psychological research. Together, they help you build a structured
    view of who you are, how you think, and what kind of paths may fit you
    best — all inside an interactive 3D city.
  </p>
</section>

 {/* SECTION 3 — ABOUT THE TESTS (each test explained) */}
<section
  style={{
    minHeight: "80vh",
    padding: "40px 16px 80px",
    maxWidth: "950px",
    margin: "0 auto",
  }}
>
  <h2
    style={{
      fontSize: "2.2rem",
      marginBottom: "16px",
      textAlign: "left",
    }}
  >
    About the Tests
  </h2>
  <p
    style={{
      fontSize: "1rem",
      lineHeight: 1.8,
      opacity: 0.9,
      maxWidth: "760px",
      textAlign: "left",
      marginBottom: "32px",
    }}
  >
    Each crossroad in the city corresponds to one part of your profile:
    personality, thinking style, emotional well-being, and motivation. These
    short, research-inspired questionnaires and tasks are designed to give you
    a clear, structured overview — not a diagnosis — of your strengths and
    tendencies.
  </p>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "24px",
    }}
  >
    {/* Personality Assessment */}
    <div>
      <h3
        style={{
          fontSize: "1.05rem",
          marginBottom: "6px",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        Personality Profile (Big Five)
      </h3>
      <p
        style={{
          fontSize: "0.95rem",
          lineHeight: 1.7,
          opacity: 0.9,
        }}
      >
        Based on Big Five personality dimensions (such as openness,
        conscientiousness, and extraversion), this assessment uses an
        IPIP-NEO style questionnaire to describe how you typically think,
        feel, and behave in everyday situations.
      </p>
    </div>

    {/* Cognitive Ability / Intelligence */}
    <div>
      <h3
        style={{
          fontSize: "1.05rem",
          marginBottom: "6px",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        Cognitive Ability (Matrix Reasoning)
      </h3>
      <p
        style={{
          fontSize: "0.95rem",
          lineHeight: 1.7,
          opacity: 0.9,
        }}
      >
        Inspired by the ICAR Matrix Reasoning tasks, this test looks at how
        you detect patterns, complete visual sequences, and solve abstract
        problems — core elements of fluid intelligence.
      </p>
    </div>

    {/* Mental Health Screening */}
    <div>
      <h3
        style={{
          fontSize: "1.05rem",
          marginBottom: "6px",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        Well-Being Check (Mood &amp; Anxiety)
      </h3>
      <p
        style={{
          fontSize: "0.95rem",
          lineHeight: 1.7,
          opacity: 0.9,
        }}
      >
        Short screening scales inspired by PHQ-9 and GAD-7 help you reflect on
        depressive and anxiety-related symptoms. They are not diagnostic tools,
        but they can signal when it might be helpful to speak with a
        professional.
      </p>
    </div>

    {/* Ambition / Motivation – Grit */}
    <div>
      <h3
        style={{
          fontSize: "1.05rem",
          marginBottom: "6px",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        Ambition &amp; Grit
      </h3>
      <p
        style={{
          fontSize: "0.95rem",
          lineHeight: 1.7,
          opacity: 0.9,
        }}
      >
        Using a Grit Scale–style questionnaire (inspired by the work of Angela
        Duckworth), this part explores your perseverance, consistency of
        interests, and ability to stay committed to long-term goals.
      </p>
    </div>
  </div>

  <p
    style={{
      fontSize: "0.8rem",
      opacity: 0.75,
      marginTop: "28px",
      maxWidth: "760px",
      lineHeight: 1.6,
    }}
  >
    These instruments are intended for educational and orientation purposes
    only and do not replace a full clinical or psychological assessment by a
    qualified professional.
  </p>
</section>


        {/* SECTION 4 — CTA */}
        <section
          style={{
            minHeight: "60vh",
            padding: "80px 16px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "2.4rem", marginBottom: "24px" }}>
            Ready to Start Your Journey?
          </h2>

          <button
            onClick={onAccountCreated}
            style={{
              background: "rgba(30,60,150,0.4)",
              color: "#fff",
              padding: "14px 36px",
              borderRadius: "999px",
              fontSize: "1.2rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
              border: "1px solid rgba(120,150,255,0.5)",
              boxShadow: "0 0 10px rgba(80,120,255,0.5)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 10px 20px rgba(59,130,246,0.55)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 10px 20px rgba(59,130,246,0.4)";
            }}
          >
            Create an Account
          </button>

          <p
            style={{
              marginTop: "20px",
              fontSize: "1rem",
              opacity: 0.8,
            }}
          >
            You can access the 3D Crossroads City after creating your account.
          </p>
        </section>

        {/* SECTION 5 — ACADEMIC-STYLE QUOTE (bottom, centered) */}
        <section
          style={{
            padding: "30px 16px 60px",
            textAlign: "center",
            color: "#d0d0d0",
          }}
        >
          <p
            style={{
              fontSize: "0.9rem",
              fontStyle: "italic",
              lineHeight: 1.7,
              maxWidth: "700px",
              margin: "0 auto 8px",
            }}
          >
            “Career-orientation models consistently rely on validated assessment
            tools to guide individuals toward suitable academic and professional
            paths.”
          </p>
          <p
            style={{
              fontSize: "0.8rem",
              opacity: 0.8,
            }}
          >
            — Vocational Guidance Studies
          </p>
        </section>
      </div>
    </div>
  );
}
