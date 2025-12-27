// ============================================================================
// CONFIGURACIÓN GLOBAL DEL JUEGO SABOTAJE - MEJORADA
// ============================================================================

import { GameConfig } from '@/types/game.types';

/**
 * Configuración principal del juego
 * Valores optimizados para mantener tensión
 */
export const GAME_CONFIG: GameConfig = {
  minPlayers: 3,
  maxPlayers: 8,
  baseTimeSeconds: 120,        // ⚡ 2 MINUTOS (antes 4)
  initialStability: 3,
  maxPingsPerPlayer: 1,
  roundsPerGame: 2,            // ⚡ 2 RONDAS (antes 4)
};

/**
 * Penalización por indecisión
 * Cada X segundos sin decidir: -1 estabilidad
 */
export const TIME_PRESSURE_CONFIG = {
  enabled: true,
  intervalSeconds: 40,         // Cada 40 segundos sin decidir
  stabilityPenalty: 1,
  warningAtSeconds: 30,        // Advertir cuando queden 30s para penalización
};

/**
 * Calcula el número de saboteadores según jugadores
 * Regla: 1 saboteador por cada 4 jugadores, máximo 2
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
 * Escenarios con variedad de dificultad
 */
export const SCENARIOS = {
  BOMB_EASY: {
    id: 'bomb_easy',
    name: 'Bomba Simple',
    description: 'Cortad el cable correcto',
    icon: '💣',
    difficulty: 'EASY',
    optionCount: 4,
  },
  BOMB_HARD: {
    id: 'bomb_hard',
    name: 'Bomba Compleja',
    description: 'Más cables, menos tiempo',
    icon: '💥',
    difficulty: 'HARD',
    optionCount: 6,
  },
  SEQUENCE: {
    id: 'sequence',
    name: 'Secuencia de Acciones',
    description: 'Ejecutad 3 acciones en orden',
    icon: '🔢',
    difficulty: 'HARD',
    optionCount: 3,
  },
} as const;

/**
 * Opciones para bomba simple (4 cables)
 */
export const BOMB_OPTIONS_EASY = [
  { id: 'red', label: 'Cable Rojo', color: 'bg-red-600' },
  { id: 'blue', label: 'Cable Azul', color: 'bg-blue-600' },
  { id: 'green', label: 'Cable Verde', color: 'bg-green-600' },
  { id: 'yellow', label: 'Cable Amarillo', color: 'bg-yellow-600' },
] as const;

/**
 * Opciones para bomba compleja (6 cables)
 */
export const BOMB_OPTIONS_HARD = [
  { id: 'red', label: 'Cable Rojo', color: 'bg-red-600' },
  { id: 'blue', label: 'Cable Azul', color: 'bg-blue-600' },
  { id: 'green', label: 'Cable Verde', color: 'bg-green-600' },
  { id: 'yellow', label: 'Cable Amarillo', color: 'bg-yellow-600' },
  { id: 'purple', label: 'Cable Morado', color: 'bg-purple-600' },
  { id: 'orange', label: 'Cable Naranja', color: 'bg-orange-600' },
] as const;

/**
 * Mensajes actualizados
 */
export const MESSAGES = {
  WARNING: 'El tiempo no se detiene.\nMira tu información en privado.',
  PASS_DEVICE: 'Pasa el dispositivo a',
  READY: 'VER MI INFORMACIÓN',
  VOTE_PROMPT: 'Decidid juntos. Elegid rápido.',
  TIME_PRESSURE: '⚠️ Penalización por indecisión en',
  TIME_UP: '⏰ TIEMPO AGOTADO',
  MISSION_FAILED: '❌ MISIÓN FALLIDA',
  MISSION_SUCCESS: '✅ MISIÓN COMPLETADA',
  STABILITY_LOST: '💔 -1 ESTABILIDAD',
} as const;

/**
 * Duración de animaciones
 */
export const TIMINGS = {
  COUNTDOWN: 1000,
  RESOLUTION_DISPLAY: 2500,
  EVENT_DISPLAY: 2000,
  TRANSITION: 300,
} as const;

/**
 * Sistema de marcadores de sospecha
 */
export const SUSPICION_MARKERS = {
  VOTED_AGAINST_CLUE: {
    points: 2,
    label: 'Votó contra su propia pista',
  },
  CHANGED_VOTE: {
    points: 1,
    label: 'Cambió de opinión',
  },
  PUSHED_WRONG_OPTION: {
    points: 2,
    label: 'Insistió en opción incorrecta',
  },
  TOO_QUIET: {
    points: 1,
    label: 'Muy callado durante discusión',
  },
  TOO_PUSHY: {
    points: 1,
    label: 'Demasiado insistente',
  },
} as const;