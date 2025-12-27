// ============================================================================
// PANTALLA 6: VOTACIÓN (PASS & PLAY)
// ============================================================================

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Player, DecisionOption, PingType } from '@/types/game.types';

interface VotingScreenProps {
  currentPlayer: Player;
  options: DecisionOption[];
  timeLeft: number;
  onVote: (playerId: string, optionId: string) => void;
  onPing: (playerId: string, pingType: 'SAFE' | 'SUSPICIOUS') => void;
  onNext: () => void;
}

/**
 * Pantalla de votación individual
 * Cada jugador vota en privado (pass & play)
 */
export const VotingScreen: React.FC<VotingScreenProps> = ({
  currentPlayer,
  options,
  timeLeft,
  onVote,
  onPing,
  onNext,
}) => {
  const [showVoting, setShowVoting] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedPing, setSelectedPing] = useState<PingType>(null);

  // Resetear cuando cambia el jugador
  useEffect(() => {
    setShowVoting(false);
    setSelectedOption(null);
    setSelectedPing(null);
  }, [currentPlayer.id]);

  // Formatear tiempo
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  const handleConfirm = () => {
    if (!selectedOption) return;

    // Registrar voto
    onVote(currentPlayer.id, selectedOption);

    // Registrar ping si lo colocó
    if (selectedPing) {
      onPing(currentPlayer.id, selectedPing);
    }

    // Resetear y pasar al siguiente
    setShowVoting(false);
    setSelectedOption(null);
    setSelectedPing(null);
    onNext();
  };

  // Mapeo de colores
  const colorMap: Record<string, { bg: string; border: string; text: string }> = {
    red: { 
      bg: 'bg-red-600/20', 
      border: 'border-red-600', 
      text: 'text-red-400' 
    },
    blue: { 
      bg: 'bg-blue-600/20', 
      border: 'border-blue-600', 
      text: 'text-blue-400' 
    },
    green: { 
      bg: 'bg-green-600/20', 
      border: 'border-green-600', 
      text: 'text-green-400' 
    },
    yellow: { 
      bg: 'bg-yellow-600/20', 
      border: 'border-yellow-600', 
      text: 'text-yellow-400' 
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Efecto de luz de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      {/* Timer flotante */}
      <div className="absolute top-6 right-6">
        <Badge 
          variant="outline" 
          className="border-red-600/50 text-red-400 text-lg px-4 py-2 bg-slate-900/80 backdrop-blur"
        >
          ⏱️ {timeDisplay}
        </Badge>
      </div>

      <div className="relative w-full max-w-md">
        {!showVoting ? (
          // Pantalla de bloqueo
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🗳️</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {currentPlayer.name}
              </h2>
              <p className="text-slate-400">
                Es tu turno de votar
              </p>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-8">
              <p className="text-amber-400 text-sm">
                ⚠️ Vota en privado. Los demás no deben ver tu decisión.
              </p>
            </div>

            <Button
              onClick={() => setShowVoting(true)}
              className="w-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all"
            >
              VOTAR AHORA
            </Button>
          </Card>
        ) : (
          // Pantalla de votación
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8">
            {/* Header */}
            <div className="mb-6 text-center">
              <h3 className="text-xl font-bold text-white mb-2">
                {currentPlayer.name}
              </h3>
              <p className="text-slate-400 text-sm">
                Selecciona tu voto
              </p>
            </div>

            {/* Opciones de voto */}
            <div className="space-y-3 mb-6">
              {options.map((option) => {
                const colors = colorMap[option.id] || colorMap.red;
                const isSelected = selectedOption === option.id;

                return (
                  <button
                    key={option.id}
                    onClick={() => setSelectedOption(option.id)}
                    className={`w-full p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? `${colors.bg} ${colors.border} scale-[1.02]`
                        : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-semibold ${
                        isSelected ? colors.text : 'text-slate-300'
                      }`}>
                        {option.label}
                      </span>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        isSelected 
                          ? `${colors.border} ${colors.bg}` 
                          : 'border-slate-600'
                      }`}>
                        {isSelected && (
                          <div className={`w-3 h-3 rounded-full ${
                            option.id === 'red' ? 'bg-red-600' :
                            option.id === 'blue' ? 'bg-blue-600' :
                            option.id === 'green' ? 'bg-green-600' :
                            'bg-yellow-600'
                          }`}></div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Sistema de Ping (opcional) */}
            <div className="mb-6">
              <p className="text-slate-400 text-sm mb-3">
                Ping opcional (1 por ronda)
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSelectedPing(selectedPing === 'SAFE' ? null : 'SAFE')}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedPing === 'SAFE'
                      ? 'bg-green-600/20 border-green-600'
                      : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <span className="text-2xl mb-1 block">✅</span>
                  <span className={`text-sm font-medium ${
                    selectedPing === 'SAFE' ? 'text-green-400' : 'text-slate-400'
                  }`}>
                    Seguro
                  </span>
                </button>

                <button
                  onClick={() => setSelectedPing(selectedPing === 'SUSPICIOUS' ? null : 'SUSPICIOUS')}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedPing === 'SUSPICIOUS'
                      ? 'bg-red-600/20 border-red-600'
                      : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <span className="text-2xl mb-1 block">⚠️</span>
                  <span className={`text-sm font-medium ${
                    selectedPing === 'SUSPICIOUS' ? 'text-red-400' : 'text-slate-400'
                  }`}>
                    Sospechoso
                  </span>
                </button>
              </div>
            </div>

            {/* Botón confirmar */}
            <Button
              onClick={handleConfirm}
              disabled={!selectedOption}
              className="w-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              CONFIRMAR VOTO
            </Button>

            {/* Nota */}
            <p className="text-slate-500 text-xs text-center mt-4">
              No podrás cambiar tu decisión una vez confirmada
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};