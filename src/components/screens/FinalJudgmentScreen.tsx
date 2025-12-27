// ============================================================================
// PANTALLA 8: JUICIO FINAL
// ============================================================================

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Player } from '@/types/game.types';

interface FinalJudgmentScreenProps {
  players: Player[];
  missionSuccess: boolean;
  onVoteSaboteur: (suspectId: string) => void;
}

/**
 * Pantalla de juicio final
 * Los jugadores votan quién creen que es el saboteador
 */
export const FinalJudgmentScreen: React.FC<FinalJudgmentScreenProps> = ({
  players,
  missionSuccess,
  onVoteSaboteur,
}) => {
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [currentVoterIndex, setCurrentVoterIndex] = useState(0);
  const [votingComplete, setVotingComplete] = useState(false);

  const currentVoter = players[currentVoterIndex];

  const handleVote = (suspectId: string) => {
    // Registrar voto
    setVotes(prev => ({
      ...prev,
      [suspectId]: (prev[suspectId] || 0) + 1,
    }));

    // Siguiente votante
    if (currentVoterIndex < players.length - 1) {
      setCurrentVoterIndex(prev => prev + 1);
      setSelectedPlayer(null);
    } else {
      // Votación completa
      setVotingComplete(true);
      
      // Encontrar al más votado
      const sortedVotes = Object.entries(votes);
      sortedVotes.push([suspectId, (votes[suspectId] || 0) + 1]);
      sortedVotes.sort((a, b) => b[1] - a[1]);
      
      const mostVoted = sortedVotes[0][0];
      
      // Pequeño delay para mostrar resultado
      setTimeout(() => {
        onVoteSaboteur(mostVoted);
      }, 1500);
    }
  };

  if (votingComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-12 text-center">
          <div className="text-6xl mb-6 animate-pulse">⏳</div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Contando votos...
          </h2>
          <p className="text-slate-400">
            Preparando revelación
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Efecto de luz */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-2xl">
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
          <h1 className="text-4xl font-bold text-white mb-2">
            JUICIO FINAL
          </h1>
          <p className="text-slate-400">
            ¿Quién es el saboteador?
          </p>
        </div>

        {/* Card de votación */}
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8">
          {/* Votante actual */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">👤</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-1">
              {currentVoter.name}
            </h3>
            <p className="text-slate-400 text-sm">
              Vota por el sospechoso ({currentVoterIndex + 1}/{players.length})
            </p>
          </div>

          {/* Lista de jugadores */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {players
              .filter(p => p.id !== currentVoter.id) // No puede votarse a sí mismo
              .map((player) => {
                const isSelected = selectedPlayer === player.id;
                
                return (
                  <button
                    key={player.id}
                    onClick={() => setSelectedPlayer(player.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'bg-red-600/20 border-red-600 scale-[1.02]'
                        : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                          <span className="text-xl">👤</span>
                        </div>
                        <span className={`font-semibold ${
                          isSelected ? 'text-red-400' : 'text-slate-300'
                        }`}>
                          {player.name}
                        </span>
                      </div>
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

          {/* Botón confirmar */}
          <Button
            onClick={() => selectedPlayer && handleVote(selectedPlayer)}
            disabled={!selectedPlayer}
            className="w-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ACUSAR
          </Button>

          {/* Progreso */}
          <div className="mt-6">
            <div className="flex gap-2 justify-center">
              {players.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full ${
                    index < currentVoterIndex
                      ? 'bg-red-600'
                      : index === currentVoterIndex
                      ? 'bg-red-400 animate-pulse'
                      : 'bg-slate-700'
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};