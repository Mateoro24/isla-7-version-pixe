import React, { useEffect, useRef } from "react";
import GameUI from "./UI/GameUI";
import { useBridgeGame } from "../lib/stores/useBridgeGame";

interface GameSceneProps {
  onBackToMenu?: () => void;
}

export default function GameScene({ onBackToMenu }: GameSceneProps) {
  const { 
    teams, 
    players, 
    planks, 
    island, 
    currentPlayer, 
    currentRound, 
    winningTeam, 
    gamePhase,
    isOnlineGame,
    pollGameState
  } = useBridgeGame();

  const pollingInterval = useRef<NodeJS.Timeout | null>(null);

  // Set up polling for online games
  useEffect(() => {
    if (isOnlineGame && gamePhase === 'playing') {
      // Start polling every 2 seconds
      pollingInterval.current = setInterval(() => {
        pollGameState();
      }, 2000);

      // Cleanup on unmount or when game ends
      return () => {
        if (pollingInterval.current) {
          clearInterval(pollingInterval.current);
        }
      };
    }
  }, [isOnlineGame, gamePhase, pollGameState]);

  const handleBackToMenu = () => {
    if (onBackToMenu) {
      onBackToMenu();
    }
  };

  // Calculate positions for rafts around the island (2D top-down view)
  const getTeamColor = (color: string) => {
    switch (color.toLowerCase()) {
      case 'azul': return '#3B82F6';
      case 'verde': return '#10B981';
      case 'rojo': return '#EF4444';
      case 'amarillo': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  return (
    <div className="w-full h-full relative sea-mosaic-bg overflow-hidden">
      {/* Tropical Ocean Background with Mosaic Pattern */}
      <div className="absolute inset-0">
        <div className="w-full h-full relative">
          {/* Floating tropical elements */}
          <div className="absolute inset-0 opacity-40">
            {[...Array(12)].map((_, i) => (
              <div
                key={`hibiscus-${i}`}
                className="absolute text-2xl animate-bounce"
                style={{
                  left: `${Math.random() * 90 + 5}%`,
                  top: `${Math.random() * 90 + 5}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${Math.random() * 3 + 2}s`
                }}
              >
                🌺
              </div>
            ))}
          </div>

          {/* Floating coconuts */}
          <div className="absolute inset-0 opacity-50">
            {[...Array(8)].map((_, i) => (
              <div
                key={`coconut-${i}`}
                className="absolute text-xl animate-pulse"
                style={{
                  left: `${Math.random() * 85 + 7.5}%`,
                  top: `${Math.random() * 85 + 7.5}%`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${Math.random() * 2 + 2}s`
                }}
              >
                🥥
              </div>
            ))}
          </div>

          {/* Floating palm leaves */}
          <div className="absolute inset-0 opacity-30">
            {[...Array(10)].map((_, i) => (
              <div
                key={`leaf-${i}`}
                className="absolute text-lg animate-bounce"
                style={{
                  left: `${Math.random() * 80 + 10}%`,
                  top: `${Math.random() * 80 + 10}%`,
                  animationDelay: `${Math.random() * 6}s`,
                  animationDuration: `${Math.random() * 4 + 3}s`
                }}
              >
                🌿
              </div>
            ))}
          </div>

          {/* Tropical water bubbles */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <div
                key={`bubble-${i}`}
                className="absolute w-3 h-3 bg-white rounded-full opacity-60 animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${Math.random() * 2 + 1}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Game Board */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="relative w-full max-w-4xl h-full max-h-3xl">

          {/* Central Island */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full border-4 border-green-300 shadow-lg relative">
              <div className="absolute inset-2 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full"></div>
              <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-8 bg-amber-800"></div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-green-600 text-2xl">🌴</div>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-yellow-400 text-lg animate-pulse">⭐</div>
            </div>
          </div>

          {/* Teams and Rafts */}
          {teams.map((team, teamIndex) => {
            const angle = (teamIndex / teams.length) * Math.PI * 2;
            const distance = 300;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;

            return (
              <div key={team.id}>
                {/* Raft */}
                <div 
                  className="absolute z-10 transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${z}px)`
                  }}
                >
                  <div 
                    className="w-16 h-16 rounded-lg border-4 shadow-lg relative animate-pulse"
                    style={{ 
                      backgroundColor: getTeamColor(team.color),
                      borderColor: getTeamColor(team.color)
                    }}
                  >
                    <div className="absolute inset-1 bg-amber-800 rounded opacity-60"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-bold text-xs">
                      {team.color}
                    </div>

                    {/* Team flag */}
                    <div 
                      className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-1 h-6"
                      style={{ backgroundColor: getTeamColor(team.color) }}
                    ></div>
                    <div 
                      className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-4 h-3 rounded-sm"
                      style={{ backgroundColor: getTeamColor(team.color) }}
                    ></div>
                  </div>
                </div>

                {/* Players on Raft */}
                {players
                  .filter(player => team.players.includes(player.id))
                  .map((player, playerIndex) => (
                    <div 
                      key={player.id}
                      className="absolute z-15 transform -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `calc(50% + ${x + (playerIndex - 1) * 15}px)`,
                        top: `calc(50% + ${z - 25}px)`
                      }}
                    >
                      <div className="text-center">
                        <div className="w-8 h-8 rounded-full bg-amber-600 border-2 border-amber-400 mb-1 relative">
                          <div className="absolute inset-1 bg-amber-500 rounded-full"></div>
                          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-xs">🐵</div>
                        </div>
                        <div 
                          className="text-xs font-bold px-1 py-0.5 rounded text-white"
                          style={{ backgroundColor: getTeamColor(team.color) }}
                        >
                          {player.code}
                        </div>
                      </div>
                    </div>
                  ))}

                {/* Planks/Bridge */}
                {[...Array(team.planksToIsland)].map((_, plankIndex) => {
                  const progress = (plankIndex + 1) / team.distanceToIsland;
                  const plankX = x * (1 - progress);
                  const plankZ = z * (1 - progress);

                  return (
                    <div 
                      key={plankIndex}
                      className="absolute z-5 transform -translate-x-1/2 -translate-y-1/2"
                      style={{
                        left: `calc(50% + ${plankX}px)`,
                        top: `calc(50% + ${plankZ}px)`
                      }}
                    >
                      <div 
                        className="w-8 h-2 bg-amber-700 border border-amber-600 rounded-sm shadow-sm"
                        style={{
                          transform: `rotate(${Math.atan2(plankZ, plankX)}rad)`
                        }}
                      ></div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Game UI Overlay */}
      <GameUI onBackToMenu={onBackToMenu} />
    </div>
  );
}