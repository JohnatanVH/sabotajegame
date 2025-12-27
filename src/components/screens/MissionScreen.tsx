// ============================================================================
// PANTALLA 5: MISIÓN (PANTALLA PRINCIPAL)
// ============================================================================

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { DecisionOption } from '@/types/game.types';

interface MissionScreenProps {
  timeLeft: number;
  totalTime: number;
  stability: number;
  currentRound: number;
  totalRounds: number;
  options: DecisionOption[];
  onStartVoting: () => void;
}

/**
 * Pantalla principal de misión
 * Muestra el estado del juego y las opciones disponibles
 */
export const MissionScreen: React.FC<MissionScreenProps> = ({
  timeLeft,
  totalTime,
  stability,
  currentRound,
  totalRounds,
  options,
  onStartVoting,
}) => {
  // Formatear tiempo (mm:ss)
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  // Porcentaje de tiempo restante
  const timePercentage = (timeLeft / totalTime) * 100;

  // Color del timer según tiempo restante
  const getTimerColor = () => {
    if (timePercentage > 50) return 'text-green-400';
    if (timePercentage > 25) return 'text-amber-400';
    return 'text-red-400';
  };

  // Corazones de estabilidad
  const hearts = Array.from({ length: 3 }, (_, i) => i < stability);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4">
      {/* Efecto de luz de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-2xl mx-auto">
        {/* Header: Timer y Estabilidad */}
        <div className="flex items-center justify-between mb-6">
          {/* Timer */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 px-6 py-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⏱️</span>
              <div>
                <p className="text-slate-400 text-xs">Tiempo restante</p>
                <p className={`text-2xl font-bold ${getTimerColor()}`}>
                  {timeDisplay}
                </p>
              </div>
            </div>
          </Card>

          {/* Estabilidad */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 px-6 py-3">
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {hearts.map((filled, index) => (
                  <span key={index} className="text-2xl">
                    {filled ? '❤️' : '🖤'}
                  </span>
                ))}
              </div>
              <div>
                <p className="text-slate-400 text-xs">Estabilidad</p>
                <p className="text-white text-lg font-bold">
                  {stability}/3
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Barra de progreso de ronda */}
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-sm">Ronda actual</p>
            <Badge variant="outline" className="border-red-600/50 text-red-400">
              {currentRound} / {totalRounds}
            </Badge>
          </div>
          <Progress value={(currentRound / totalRounds) * 100} className="h-2" />
        </Card>

        {/* Escenario - Bomba */}
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-8 mb-6">
          <div className="text-center mb-6">
            <div className="text-8xl mb-4 animate-pulse-slow">💣</div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Desactivación de Bomba
            </h2>
            <p className="text-slate-400">
              Decidid qué cable cortar
            </p>
          </div>

          {/* Opciones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((option) => {
              const colorMap: Record<string, string> = {
                red: 'from-red-600 to-red-700 hover:from-red-700 hover:to-red-800',
                blue: 'from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800',
                green: 'from-green-600 to-green-700 hover:from-green-700 hover:to-green-800',
                yellow: 'from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800',
              };

              const gradient = colorMap[option.id] || 'from-gray-600 to-gray-700';

              return (
                <div
                  key={option.id}
                  className={`bg-gradient-to-br ${gradient} rounded-lg p-4 border-2 border-transparent hover:border-white/20 transition-all`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold text-lg">
                      {option.label}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-white text-sm">?</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Instrucciones y botón */}
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
          <div className="text-center mb-4">
            <p className="text-slate-300 mb-4">
              Discutid entre todos y decidid qué cable cortar.
              <br />
              <span className="text-red-400 font-semibold">
                Una decisión incorrecta reducirá la estabilidad.
              </span>
            </p>
          </div>

          <Button
            onClick={onStartVoting}
            className="w-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          >
            INICIAR VOTACIÓN
          </Button>
        </Card>
      </div>
    </div>
  );
};