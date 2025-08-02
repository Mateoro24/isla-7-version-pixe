import { useRef } from "react";
import { useTexture } from "@react-three/drei";
import { Mesh } from "three";

interface IslandProps {
  position: [number, number, number];
}

export default function Island({ position }: IslandProps) {
  const meshRef = useRef<Mesh>(null);
  
  // Load Habbo-style tropical textures
  const grassTexture = useTexture("/textures/grass.png");
  const sandTexture = useTexture("/textures/sand.jpg");

  return (
    <group position={position}>
      {/* Habbo-style island with pixelated green grass */}
      <mesh ref={meshRef} position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.5, 3.5, 1.2, 8]} />
        <meshStandardMaterial 
          map={grassTexture}
          color="#10B981"
          roughness={1}
          metalness={0}
          flatShading={true}
        />
      </mesh>

      {/* Habbo-style sandy beach base */}
      <mesh position={[0, -0.6, 0]} receiveShadow>
        <cylinderGeometry args={[3.8, 3.8, 0.3, 8]} />
        <meshStandardMaterial 
          map={sandTexture}
          color="#FCD34D"
          roughness={1}
          metalness={0}
          flatShading={true}
        />
      </mesh>

      {/* Habbo-style palm tree with pixelated trunk */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[0.3, 2.5, 0.3]} />
        <meshStandardMaterial 
          color="#D97706"
          roughness={1}
          metalness={0}
          flatShading={true}
        />
      </mesh>

      {/* Habbo-style palm fronds - pixelated */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh 
          key={i}
          position={[
            Math.cos(i * Math.PI / 3) * 1.2,
            3.2,
            Math.sin(i * Math.PI / 3) * 1.2
          ]}
          rotation={[0, i * Math.PI / 3, -Math.PI / 5]}
        >
          <boxGeometry args={[2.2, 0.4, 0.1]} />
          <meshStandardMaterial 
            color="#059669"
            roughness={1}
            metalness={0}
            flatShading={true}
          />
        </mesh>
      ))}

      {/* Additional smaller palm trees */}
      <mesh position={[1.8, 1.2, 1.2]}>
        <cylinderGeometry args={[0.08, 0.12, 1.8]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh 
          key={`small1-${i}`}
          position={[
            1.8 + Math.cos(i * Math.PI / 2) * 0.8,
            2.2,
            1.2 + Math.sin(i * Math.PI / 2) * 0.8
          ]}
          rotation={[0, i * Math.PI / 2, -Math.PI / 6]}
        >
          <planeGeometry args={[1.2, 0.25]} />
          <meshStandardMaterial 
            color="#228B22" 
            side={2}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      <mesh position={[-1.5, 1.0, -1.8]}>
        <cylinderGeometry args={[0.08, 0.12, 1.5]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh 
          key={`small2-${i}`}
          position={[
            -1.5 + Math.cos(i * Math.PI / 2) * 0.6,
            1.8,
            -1.8 + Math.sin(i * Math.PI / 2) * 0.6
          ]}
          rotation={[0, i * Math.PI / 2, -Math.PI / 6]}
        >
          <planeGeometry args={[1.0, 0.2]} />
          <meshStandardMaterial 
            color="#228B22" 
            side={2}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}

      {/* Tiki totem pole in center */}
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 1.5]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      
      {/* Tiki face features */}
      <mesh position={[0, 2.8, 0.3]}>
        <sphereGeometry args={[0.05]} />
        <meshStandardMaterial color="#FF4444" emissive="#FF4444" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-0.1, 2.6, 0.3]}>
        <sphereGeometry args={[0.03]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0.1, 2.6, 0.3]}>
        <sphereGeometry args={[0.03]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Tropical flowers around the island */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh 
          key={`flower-${i}`}
          position={[
            Math.cos(i * Math.PI / 4) * 2.8,
            0.1,
            Math.sin(i * Math.PI / 4) * 2.8
          ]}
        >
          <sphereGeometry args={[0.1]} />
          <meshStandardMaterial 
            color={i % 2 === 0 ? "#FF69B4" : "#FFD700"}
            emissive={i % 2 === 0 ? "#FF69B4" : "#FFD700"}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}

      {/* Victory beacon - glowing golden tiki mask */}
      <mesh position={[0, 4.2, 0]}>
        <sphereGeometry args={[0.3]} />
        <meshStandardMaterial 
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}
