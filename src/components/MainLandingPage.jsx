// src/components/MainLandingPage.jsx
import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollControls, Scroll } from "@react-three/drei";
import * as THREE from "three";

// Galaxy / stars background
function GalaxyScene({ scale = 1 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y += clock.getElapsedTime() * 0.001; // slow rotation
  });

  return (
    <group ref={ref}>
      {/* simple stars effect using Points */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attachObject={["attributes", "position"]}
            count={5000}
            array={new Float32Array(
              Array.from({ length: 5000 }, () => (Math.random() - 0.5) * 2000)
            )}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.5} />
      </points>
    </group>
  );
}

// Floating / subtle idle camera motion
function CameraRig() {
  const ref = useRef();
  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.1) * 2;
    camera.position.y = 5 + Math.sin(t * 0.3) * 1.5;
    camera.position.z = 20;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function MainLandingPage() {
  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
      <Canvas camera={{ position: [0, 5, 20], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 20, 10]} intensity={1} />
        <Suspense fallback={null}>
          <ScrollControls pages={2} damping={0.5}>
            <CameraRig />
            <GalaxyScene />

            {/* HTML overlay */}
            <Scroll html>
              {/* Fullscreen intro */}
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
                    fontWeight: 800,
                    letterSpacing: "0.2em",
                    marginBottom: "16px",
                    transform: "translateY(0px)",
                    animation: "titleMove 3s ease-out",
                  }}
                >
                  CROSSROAD ORIENTA
                </h1>
                <p
                  style={{
                    fontSize: "18px",
                    maxWidth: "520px",
                    opacity: 0.85,
                    marginBottom: "48px",
                    animation: "fadeIn 2.5s ease-out",
                  }}
                >
                  A 3D journey through the four crossroads of your orientation:
                  Spatial • Logic • Attention • Memory.
                </p>
                <div
                  style={{
                    fontSize: "14px",
                    opacity: 0.7,
                    animation: "bounce 2s infinite",
                  }}
                >
                  Scroll to explore ↓
                </div>
              </section>

              {/* Spacer for scroll */}
              <section style={{ height: "100vh" }} />
            </Scroll>
          </ScrollControls>
        </Suspense>
      </Canvas>

      {/* Animations for title / scroll hint */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }

          @keyframes titleMove {
            0% { transform: scale(0.8); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>
    </div>
  );
}
