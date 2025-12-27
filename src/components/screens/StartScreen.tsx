// ============================================================================
// PANTALLA 1: INICIO - DISEÑO LIMPIO Y MODERNO
// ============================================================================

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Efecto de luz de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-8 sm:p-12">
          {/* Logo */}
          <div className="mb-12 text-center">
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-3 tracking-tight">
              SABOTAJE
            </h1>
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-red-600"></div>
              <div className="h-1 w-1 rounded-full bg-red-600"></div>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-red-600"></div>
            </div>
          </div>

          {/* Tagline */}
          <div className="mb-10 text-center">
            <p className="text-slate-400 text-lg">
              Confía poco. Decide rápido.
            </p>
          </div>

          {/* Botón principal */}
          <Button
            onClick={onStart}
            className="w-full h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-red-600/50"
          >
            JUGAR
          </Button>

{/* Footer */}
<div className="mt-8 text-center">
  <p className="text-slate-600 text-sm">
    Juego de deducción social · 3-8 jugadores
  </p>
</div>
        </Card>
      </div>
    </div>
  );
};