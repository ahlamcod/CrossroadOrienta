import React, { useState } from "react";

const questions = [
  "I am the life of the party.",
  "I feel little concern for others.",
  "I am always prepared.",
  "I get stressed out easily.",
  "I have a rich vocabulary.",
  "I don't talk a lot.",
  "I am interested in people.",
  "I leave my belongings around.",
  "I am relaxed most of the time.",
  "I have difficulty understanding abstract ideas.",
  "I feel comfortable around people.",
  "I insult people.",
  "I pay attention to details.",
  "I worry about things.",
  "I have a vivid imagination.",
  "I keep in the background.",
  "I sympathize with others' feelings.",
  "I make a mess of things.",
  "I seldom feel blue.",
  "I am not interested in abstract ideas.",
  "I start conversations.",
  "I am not interested in other people's problems.",
  "I get chores done right away.",
  "I am easily disturbed.",
  "I have excellent ideas.",
  "I have little to say.",
  "I have a soft heart.",
  "I often forget to put things back in their proper place.",
  "I get upset easily.",
  "I do not have a good imagination.",
  "I talk to a lot of different people at parties.",
  "I am not really interested in others.",
  "I like order.",
  "I change my mood a lot.",
  "I am quick to understand things.",
  "I don't like to draw attention to myself.",
  "I take time out for others.",
  "I shirk my duties.",
  "I have frequent mood swings.",
  "I use difficult words.",
  "I don't mind being the center of attention.",
  "I feel others' emotions.",
  "I follow a schedule.",
  "I get irritated easily.",
  "I spend time reflecting on things.",
  "I am quiet around strangers.",
  "I make people feel at ease.",
  "I am exacting in my work.",
  "I often feel blue.",
  "I am full of ideas.",
];

// Compute OCEAN from 50 answers (1–5 Likert), return normalized [0,1] + neuroticism
function computeOceanScores(answers) {
  const get = (item) => answers[item - 1] ?? 3;
  const sum = (items) => items.reduce((acc, i) => acc + get(i), 0);
  const sumRev = (items) =>
    items.reduce((acc, i) => acc + (6 - get(i)), 0); // reverse-coded

  // Extraversion
  const E =
    sum([1, 11, 21, 31, 41]) + sumRev([6, 16, 26, 36, 46]);
  // Agreeableness
  const A =
    sum([7, 17, 27, 37, 42, 47]) + sumRev([2, 12, 22, 32]);
  // Conscientiousness
  const C =
    sum([3, 13, 23, 33, 43, 48]) + sumRev([8, 18, 28, 38]);
  // Emotional stability (inverse of Neuroticism)
  const ES =
    sum([9, 19]) + sumRev([4, 14, 24, 29, 34, 39, 44, 49]);
  // Openness
  const O =
    sum([5, 15, 25, 35, 40, 45, 50]) + sumRev([10, 20, 30]);

  // Normalize raw 5–50 → [0, 1]
  const norm = (raw) => (raw - 5) / 45;

  const extraversion = norm(E);
  const agreeableness = norm(A);
  const conscientiousness = norm(C);
  const emotional_stability = norm(ES);
  const openness = norm(O);
  const neuroticism = 1 - emotional_stability; // simple inverse

  return {
    extraversion,
    agreeableness,
    conscientiousness,
    emotional_stability,
    openness,
    neuroticism,
  };
}

const PersonalityTest = ({ onClose }) => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(3)); // default neutral
  const [loading, setLoading] = useState(false);

  const handleAnswer = (num) => {
    const updated = [...answers];
    updated[current] = num;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const scores = computeOceanScores(answers); // normalized [0,1]

      // 1) Save OCEAN scores for the dashboard
      localStorage.setItem("oceanScores", JSON.stringify(scores));

      // 2) Call backend to get recommended major
      let major = null;
      try {
        const res = await fetch("http://127.0.0.1:8000/api/recommend-major", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(scores),
        });

        if (res.ok) {
          const data = await res.json();
          if (data && data.major) {
            major = data.major;
          }
        } else {
          console.error("Backend returned status:", res.status);
        }
      } catch (err) {
        console.error("Error contacting backend:", err);
      }

      if (major) {
        localStorage.setItem("recommendedMajor", major);
      } else {
        // If backend failed or returned nothing, clear old ghost values
        localStorage.removeItem("recommendedMajor");
      }

      console.log("OCEAN scores:", scores);
      console.log("Recommended major:", major);

      // Close test overlay
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.95)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          background: "linear-gradient(145deg, #1f2937, #111827)",
          borderRadius: 20,
          boxShadow: "0 0 40px rgba(59,130,246,0.6)",
          padding: "30px 40px",
          maxWidth: 600,
          width: "90%",
          color: "#e5e7eb",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Progress bar */}
        <div
          style={{
            width: "100%",
            height: 8,
            background: "#111827",
            borderRadius: 4,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: `${((current + 1) / questions.length) * 100}%`,
              height: "100%",
              background: "linear-gradient(90deg, #3b82f6, #a855f7)",
              borderRadius: 4,
              transition: "width 0.3s",
            }}
          />
        </div>

        {/* Question */}
        <p
          style={{
            fontSize: 20,
            textAlign: "center",
            marginBottom: 24,
            textShadow: "0 0 6px rgba(59,130,246,0.7)",
          }}
        >
          {questions[current]}
        </p>

        {/* Answer buttons */}
        <div style={{ display: "flex", gap: "12px", marginBottom: 30 }}>
          {[1, 2, 3, 4, 5].map((num) => (
            <button
              key={num}
              onClick={() => handleAnswer(num)}
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "none",
                background: answers[current] === num ? "#3b82f6" : "#374151",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
                transition: "0.2s",
                boxShadow:
                  answers[current] === num
                    ? "0 0 12px rgba(59,130,246,0.8)"
                    : "none",
              }}
            >
              {num}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div
          style={{ display: "flex", justifyContent: "space-between", width: "100%" }}
        >
          <button
            onClick={handlePrev}
            disabled={current === 0 || loading}
            style={{
              padding: "10px 20px",
              borderRadius: 12,
              border: "none",
              background: "#3b82f6",
              color: "#fff",
              fontWeight: 600,
              cursor:
                current === 0 || loading ? "not-allowed" : "pointer",
              boxShadow: "0 0 15px rgba(59,130,246,0.5)",
              transition: "0.2s",
              opacity: current === 0 || loading ? 0.5 : 1,
            }}
          >
            ← Previous
          </button>

          {current === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                border: "none",
                background: "#a855f7",
                color: "#fff",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                boxShadow: "0 0 20px rgba(168,85,247,0.8)",
                animation: "pulse 1.5s infinite",
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Saving..." : "Submit ✅"}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={loading}
              style={{
                padding: "10px 20px",
                borderRadius: 12,
                border: "none",
                background: "#3b82f6",
                color: "#fff",
                fontWeight: 600,
                cursor: loading ? "not-allowed" : "pointer",
                boxShadow: "0 0 15px rgba(59,130,246,0.5)",
                transition: "0.2s",
                opacity: loading ? 0.7 : 1,
              }}
            >
              Next →
            </button>
          )}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          disabled={loading}
          style={{
            marginTop: 24,
            background: "transparent",
            border: "1px solid #fff",
            borderRadius: 8,
            padding: "6px 12px",
            cursor: loading ? "not-allowed" : "pointer",
            color: "#fff",
          }}
        >
          Close Test
        </button>
      </div>

      {/* Pulse animation keyframes */}
      <style>
        {`
          @keyframes pulse {
            0% { box-shadow: 0 0 20px rgba(168,85,247,0.8); }
            50% { box-shadow: 0 0 30px rgba(168,85,247,1); }
            100% { box-shadow: 0 0 20px rgba(168,85,247,0.8); }
          }
        `}
      </style>
    </div>
  );
};

export default PersonalityTest;
