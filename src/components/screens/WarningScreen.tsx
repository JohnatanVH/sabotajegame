// ============================================================================
// PANTALLA 3: ADVERTENCIA - DISEÑO LIMPIO Y MODERNO
// ============================================================================

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

interface WarningScreenProps {
  onCountdownComplete: () => void;
}

export const WarningScreen: React.FC<WarningScreenProps> = ({ 
  onCountdownComplete 
}) => {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (countdown === 0) {
      const timeout = setTimeout(() => {
        onCountdownComplete();
      }, 1000);
      return () => clearTimeout(timeout);
    }

    const timer = setInterval(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, onCountdownComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Efecto de luz pulsante */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-3xl animate-pulse"
        ></div>
      </div>

      <div className="relative w-full max-w-lg">
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-12">
          {/* Icono de advertencia */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-500/20 mb-6">
              <span className="text-5xl">⚠️</span>
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-4 leading-relaxed">
              El tiempo no se detiene
            </h2>
            <p className="text-slate-400">
              Mira tu información en privado
            </p>
          </div>

          {/* Cuenta regresiva */}
          <div className="flex items-center justify-center h-40">
            {countdown > 0 ? (
              <div 
                className="text-8xl font-bold text-white"
                key={countdown}
              >
                {countdown}
              </div>
            ) : (
              <div className="text-center space-y-3">
                <div className="text-4xl">⏱️</div>
                <div className="text-xl font-semibold text-red-400">
                  ¡Tiempo iniciado!
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};