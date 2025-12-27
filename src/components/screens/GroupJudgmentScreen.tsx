// ============================================================================
// PANTALLA: JUICIO FINAL GRUPAL (UNA SOLA ACUSACIÓN)
// ============================================================================

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Player } from '@/types/game.types';

interface GroupJudgmentScreenProps {
  players: Player[];
  missionSuccess: boolean;
  onAccuseSaboteur: (suspectId: string) => void;
}

/**
 * Juicio Final Grupal - Una sola acusación
 * Los jugadores discuten presencialmente y acusan juntos
 */
export const GroupJudgmentScreen: React.FC<GroupJudgmentScreenProps> = ({
  players,
  missionSuccess,
  onAccuseSaboteur,
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);

  const handleAccuse = () => {
    if (!selectedPlayer) return;
    onAccuseSaboteur(selectedPlayer);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4">
      {/* Efecto de luz */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-3xl mx-auto pt-12">
        {/* Header */}
        <div className="text-center mb-8">
          <Badge 
            variant="outline" 
            className={`text-lg px-6 py-2 mb-4 ${
              missionSuccess 
                ? 'border-green-600/50 text-green-400' 
                : 'border-red-600/50 text-red-400'
            }`}
          >
            {missionSuccess ? '✅ Misión Completada' : '❌ Misión Fallida'}
          </Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            JUICIO FINAL
          </h1>
          <p className="text-slate-400 text-lg">
            Discutid y decidid quién es el saboteador
          </p>
        </div>

        {/* Card principal */}
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-6 sm:p-8">
          {/* Instrucciones */}
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 mb-8">
            <p className="text-purple-400 text-sm text-center">
              💬 Compartid vuestras sospechas y llegad a un acuerdo sobre quién acusar
            </p>
          </div>

          {/* Lista de jugadores */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {players.map((player) => {
              const isSelected = selectedPlayer === player.id;
              
              return (
                <button
                  key={player.id}
                  onClick={() => setSelectedPlayer(player.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? 'bg-red-600/20 border-red-600 scale-[1.02] shadow-lg'
                      : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-red-600/30' : 'bg-slate-700'
                    }`}>
                      <span className="text-2xl">
                        {isSelected ? '🎯' : '👤'}
                      </span>
                    </div>

                    {/* Nombre */}
                    <div className="flex-1 text-left">
                      <span className={`font-semibold text-lg ${
                        isSelected ? 'text-red-400' : 'text-slate-300'
                      }`}>
                        {player.name}
                      </span>
                    </div>

                    {/* Radio button */}
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      isSelected 
                        ? 'border-red-600 bg-red-600/20' 
                        : 'border-slate-600'
                    }`}>
                      {isSelected && (
                        <div className="w-3 h-3 rounded-full bg-red-600"></div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Botón acusar */}
          <Button
            onClick={handleAccuse}
            disabled={!selectedPlayer}
            className="w-full h-16 text-xl font-semibold bg-red-600 hover:bg-red-700 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
          >
            ACUSAR AL SABOTEADOR
          </Button>

          <p className="text-slate-500 text-sm text-center mt-4">
            Una decisión grupal. No hay vuelta atrás.
          </p>
        </Card>
      </div>
    </div>
  );
};