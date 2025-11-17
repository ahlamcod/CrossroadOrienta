// src/components/GalaxyScene.jsx
import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

export default function GalaxyScene({ scale = 1000}) {
  const { scene } = useGLTF("/sky/scene.gltf");
  const group = useRef();

  // Slow rotation for a bit of life
  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <group
  ref={group}
  position={[0, -25, -18]}
  scale={40}
>
  <primitive object={scene} />
</group>
  );
}

useGLTF.preload("/sky/scene.gltf");
