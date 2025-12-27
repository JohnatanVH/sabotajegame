// ============================================================================
// PANTALLA 4: ASIGNACIÓN DE ROLES (PASS & PLAY) - CORREGIDA
// ============================================================================

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Player } from '@/types/game.types';

interface RoleAssignmentScreenProps {
  currentPlayer: Player;
  timeLeft: number;
  onNext: () => void;
}

/**
 * Pantalla para mostrar rol y pista de cada jugador
 * Pass & Play: cada jugador ve su info en privado
 */
export const RoleAssignmentScreen: React.FC<RoleAssignmentScreenProps> = ({
  currentPlayer,
  timeLeft,
  onNext,
}) => {
  const [showInfo, setShowInfo] = useState(false);

  // ✅ Resetear showInfo cuando cambia el jugador
  useEffect(() => {
    setShowInfo(false);
  }, [currentPlayer.id]);

  const isSaboteur = currentPlayer.role === 'SABOTEUR';

  // Formatear tiempo (mm:ss)
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const timeDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  const handleNext = () => {
    setShowInfo(false); // ✅ Resetear antes de pasar al siguiente
    onNext();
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
        {!showInfo ? (
          // Pantalla de bloqueo
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8 text-center">
            <div className="mb-8">
              <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">👤</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {currentPlayer.name}
              </h2>
              <p className="text-slate-400">
                Toma el dispositivo
              </p>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-8">
              <p className="text-amber-400 text-sm">
                ⚠️ Asegúrate de estar solo antes de continuar
              </p>
            </div>

            <Button
              onClick={() => setShowInfo(true)}
              className="w-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all"
            >
              VER MI INFORMACIÓN
            </Button>
          </Card>
        ) : (
          // Pantalla de información privada
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8">
            {/* Rol */}
            <div className="mb-8 text-center">
              <Badge 
                className={`text-lg px-4 py-2 mb-4 ${
                  isSaboteur 
                    ? 'bg-red-600 text-white' 
                    : 'bg-blue-600 text-white'
                }`}
              >
                {isSaboteur ? '🎭 SABOTEADOR' : '✓ INOCENTE'}
              </Badge>
              
              <h3 className="text-xl font-bold text-white">
                {currentPlayer.name}
              </h3>
            </div>

            {/* Pista */}
            <div className="bg-slate-800/50 rounded-lg p-6 mb-8 border border-slate-700/50">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">💡</span>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Tu información
                  </h4>
                </div>
              </div>
              <p className={`text-sm leading-relaxed ${
                isSaboteur ? 'text-red-300' : 'text-slate-300'
              }`}>
                {currentPlayer.clue}
              </p>
            </div>

            {/* Advertencia */}
            {isSaboteur && (
              <div className="bg-red-950/30 border border-red-600/30 rounded-lg p-4 mb-6">
                <p className="text-red-400 text-sm text-center">
                  No conoces la respuesta. Observa y manipula.
                </p>
              </div>
            )}

            {/* Botón continuar */}
            <Button
              onClick={handleNext}
              className="w-full h-14 text-lg font-semibold bg-slate-700 hover:bg-slate-600 text-white transition-all"
            >
              LISTO
            </Button>

            {/* Recordatorio */}
            <p className="text-slate-500 text-xs text-center mt-4">
              Memoriza tu información. No podrás verla de nuevo.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};