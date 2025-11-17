// src/components/HomePageC.jsx
import React, { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ScrollControls, Scroll, useScroll } from "@react-three/drei";
import * as THREE from "three";            // <-- important
import FourCrossroads from "./FourCrossroads";

function CameraRig() {
  const { camera } = useThree();
  const scroll = useScroll();

  useFrame(() => {
    const t = scroll.offset; // 0 → 1

    // Camera moves from very high/far to closer
    const y = 130 - t * 70;   // 130 → 60
    const z = 280 - t * 150;  // 280 → 130
    camera.position.set(0, y, z);

    const lookY = 60 - t * 45; // 60 → 15
    camera.lookAt(0, lookY, 0);
  });

  return null;
}

// City appears only after we scroll a bit (so title has time to go away)
function CityScene({ onSelectTest }) {
  const group = useRef();
  const scroll = useScroll();

  useFrame(() => {
    const t = scroll.offset; // 0 → 1

    const start = 0.4; // city starts appearing after 40% scroll
    const end = 0.9;
    let k = (t - start) / (end - start);
    k = THREE.MathUtils.clamp(k, 0, 1);

    if (group.current) {
      // from hidden way below to normal height
      group.current.position.y = THREE.MathUtils.lerp(-60, 0, k);
      const s = THREE.MathUtils.lerp(0.95, 1.05, k);
      group.current.scale.set(s, s, s);
      group.current.visible = k > 0.001;
    }
  });

  return (
    <group ref={group}>
      <FourCrossroads onSelectTest={onSelectTest} />
    </group>
  );
}

export default function HomePageC({ setDialog }) {
  const [selectedTest, setSelectedTest] = React.useState(null);

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#020617" }}>
      <Canvas
        camera={{ position: [0, 130, 280], fov: 40, near: 1, far: 700 }}
        style={{ width: "100%", height: "100%" }}
      >
        <color attach="background" args={["#020617"]} />

        <ambientLight intensity={0.6} />
        <directionalLight position={[40, 80, 40]} intensity={0.9} />

        <Suspense fallback={null}>
          <ScrollControls pages={2.6} damping={0.25}>
            <CameraRig />

            {/* 3D city section */}
            <Scroll>
              <CityScene onSelectTest={setSelectedTest} />
            </Scroll>

            {/* HTML overlay scrolling */}
            <Scroll html>
              {/* FIRST SCREEN: title only */}
              <section
                style={{
                  height: "100vh",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  color: "#e5f0ff",
                  pointerEvents: "none",
                }}
              >
                <h1
                  style={{
                    fontSize: "64px",
                    letterSpacing: "0.2em",
                    fontWeight: 800,
                    marginBottom: "16px",
                  }}
                >
                  CROSSROAD ORIENTA
                </h1>
                <p
                  style={{
                    fontSize: "18px",
                    maxWidth: "520px",
                    opacity: 0.85,
                  }}
                >
                  A 3D journey through the four crossroads of your orientation:
                  Spatial • Logic • Attention • Memory.
                </p>
                <div style={{ marginTop: "48px", fontSize: "14px", opacity: 0.7 }}>
                  Scroll to enter the city ↓
                </div>
              </section>

              {/* Extra space so title moves well off-screen
                  before the city is fully in view */}
              <section style={{ height: "160vh" }} />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>

      {/* Overlay for selected test */}
      {selectedTest && (
        <div
          style={{
            position: "absolute",
            top: 80,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#122244",
            color: "#fff",
            padding: "20px 40px",
            borderRadius: 12,
            boxShadow: "0 0 20px rgba(0,0,0,0.5)",
            zIndex: 10,
          }}
        >
          <h2>{selectedTest} Test</h2>
          <p>Here goes your test content for {selectedTest}.</p>
          <button
            onClick={() => setSelectedTest(null)}
            style={{
              marginTop: 10,
              padding: "6px 12px",
              borderRadius: 6,
              border: "none",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
