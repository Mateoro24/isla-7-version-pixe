import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture, Text } from "@react-three/drei";
import { Mesh } from "three";
import * as THREE from "three";

interface PlayerProps {
  position: [number, number, number];
  playerId: string;
  playerName: string;
  teamColor: string;
  spriteIndex: number;
}

export default function Player({ position, playerId, playerName, teamColor, spriteIndex }: PlayerProps) {
  const meshRef = useRef<Mesh>(null);
  const textRef = useRef<Mesh>(null);

  // Gentle bobbing animation
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.1;
    }
  });

  // Create player code (first letter of name + team color initial)
  const playerCode = useMemo(() => {
    const nameInitial = playerName.charAt(0).toUpperCase();
    const colorInitial = teamColor.charAt(0).toUpperCase();
    return `${nameInitial}${colorInitial}`;
  }, [playerName, teamColor]);

  const getTeamColor = () => {
    // Habbo summer collection colors
    switch (teamColor.toLowerCase()) {
      case 'azul': return '#3B82F6';
      case 'verde': return '#10B981';
      case 'rojo': return '#EF4444';
      case 'amarillo': return '#F59E0B';
      case 'púrpura': return '#A855F7';
      case 'naranja': return '#F97316';
      default: return '#6B7280';
    }
  };

  return (
    <group position={position}>
      {/* Habbo-style character body */}
      <mesh ref={meshRef} position={[0, 0.8, 0]} castShadow>
        <boxGeometry args={[0.4, 0.8, 0.4]} />
        <meshStandardMaterial 
          color="#FBBF24"
          roughness={1}
          metalness={0}
          flatShading={true}
        />
      </mesh>

      {/* Habbo character head */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial 
          color="#FBBF24"
          roughness={1}
          metalness={0}
          flatShading={true}
        />
      </mesh>

      {/* Habbo beach hat */}
      <mesh position={[0, 1.7, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 8]} />
        <meshStandardMaterial 
          color={getTeamColor()}
          roughness={1}
          metalness={0}
          flatShading={true}
        />
      </mesh>

      {/* Tropical flower lei around neck */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh 
          key={`lei-${i}`}
          position={[
            Math.cos(i * Math.PI / 3) * 0.35,
            1.15,
            Math.sin(i * Math.PI / 3) * 0.35
          ]}
        >
          <sphereGeometry args={[0.05]} />
          <meshStandardMaterial 
            color={i % 2 === 0 ? "#FF69B4" : "#FFD700"}
            emissive={i % 2 === 0 ? "#FF69B4" : "#FFD700"}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}

      {/* Grass skirt */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.4, 0.45, 0.6]} />
        <meshStandardMaterial 
          color="#228B22"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Team color surfboard base */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1]} />
        <meshStandardMaterial 
          color={getTeamColor()}
          emissive={getTeamColor()}
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Tiki mask on surfboard */}
      <mesh position={[0, 0.15, 0.4]}>
        <boxGeometry args={[0.3, 0.4, 0.05]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[-0.08, 0.25, 0.42]}>
        <sphereGeometry args={[0.03]} />
        <meshStandardMaterial color="#FF0000" />
      </mesh>
      <mesh position={[0.08, 0.25, 0.42]}>
        <sphereGeometry args={[0.03]} />
        <meshStandardMaterial color="#FF0000" />
      </mesh>

      {/* Coconut drink in hand */}
      <mesh position={[0.4, 1.0, 0]}>
        <sphereGeometry args={[0.08]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      <mesh position={[0.4, 1.15, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.2]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>

      {/* Player name text with tropical style */}
      <Text
        position={[0, 2.0, 0]}
        fontSize={0.25}
        color="#FFD700"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.03}
        outlineColor="#8B4513"
        font="/fonts/monospace"
      >
        {playerName}
      </Text>

      {/* Team indicator */}
      <Text
        position={[0, 1.7, 0]}
        fontSize={0.2}
        color={getTeamColor()}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="black"
      >
        {teamColor.toUpperCase()}
      </Text>
    </group>
  );
}
