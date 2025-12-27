// ============================================================================
// PANTALLA 9: REVELACIÓN Y RESULTADO FINAL
// ============================================================================

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Player, TimelineEvent } from '@/types/game.types';
import { calculateFinalResult } from '@/lib/game/gameLogic';

interface RevelationScreenProps {
  players: Player[];
  missionSuccess: boolean;
  identifiedSaboteur: string | null;
  timeline: TimelineEvent[];
  onPlayAgain: () => void;
}

/**
 * Pantalla de revelación final
 * Muestra roles, resultado y línea de tiempo
 */
export const RevelationScreen: React.FC<RevelationScreenProps> = ({
  players,
  missionSuccess,
  identifiedSaboteur,
  timeline,
  onPlayAgain,
}) => {
  // Obtener saboteadores reales
  const realSaboteurs = players.filter(p => p.role === 'SABOTEUR');
  const saboteurIdentified = identifiedSaboteur !== null && 
    realSaboteurs.some(s => s.id === identifiedSaboteur);

  // Calcular resultado final
  const result = calculateFinalResult(missionSuccess, saboteurIdentified);

  // Colores según tipo de resultado
  const resultColors = {
    TOTAL_VICTORY: 'from-green-600 to-green-800',
    BITTER_VICTORY: 'from-amber-600 to-amber-800',
    TECHNICAL_TIE: 'from-blue-600 to-blue-800',
    SABOTEUR_VICTORY: 'from-red-600 to-red-800',
  };

  const gradient = resultColors[result.type];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Resultado principal */}
        <Card className={`bg-gradient-to-br ${gradient} border-none shadow-2xl p-8 sm:p-12 text-center mb-8`}>
          <div className="text-6xl sm:text-8xl mb-6">
            {result.type === 'TOTAL_VICTORY' && '🎉'}
            {result.type === 'BITTER_VICTORY' && '😤'}
            {result.type === 'TECHNICAL_TIE' && '⚖️'}
            {result.type === 'SABOTEUR_VICTORY' && '💀'}
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            {result.title}
          </h1>
          <p className="text-white/90 text-lg sm:text-xl">
            {result.description}
          </p>
        </Card>

        {/* Revelación de roles */}
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-6 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            REVELACIÓN DE ROLES
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {players.map((player) => {
              const isSaboteur = player.role === 'SABOTEUR';
              const wasIdentified = identifiedSaboteur === player.id;

              return (
                <div
                  key={player.id}
                  className={`p-4 rounded-lg border-2 ${
                    isSaboteur
                      ? 'bg-red-600/10 border-red-600/50'
                      : 'bg-blue-600/10 border-blue-600/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                        <span className="text-xl">
                          {isSaboteur ? '🎭' : '👤'}
                        </span>
                      </div>
                      <span className="text-white font-semibold">
                        {player.name}
                      </span>
                    </div>
                    <Badge className={isSaboteur ? 'bg-red-600' : 'bg-blue-600'}>
                      {isSaboteur ? 'SABOTEADOR' : 'INOCENTE'}
                    </Badge>
                  </div>
                  {wasIdentified && (
                    <p className="text-amber-400 text-sm mt-2">
                      👉 Acusado por el grupo
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Línea de tiempo */}
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-6 sm:p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            LÍNEA DE TIEMPO
          </h2>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {timeline.length > 0 ? (
              timeline.map((event, index) => {
                const minutes = Math.floor(event.timestamp / 60);
                const seconds = event.timestamp % 60;
                const timeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;

                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50"
                  >
                    <Badge variant="outline" className="border-slate-600 text-slate-400 shrink-0">
                      {timeDisplay}
                    </Badge>
                    <div className="flex-1">
                      <p className="text-slate-300 text-sm">
                        {event.description}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-slate-500 text-center">
                No hay eventos registrados
              </p>
            )}
          </div>
        </Card>

        {/* Botones de acción */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            onClick={onPlayAgain}
            className="h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white"
          >
            JUGAR OTRA VEZ
          </Button>
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
            className="h-14 text-lg font-semibold border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            CAMBIAR JUGADORES
          </Button>
        </div>
      </div>
    </div>
  );
};