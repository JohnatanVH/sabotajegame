// ============================================================================
// PANTALLA 7: RESOLUCIÓN DE DECISIÓN
// ============================================================================

import React, { useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DecisionOption } from '@/types/game.types';

interface ResolutionScreenProps {
  wasCorrect: boolean;
  selectedOption: DecisionOption;
  stability: number;
  onContinue: () => void;
}

/**
 * Pantalla que muestra el resultado de la decisión
 * Se muestra por 2-3 segundos y continúa automáticamente
 */
export const ResolutionScreen: React.FC<ResolutionScreenProps> = ({
  wasCorrect,
  selectedOption,
  stability,
  onContinue,
}) => {
  // Auto-continuar después de 2.5 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      onContinue();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onContinue]);

  // Corazones de estabilidad
  const hearts = Array.from({ length: 3 }, (_, i) => i < stability);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Efecto de luz según resultado */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ${
          wasCorrect ? 'bg-green-600/20' : 'bg-red-600/20'
        } rounded-full blur-3xl animate-pulse`}></div>
      </div>

      <div className="relative w-full max-w-lg">
        <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 shadow-2xl p-12 text-center">
          {/* Icono y resultado */}
          <div className="mb-8">
            {wasCorrect ? (
              <>
                <div className="text-8xl mb-4 animate-bounce">✅</div>
                <h2 className="text-3xl font-bold text-green-400 mb-2">
                  ¡DECISIÓN CORRECTA!
                </h2>
                <p className="text-slate-300">
                  Cortasteis el cable correcto
                </p>
              </>
            ) : (
              <>
                <div className="text-8xl mb-4 animate-bounce">❌</div>
                <h2 className="text-3xl font-bold text-red-400 mb-2">
                  DECISIÓN INCORRECTA
                </h2>
                <p className="text-slate-300">
                  Cortasteis el cable equivocado
                </p>
              </>
            )}
          </div>

          {/* Opción seleccionada */}
          <div className="mb-8">
            <Badge 
              variant="outline" 
              className={`text-lg px-6 py-2 ${
                wasCorrect 
                  ? 'border-green-600/50 text-green-400' 
                  : 'border-red-600/50 text-red-400'
              }`}
            >
              {selectedOption.label}
            </Badge>
          </div>

          {/* Estabilidad */}
          <div className="bg-slate-800/50 rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-center gap-4">
              <div>
                <p className="text-slate-400 text-sm mb-2">Estabilidad</p>
                <div className="flex gap-1 justify-center">
                  {hearts.map((filled, index) => (
                    <span key={index} className="text-3xl">
                      {filled ? '❤️' : '🖤'}
                    </span>
                  ))}
                </div>
              </div>
              <div className="h-12 w-px bg-slate-700"></div>
              <div>
                <p className="text-slate-400 text-sm mb-2">Cambio</p>
                <p className={`text-3xl font-bold ${
                  wasCorrect ? 'text-green-400' : 'text-red-400'
                }`}>
                  {wasCorrect ? '—' : '-1'}
                </p>
              </div>
            </div>
          </div>

          {/* Indicador de continuación */}
          <div className="mt-8">
            <p className="text-slate-500 text-sm animate-pulse">
              Continuando...
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};