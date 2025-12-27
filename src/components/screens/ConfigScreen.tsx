// ============================================================================
// PANTALLA 2: CONFIGURACIÓN - ACTUALIZADA
// ============================================================================

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { calculateSaboteurs } from '@/constants/gameConfig';

interface ConfigScreenProps {
  onStartGame: (playerCount: number) => void;
}

export const ConfigScreen: React.FC<ConfigScreenProps> = ({ onStartGame }) => {
  const [playerCount, setPlayerCount] = useState(3); // ✅ Default a 3

  const saboteurs = calculateSaboteurs(playerCount);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Efecto de luz de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8">
          {/* Título */}
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">
              Configuración
            </h2>
            <p className="text-slate-400 text-sm">
              Prepara tu partida
            </p>
          </div>

          {/* Selector de jugadores */}
          <div className="mb-8">
            <label className="text-white text-sm font-medium mb-4 block">
              Número de jugadores
            </label>

            {/* ✅ Grid adaptativo: 3 columnas para 3-5, luego 6 columnas */}
            <div className="grid grid-cols-3 gap-2 mb-2">
              {[3, 4, 5].map((num) => (
                <button
                  key={num}
                  onClick={() => setPlayerCount(num)}
                  className={`h-16 rounded-lg font-bold text-lg transition-all ${
                    playerCount === num
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/50 scale-105'
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              {[6, 7, 8].map((num) => (
                <button
                  key={num}
                  onClick={() => setPlayerCount(num)}
                  className={`h-16 rounded-lg font-bold text-lg transition-all ${
                    playerCount === num
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/50 scale-105'
                      : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Info de saboteadores */}
          <div className="bg-slate-800/50 rounded-lg p-5 mb-8 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-600/20 flex items-center justify-center">
                  <span className="text-2xl">🎭</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-lg">
                    {saboteurs} {saboteurs === 1 ? 'Saboteador' : 'Saboteadores'}
                  </p>
                  <p className="text-slate-500 text-xs">
                    1 por cada 4 jugadores
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="border-red-600/50 text-red-400">
                {saboteurs}/{playerCount}
              </Badge>
            </div>
          </div>

          {/* Botón comenzar */}
          <Button
            onClick={() => onStartGame(playerCount)}
            className="w-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-red-600/50"
          >
            COMENZAR PARTIDA
          </Button>
        </Card>
      </div>
    </div>
  );
};