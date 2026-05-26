import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useEffect, useRef } from "react";

export default function Key() {
  const { scene } = useGLTF("/models/key.glb");

  const ref = useRef<THREE.Group>(null);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;

        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const material = mesh.material as THREE.MeshStandardMaterial;

        // FIX transparency issues
        material.transparent = false;
        material.opacity = 1;
        material.depthWrite = true;

        // Optional if normals are weird
        material.side = THREE.DoubleSide;

        // Metallic dungeon look
        material.metalness = 1;
        material.roughness = 0.3;
      }
    });
  }, [scene]);

  // Floating rotation animation
  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y += 0.004;

    ref.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
  });

  return <primitive ref={ref} object={scene} scale={1} position={[0, 0, 0]} />;
}
