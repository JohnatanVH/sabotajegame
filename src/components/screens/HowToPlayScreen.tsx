// ============================================================================
// PANTALLA: CÓMO JUGAR
// ============================================================================

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface HowToPlayScreenProps {
  onBack: () => void;
  onStartGame: () => void;
}

export const HowToPlayScreen: React.FC<HowToPlayScreenProps> = ({
  onBack,
  onStartGame,
}) => {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-950 via-slate-900 to-slate-950 p-4 py-8">
      {/* Efecto de luz */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-800/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-3 tracking-tight">
            CÓMO JUGAR
          </h1>
          <p className="text-slate-400 text-lg">
            Guía rápida para empezar
          </p>
        </div>

        {/* Secciones de reglas */}
        <div className="space-y-4 mb-8">
          {/* Objetivo */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🎯</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">
                  OBJETIVO
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  <span className="text-blue-400 font-semibold">Inocentes:</span> Desactivad la bomba antes de que explote.
                  <br />
                  <span className="text-red-400 font-semibold">Saboteador:</span> Haced que la misión falle sin ser descubiertos.
                </p>
              </div>
            </div>
          </Card>

          {/* Configuración */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl">⚙️</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">
                  CONFIGURACIÓN
                </h3>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    3-8 jugadores (1-2 saboteadores)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    2 minutos de tiempo total
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    2 rondas de decisión
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-400">✓</span>
                    3 puntos de estabilidad
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Cómo jugar */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl">🎮</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-3">
                  MECÁNICA DE JUEGO
                </h3>
                
                <div className="space-y-4">
                  {/* Paso 1 */}
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <Badge className="bg-red-600 mb-2">PASO 1</Badge>
                    <h4 className="text-white font-semibold mb-1">Recibir rol y pista</h4>
                    <p className="text-slate-400 text-sm">
                      Cada jugador ve su rol en privado y recibe una pista sobre qué cable es el correcto.
                      <span className="text-red-400 font-semibold"> El saboteador NO conoce la respuesta.</span>
                    </p>
                  </div>

                  {/* Paso 2 */}
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <Badge className="bg-red-600 mb-2">PASO 2</Badge>
                    <h4 className="text-white font-semibold mb-1">Discutir y deducir</h4>
                    <p className="text-slate-400 text-sm">
                      Compartid vuestras pistas (sin revelar el texto exacto). 
                      <span className="text-amber-400"> Cruzad información para encontrar el cable correcto.</span>
                    </p>
                  </div>

                  {/* Paso 3 */}
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <Badge className="bg-red-600 mb-2">PASO 3</Badge>
                    <h4 className="text-white font-semibold mb-1">Votar juntos</h4>
                    <p className="text-slate-400 text-sm">
                      Cuando estéis de acuerdo, iniciad la votación grupal y seleccionad el cable.
                      <span className="text-red-400"> ¡Una decisión incorrecta resta 1 estabilidad!</span>
                    </p>
                  </div>

                  {/* Paso 4 */}
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <Badge className="bg-red-600 mb-2">PASO 4</Badge>
                    <h4 className="text-white font-semibold mb-1">Identificar al saboteador</h4>
                    <p className="text-slate-400 text-sm">
                      Al final del juego, discutid quién creéis que fue el saboteador y votad.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Reglas importantes */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl">⚠️</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-3">
                  REGLAS IMPORTANTES
                </h3>
                
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">⚡</span>
                    <div>
                      <span className="font-semibold">Presión de tiempo:</span> Cada 40 segundos sin decidir, perdéis 1 estabilidad automáticamente.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">🤐</span>
                    <div>
                      <span className="font-semibold">No compartir texto exacto:</span> Podéis parafrasear vuestras pistas, pero no mostrar el móvil.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">🎭</span>
                    <div>
                      <span className="font-semibold">El saboteador miente:</span> Su pista es falsa, pero debe sonar creíble.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-1">💔</span>
                    <div>
                      <span className="font-semibold">Fin del juego:</span> Cuando se acabe el tiempo, la estabilidad llegue a 0, o completéis las 2 rondas.
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Estrategia */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-800 p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl">💡</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-3">
                  CONSEJOS ESTRATÉGICOS
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-3">
                    <p className="text-blue-400 font-semibold mb-1">Para Inocentes</p>
                    <p className="text-slate-400 text-sm">
                      Cruzad pistas complementarias. Una pista sola no revela la respuesta.
                    </p>
                  </div>
                  
                  <div className="bg-red-900/20 border border-red-600/30 rounded-lg p-3">
                    <p className="text-red-400 font-semibold mb-1">Para Saboteadores</p>
                    <p className="text-slate-400 text-sm">
                      No seáis demasiado obvios. Sembrad dudas en el momento justo.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Botones de acción */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            onClick={onBack}
            variant="outline"
            className="h-14 text-lg font-semibold border-slate-700 text-slate-300 hover:bg-slate-800"
          >
            VOLVER
          </Button>
          <Button
            onClick={onStartGame}
            className="h-14 text-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-red-600/50"
          >
            ¡EMPEZAR A JUGAR!
          </Button>
        </div>
      </div>
    </div>
  );
};