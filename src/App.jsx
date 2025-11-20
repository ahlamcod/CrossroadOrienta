// src/App.jsx
import React, { useState, useEffect } from "react";
import LandingPageIntro from "./components/LandingPageIntro";
import CreateAccount from "./components/CreateAccount";
import Login from "./components/Login";
import Header from "./components/Header";
import CityView from "./components/CityView";
import ProgressFooter from "./components/ProgressFooter";

/** Simple placeholder test screen for now */
function TestScreen({ testName, onExit }) {
  const safeName = testName || "Orientation";

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "#020617",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
      }}
    >
      <h1 style={{ fontSize: "2.4rem", marginBottom: "16px" }}>
        {safeName} Test (Coming Soon)
      </h1>
      <p
        style={{
          maxWidth: "600px",
          marginBottom: "32px",
          opacity: 0.85,
          lineHeight: 1.6,
        }}
      >
        Here you&apos;ll play the interactive {safeName.toLowerCase()} test
        inside the city. For now this is just a placeholder screen.
      </p>

      <button
        onClick={onExit}
        style={{
          padding: "10px 26px",
          borderRadius: 999,
          border: "1px solid rgba(148,163,184,0.8)",
          background: "transparent",
          color: "#e5e7eb",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        ← Back to the 3D City
      </button>
    </div>
  );
}

/** Dashboard screen showing OCEAN stats + recommended major */
function DashboardScreen({ user, onBack }) {
  const [scores, setScores] = useState(null);
  const [major, setMajor] = useState(null);

  useEffect(() => {
    try {
      const rawScores = localStorage.getItem("oceanScores");
      const savedMajor = localStorage.getItem("recommendedMajor");

      if (rawScores) setScores(JSON.parse(rawScores));
      if (savedMajor) setMajor(savedMajor);
    } catch (e) {
      console.error("Error reading dashboard data:", e);
    }
  }, []);

  const traitLabels = {
    extraversion: "Extraversion",
    agreeableness: "Agreeableness",
    conscientiousness: "Conscientiousness",
    emotional_stability: "Emotional Stability",
    neuroticism: "Neuroticism",
    openness: "Openness to Experience",
  };

  const traitEntries = scores ? Object.entries(scores) : [];
  const testsCompleted = scores ? 1 : 0; // personality done or not

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "#020617",
        color: "white",
        paddingTop: 80,
        paddingBottom: 80,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 24,
      }}
    >
      <h1 style={{ fontSize: "2.4rem", marginBottom: 8 }}>
        {user?.name || "Your"} Orientation Dashboard
      </h1>
      <p
        style={{
          maxWidth: 700,
          textAlign: "center",
          opacity: 0.85,
          lineHeight: 1.6,
        }}
      >
        This dashboard shows your personality profile (OCEAN) and the current
        recommended major predicted by our backend model.
      </p>

      {/* Top cards */}
      <div
        style={{
          marginTop: 12,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 18,
          width: "min(900px, 90vw)",
        }}
      >
        <div
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(148,163,184,0.7)",
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 16 }}>
            Tests completed
          </h3>
          <p style={{ opacity: 0.8, fontSize: 14 }}>
            {testsCompleted} / 4 so far
          </p>
        </div>

        {/* REAL recommended major card */}
        <div
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(148,163,184,0.7)",
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 16 }}>
            Recommended major
          </h3>
          <p style={{ opacity: 0.9, fontSize: 15, fontWeight: 600 }}>
            {major || "No major computed"}
          </p>
        </div>

        <div
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(148,163,184,0.7)",
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 16 }}>
            XP & coins
          </h3>
          <p style={{ opacity: 0.8, fontSize: 14 }}>
            Gamified rewards will appear here later.
          </p>
        </div>
      </div>

      {/* OCEAN profile */}
      <div
        style={{
          marginTop: 24,
          width: "min(900px, 90vw)",
          padding: 18,
          borderRadius: 18,
          background: "rgba(15,23,42,0.96)",
          border: "1px solid rgba(148,163,184,0.7)",
        }}
      >
        <h3
          style={{
            marginTop: 0,
            marginBottom: 12,
            fontSize: 18,
            fontWeight: 600,
          }}
        >
          Personality profile (OCEAN) – 0–100%
        </h3>

        {!scores && (
          <p style={{ opacity: 0.8, fontSize: 14 }}>
            No personality test results yet. Complete the Personality test in
            the 3D city to see your profile here.
          </p>
        )}

        {scores && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {traitEntries.map(([key, value]) => {
              const pct = Math.round(value * 100); // 0–1 → 0–100%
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
                    <span>{traitLabels[key] || key}</span>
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

        <p
          style={{
            marginTop: 12,
            fontSize: 11,
            color: "#9ca3af",
            lineHeight: 1.4,
          }}
        >
          *Scores are normalized from 0 to 1 based on your Big Five answers.
        </p>
      </div>

      <button
        onClick={onBack}
        style={{
          marginTop: 24,
          padding: "9px 22px",
          borderRadius: 999,
          border: "1px solid rgba(148,163,184,0.8)",
          background: "transparent",
          color: "#e5e7eb",
          fontWeight: 500,
          cursor: "pointer",
        }}
      >
        ← Back to the 3D City
      </button>
    </div>
  );
}

export default function App() {
  // landing | signup | login | city | test | dashboard
  const [screen, setScreen] = useState("landing");
  const [currentTest, setCurrentTest] = useState(null);
  const [user, setUser] = useState(null); // later: fill from real signup/login

  const goHome = () => setScreen("landing");
  const goSignup = () => setScreen("signup");
  const goLogin = () => setScreen("login");

  const goCity = () => {
    // temporary: set a demo user once they reach the city
    if (!user) {
      setUser({ name: "Ahlam" }); // or pull from signup later
    }
    setScreen("city");
  };

  const goDashboard = () => setScreen("dashboard");

  // called when user clicks "Start {test}" in the City modal
  const handleSelectTest = (testName) => {
    setCurrentTest(testName);
    setScreen("test");
  };

  const handleExitTest = () => {
    setCurrentTest(null);
    setScreen("city");
  };

  // progress footer step
  let currentStep = 1;
  if (screen === "city" || screen === "test") currentStep = 2;
  if (screen === "dashboard") currentStep = 3;

  return (
    <>
      <Header
        onLogoClick={goHome}
        onLoginClick={goLogin}
        onSignupClick={goSignup}
        onDashboardClick={goDashboard}
        user={user} // null on landing, set after city
      />

      {screen === "landing" && (
        <LandingPageIntro onAccountCreated={goSignup} />
      )}

      {screen === "signup" && (
        <CreateAccount onAccountCreated={goCity} onGoToLogin={goLogin} />
      )}

      {screen === "login" && (
        <Login onLoggedIn={goCity} onGoToSignup={goSignup} />
      )}

      {screen === "city" && (
        <div
          style={{
            position: "relative",
            width: "100vw",
            height: "100vh",
            overflow: "hidden",
          }}
        >
          <CityView onSelectTest={handleSelectTest} />
        </div>
      )}

      {screen === "test" && (
        <TestScreen
          testName={currentTest || "Orientation"}
          onExit={handleExitTest}
        />
      )}

      {screen === "dashboard" && (
        <DashboardScreen user={user} onBack={goCity} />
      )}

      {(screen === "city" || screen === "test" || screen === "dashboard") && (
        <ProgressFooter
          currentStep={currentStep}
          onDashboardClick={goDashboard}
        />
      )}
    </>
  );
}
