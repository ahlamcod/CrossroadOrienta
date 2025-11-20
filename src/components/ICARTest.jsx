import React, { useState } from "react";

// Sample 16-item ICAR Test (text + image placeholders)
const icarQuestions = [
  {
    type: "matrix",
    text: "Matrix Reasoning: Select the best answer to complete the figure.",
    options: ["A", "B", "C", "D", "E", "F"],
    correct: 3, // index of correct answer
    image: true, // placeholder for future image
  },
  {
    type: "letter",
    text: "Letter and Number Series: In the following series, what letter comes next? V Q M J H",
    options: ["E", "F", "G", "H", "I", "J"],
    correct: 2,
    image: false,
  },
  {
    type: "verbal",
    text: "Verbal Reasoning: Zach is taller than Matt and Richard is shorter than Zach. Which statement is most accurate?",
    options: [
      "Richard is taller than Matt",
      "Richard is shorter than Matt",
      "Richard is as tall as Matt",
      "It's impossible to tell"
    ],
    correct: 3,
    image: false,
  },
  {
    type: "3d",
    text: "3-Dimensional Rotation: Select the choice that represents a rotation of the cube labeled X.",
    options: ["A","B","C","D","E","F","G","H"],
    correct: 2,
    image: true,
  },
  // Add remaining questions here, with image: true for image-based items
  // e.g., placeholders for Number Series, Perceptual Maze, Progressive Matrices...
];

const ICARTest = ({ onClose }) => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(icarQuestions.length).fill(null));

  const handleChange = (e) => {
    const updated = [...answers];
    updated[current] = Number(e.target.value);
    setAnswers(updated);
  };

  const handleNext = () => current < icarQuestions.length - 1 && setCurrent(current + 1);
  const handlePrev = () => current > 0 && setCurrent(current - 1);

  const handleSubmit = () => {
    console.log("ICAR Test Answers:", answers);
    alert("ICAR Test submitted! Check console for answers.");
    onClose();
  };

  const q = icarQuestions[current];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.95)",
        color: "#fff",
        zIndex: 200,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <h2 style={{ marginBottom: 12 }}>ICAR Test</h2>
      <p style={{ marginBottom: 20 }}>{q.text}</p>

      {q.image && (
        <div
          style={{
            width: 250,
            height: 250,
            background: "#222",
            border: "2px dashed #555",
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#888",
            fontSize: 14,
          }}
        >
          Image placeholder
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: 20 }}>
        {q.options.map((opt, i) => (
          <label key={i} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
            <input
              type="radio"
              name={`q${current}`}
              value={i}
              checked={answers[current] === i}
              onChange={handleChange}
              style={{ cursor: "pointer" }}
            />
            {opt}
          </label>
        ))}
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <button
          onClick={handlePrev}
          disabled={current === 0}
          style={{ padding: "8px 16px", borderRadius: 8, cursor: current === 0 ? "not-allowed" : "pointer" }}
        >
          ← Previous
        </button>

        {current === icarQuestions.length - 1 ? (
          <button
            onClick={handleSubmit}
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              cursor: "pointer",
              background: "linear-gradient(90deg, #3b82f6 0%, #6366f1 50%, #a855f7 100%)",
              border: "none",
              color: "#fff",
            }}
          >
            Submit ✅
          </button>
        ) : (
          <button
            onClick={handleNext}
            style={{
              padding: "8px 16px",
              borderRadius: 8,
              cursor: "pointer",
              background: "linear-gradient(90deg, #3b82f6 0%, #6366f1 50%, #a855f7 100%)",
              border: "none",
              color: "#fff",
            }}
          >
            Next →
          </button>
        )}
      </div>

      <button
        onClick={onClose}
        style={{
          marginTop: 20,
          background: "transparent",
          border: "1px solid #fff",
          borderRadius: 8,
          padding: "6px 12px",
          cursor: "pointer",
        }}
      >
        Close Test
      </button>
    </div>
  );
};

export default ICARTest;

