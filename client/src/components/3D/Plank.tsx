import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Mesh } from "three";

interface PlankProps {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  teamId: string;
}

export default function Plank({ position, rotation, color, teamId }: PlankProps) {
  const plankRef = useRef<Mesh>(null);
  
  // Load Habbo-style wood texture for authentic pixel planks
  const woodTexture = useTexture("/textures/wood.jpg");

  // Slight floating animation
  useFrame((state) => {
    if (plankRef.current) {
      plankRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.05;
    }
  });

  return (
    <group>
      {/* Main Habbo-style wooden plank */}
      <mesh 
        ref={plankRef}
        position={position}
        rotation={rotation}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.2, 0.3, 0.6]} />
        <meshStandardMaterial 
          map={woodTexture}
          roughness={0.9}
          metalness={0}
        />
      </mesh>

      {/* Bamboo joint details */}
      {[-0.8, 0, 0.8].map((offset, i) => (
        <mesh 
          key={`joint-${i}`}
          position={[position[0] + offset * Math.cos(rotation[1]), position[1] + 0.1, position[2] + offset * Math.sin(rotation[1])]}
          rotation={rotation}
        >
          <cylinderGeometry args={[0.35, 0.35, 0.1]} />
          <meshStandardMaterial color="#228B22" />
        </mesh>
      ))}

      {/* Tropical rope bindings */}
      <mesh 
        position={[position[0] - 0.6 * Math.cos(rotation[1]), position[1] + 0.05, position[2] - 0.6 * Math.sin(rotation[1])]}
        rotation={rotation}
      >
        <torusGeometry args={[0.12, 0.03]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh 
        position={[position[0] + 0.6 * Math.cos(rotation[1]), position[1] + 0.05, position[2] + 0.6 * Math.sin(rotation[1])]}
        rotation={rotation}
      >
        <torusGeometry args={[0.12, 0.03]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
    </group>
  );
}
