// src/components/CityView.jsx
import React, { useState, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import FourCrossroads from "./FourCrossroads";
import GalaxyScene from "./GalaxyScene";
import * as THREE from "three";

// Tests
import ICARTest from "./ICARTest";
import PersonalityTest from "./PersonalityTest";
import MentalHealthTest from "./MentalHealthTest";
import GritTest from "./GritTest";

/* === Helper to read center from Vector3 OR array === */
function extractCenter(center) {
  if (!center) return null;
  if (center instanceof THREE.Vector3) return {
    x: center.x,
    y: center.y,
    z: center.z
  };
  if (Array.isArray(center) && center.length >= 3) return {
    x: center[0],
    y: center[1],
    z: center[2]
  };
  return null;
}

/* === Inner 3D city scene === */
function CityScene({ focus, onSelectTest }) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const defaultPos = useRef(new THREE.Vector3(0, 160, 420)).current;
  const defaultTarget = useRef(new THREE.Vector3(0, 30, -70)).current;
  const isAutoRef = useRef(true);

  useEffect(() => {
    isAutoRef.current = true;
  }, [focus]);

  useFrame((_, delta) => {
    const lerpSpeed = 3 * delta;
    const center = focus ? extractCenter(focus.center) : null;

    let targetPos, targetLook;
    if (center) {
      const { x: cx, z: cz } = center;
      targetPos = new THREE.Vector3(cx, 260, cz);
      targetLook = new THREE.Vector3(cx, 0, cz);
    } else {
      targetPos = defaultPos;
      targetLook = defaultTarget;
    }

    if (isAutoRef.current) {
      camera.position.lerp(targetPos, lerpSpeed);
      controlsRef.current?.target.lerp(targetLook, lerpSpeed);
      controlsRef.current?.update();

      if (camera.position.distanceTo(targetPos) < 0.8) {
        isAutoRef.current = false;
      }
    } else {
      controlsRef.current?.update();
    }
  });

  return (
    <>
      {/* Galaxy background */}
      <group renderOrder={-10} scale={200} position={[0, -7000, 0]}>
        <GalaxyScene />
      </group>

      {/* Lights */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[40, 80, 30]} intensity={1.4} />

      {/* Crossroads grid */}
      <FourCrossroads onSelectTest={onSelectTest} activeKey={focus?.title} />

      {/* Camera controls */}
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom
        maxPolarAngle={Math.PI / 2}
        minDistance={40}
        maxDistance={550}
      />
    </>
  );
}

/* === Main CityView === */
export default function CityView() {
  const [selected, setSelected] = useState(null);
  const [showTest, setShowTest] = useState(false);

  const handleSelectFromPins = (info) => setSelected(info);
  const closeModal = () => setSelected(null);
  const startSelectedTest = () => setShowTest(true);

  // Map of test titles to their respective components
  const TEST_COMPONENTS = {
    Intelligence: ICARTest,
    Personality: PersonalityTest,
    "Mental Health": MentalHealthTest,
    Ambitions: GritTest,
  };

  // Dynamically render the selected test
  const SelectedTestComponent =
    showTest && selected ? TEST_COMPONENTS[selected.title] : null;

  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh", color: "white", overflow: "hidden" }}>
      <Canvas camera={{ position: [0, 160, 420], fov: 45, near: 1, far: 20000 }} style={{ width: "100vw", height: "100vh" }}>
        <color attach="background" args={["#020617"]} />
        <CityScene focus={selected} onSelectTest={handleSelectFromPins} />
      </Canvas>

      {/* Glowing overlay */}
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

      {/* Pin modal */}
      {selected && !showTest && (
        <div style={{ position: "fixed", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.45)", zIndex: 80 }}>
          <div style={{ background: "rgba(15,23,42,0.96)", borderRadius: 16, padding: "24px 28px", width: 360, color: "#e5e7eb", boxShadow: "0 24px 60px rgba(0,0,0,0.6)", border: "1px solid rgba(148,163,184,0.6)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>{selected.title} Test</h2>
              <button onClick={closeModal} style={{ background: "transparent", border: "none", color: "#e5e7eb", fontSize: 22, cursor: "pointer", lineHeight: 1 }}>×</button>
            </div>

            <p style={{ marginBottom: 18, fontSize: 14, lineHeight: 1.5 }}>
              This test will measure your <b>{selected.title.toLowerCase()}</b> abilities.
              You’ll earn XP and coins based on your performance.
            </p>

            <button
              style={{
                width: "100%",
                padding: "10px 0",
                borderRadius: 999,
                border: "none",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: 15,
                background: "linear-gradient(90deg, #3b82f6 0%, #6366f1 50%, #a855f7 100%)",
                color: "#fff",
              }}
              onClick={startSelectedTest}
            >
              Start {selected.title} Test
            </button>
          </div>
        </div>
      )}

      {/* Render the selected test dynamically */}
      {SelectedTestComponent && <SelectedTestComponent onClose={() => setShowTest(false)} />}
    </div>
  );
}

