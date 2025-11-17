// src/components/FourCrossroads.jsx
import React, { useMemo } from "react";
import { Html, useGLTF, Preload } from "@react-three/drei";
import * as THREE from "three";

const SPACING = 120; // bigger spacing so models don’t overlap
const SCALE = 0.9;

/* ==== City model ==== */
function CrossModel({ url, position }) {
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(), [scene]);

  cloned.traverse((o) => (o.frustumCulled = true));

  return <primitive object={cloned} position={position} scale={SCALE} />;
}

/* ==== HTML Pin ==== */
function Pin({ worldPosition, label, onClick }) {
  return (
    <Html position={[worldPosition[0], worldPosition[1] + 18, worldPosition[2]]} center>
      <button
        onClick={onClick}
        style={{
          padding: "6px 16px",
          borderRadius: 999,
          border: "1px solid rgba(255,255,255,0.6)",
          background: "rgba(10,20,40,0.8)",
          color: "#ffffff",
          fontSize: 12,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          cursor: "pointer",
          backdropFilter: "blur(8px)",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </button>
    </Html>
  );
}

/* ==== Main Crossroads Grid (2×2) ==== */
export default function FourCrossroads({ onSelectTest, activeKey }) {
  const cities = [
    {
      key: "Personality",
      model: "/models/crossroadA/scene.gltf",
      center: [-SPACING, 0, +SPACING],
    },
    {
      key: "Intelligence",
      model: "/models/crossroadB/scene.gltf",
      center: [SPACING, 0, +SPACING],
    },
    {
      key: "Mental Health",
      model: "/models/crossroadC/scene.gltf",
      center: [-SPACING, 0, -SPACING],
    },
    {
      key: "Ambitions",
      model: "/models/crossroadD/scene.gltf",
      center: [SPACING, 0, -SPACING],
    },
  ];

  return (
    <group>
      {cities.map((city) => {
        const isActive = activeKey === city.key;

        return (
          <group key={city.key}>
            <CrossModel url={city.model} position={city.center} />

            {/* hide pin when that test is selected */}
            {!isActive && (
              <Pin
                worldPosition={city.center}
                label={`${city.key} Test`}
                onClick={() =>
                  onSelectTest?.({
                    title: city.key,
                    center: new THREE.Vector3(
                      city.center[0],
                      city.center[1],
                      city.center[2]
                    ),
                  })
                }
              />
            )}
          </group>
        );
      })}

      <Preload all />
    </group>
  );
}
