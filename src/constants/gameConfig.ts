// ============================================================================
// CONFIGURACIÓN GLOBAL DEL JUEGO SABOTAJE
// ============================================================================

import { GameConfig } from '@/types/game.types';

/**
 * Configuración principal del juego
 * Estos valores definen las reglas base
 */
export const GAME_CONFIG: GameConfig = {
  minPlayers: 3,
  maxPlayers: 8,
  baseTimeSeconds: 240,        // 4 minutos (240 segundos)
  initialStability: 3,         // 3 puntos de estabilidad
  maxPingsPerPlayer: 1,        // 1 ping por jugador por ronda
  roundsPerGame: 4,            // 4 rondas de decisión
};

/**
 * Calcula el número de saboteadores según jugadores
 * Regla: 1 saboteador por cada 4 jugadores (mínimo 1), máximo 2
 */
export const calculateSaboteurs = (playerCount: number): number => {
  if (playerCount < 3 || playerCount > 8) {
    throw new Error('Número de jugadores inválido');
  }
  
  // 3-7 jugadores: 1 saboteador
  // 8 jugadores: 2 saboteadores
  return playerCount === 8 ? 2 : 1;
};

/**
 * Escenarios disponibles (skins narrativas)
 * Alls comparten la misma lógica, solo cambia la temática
 */
export const SCENARIOS = {
  BOMB: {
    id: 'bomb',
    name: 'Desactivación de Bomba',
    description: 'Cortad el cable correcto antes de que explote',
    icon: '💣',
  },
  HACK: {
    id: 'hack',
    name: 'Hackeo de Servidor',
    description: 'Acceded al servidor antes de que os bloqueen',
    icon: '💻',
  },
  SPACESHIP: {
    id: 'spaceship',
    name: 'Nave Espacial',
    description: 'Reparad el sistema antes de perder oxígeno',
    icon: '🚀',
  },
  LAB: {
    id: 'lab',
    name: 'Laboratorio Contaminado',
    description: 'Neutralizad la amenaza biológica',
    icon: '🧪',
  },
} as const;

/**
 * Opciones de ejemplo para el escenario BOMB
 * En el futuro esto se generará dinámicamente
 */
export const BOMB_OPTIONS = [
  { id: 'red', label: 'Cable Rojo', color: 'bg-red-600' },
  { id: 'blue', label: 'Cable Azul', color: 'bg-blue-600' },
  { id: 'green', label: 'Cable Verde', color: 'bg-green-600' },
  { id: 'yellow', label: 'Cable Amarillo', color: 'bg-yellow-600' },
] as const;

/**
 * Mensajes del juego
 */
export const MESSAGES = {
  WARNING: 'El tiempo no se detiene.\nMira tu información en privado.',
  PASS_DEVICE: 'Pasa el dispositivo a',
  READY: 'VER MI INFORMACIÓN',
  VOTE_PROMPT: 'Decidid juntos. Elegid rápido.',
  TIME_UP: '⏰ TIEMPO AGOTADO',
  MISSION_FAILED: '❌ MISIÓN FALLIDA',
  MISSION_SUCCESS: '✅ MISIÓN COMPLETADA',
} as const;

/**
 * Duración de animaciones y transiciones (en milisegundos)
 */
export const TIMINGS = {
  COUNTDOWN: 1000,             // 1 segundo por número
  RESOLUTION_DISPLAY: 2500,    // 2.5 segundos mostrar resultado
  EVENT_DISPLAY: 2000,         // 2 segundos mostrar evento
  TRANSITION: 300,             // 0.3 segundos transiciones
} as const;