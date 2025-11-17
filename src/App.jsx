// src/App.jsx
import React, { useState } from "react";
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

/** Simple placeholder dashboard for trends/stats */
function DashboardScreen({ user, onBack }) {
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
        Here you&apos;ll see your test history, trends and orientation
        recommendations. This is a simple placeholder layout for now.
      </p>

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
          <p style={{ opacity: 0.8, fontSize: 14 }}>0 / 4 so far</p>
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
        <div
          style={{
            padding: 16,
            borderRadius: 16,
            background: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(148,163,184,0.7)",
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: 8, fontSize: 16 }}>
            Trends
          </h3>
          <p style={{ opacity: 0.8, fontSize: 14 }}>
            Charts of your abilities over time will live here.
          </p>
        </div>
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
