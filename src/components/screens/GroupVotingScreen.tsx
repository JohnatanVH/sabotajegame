// ============================================================================
// PANTALLA: VOTACIÓN GRUPAL (UNA SOLA VOTACIÓN)
// ============================================================================

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DecisionOption } from '@/types/game.types';

interface GroupVotingScreenProps {
  options: DecisionOption[];
  timeLeft: number;
  onVoteComplete: (selectedOptionId: string) => void;
}

/**
 * Votación grupal - Una sola decisión después de discutir
 */
export const GroupVotingScreen: React.FC<GroupVotingScreenProps> = ({
  options,
  timeLeft,
  onVoteComplete,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Formatear tiempo
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  // Mapeo de colores
  const colorMap: Record<string, { bg: string; border: string; text: string; gradient: string }> = {
    red: { 
      bg: 'bg-red-600/20', 
      border: 'border-red-600', 
      text: 'text-red-400',
      gradient: 'from-red-600 to-red-700'
    },
    blue: { 
      bg: 'bg-blue-600/20', 
      border: 'border-blue-600', 
      text: 'text-blue-400',
      gradient: 'from-blue-600 to-blue-700'
    },
    green: { 
      bg: 'bg-green-600/20', 
      border: 'border-green-600', 
      text: 'text-green-400',
      gradient: 'from-green-600 to-green-700'
    },
    yellow: { 
      bg: 'bg-yellow-600/20', 
      border: 'border-yellow-600', 
      text: 'text-yellow-400',
      gradient: 'from-yellow-600 to-yellow-700'
    },
  };

  const handleConfirm = () => {
    if (!selectedOption) return;
    onVoteComplete(selectedOption);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4">
      {/* Efecto de luz */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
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

      <div className="relative max-w-2xl mx-auto pt-20">
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">🗳️</div>
            <h2 className="text-3xl font-bold text-white mb-2">
              VOTACIÓN GRUPAL
            </h2>
            <p className="text-slate-400">
              Discutid y llegad a un acuerdo
            </p>
          </div>

          {/* Instrucciones */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-8">
            <p className="text-amber-400 text-sm text-center">
              💬 Compartid vuestras pistas y decidid juntos qué cable cortar
            </p>
          </div>

          {/* Opciones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {options.map((option) => {
              const colors = colorMap[option.id] || colorMap.red;
              const isSelected = selectedOption === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`p-6 rounded-lg border-2 transition-all ${
                    isSelected
                      ? `${colors.bg} ${colors.border} scale-105 shadow-lg`
                      : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex flex-col items-center gap-3">
                    {/* Cable visual */}
                    <div className={`w-full h-12 rounded-lg bg-gradient-to-r ${colors.gradient} ${
                      !isSelected && 'opacity-50'
                    }`}></div>
                    
                    {/* Label */}
                    <span className={`font-bold text-lg ${
                      isSelected ? colors.text : 'text-slate-400'
                    }`}>
                      {option.label}
                    </span>

                    {/* Radio button */}
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      isSelected 
                        ? `${colors.border} ${colors.bg}` 
                        : 'border-slate-600'
                    }`}>
                      {isSelected && (
                        <div className={`w-4 h-4 rounded-full ${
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

          {/* Botón confirmar */}
          <Button
            onClick={handleConfirm}
            disabled={!selectedOption}
            className="w-full h-16 text-xl font-semibold bg-red-600 hover:bg-red-700 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
          >
            CORTAR CABLE
          </Button>

          <p className="text-slate-500 text-sm text-center mt-4">
            Una vez cortado el cable, no hay vuelta atrás
          </p>
        </Card>
      </div>
    </div>
  );
};