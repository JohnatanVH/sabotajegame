// ============================================================================
// LÓGICA CENTRAL DEL JUEGO - CON PRESIÓN DE TIEMPO
// ============================================================================

import { GameState, DecisionOption, Player, TimelineEvent } from '@/types/game.types';
import { GAME_CONFIG, TIME_PRESSURE_CONFIG } from '@/constants/gameConfig';

/**
 * Inicializa el estado del juego
 */
export const initializeGame = (
  playerCount: number,
  saboteurCount: number
): GameState => {
  const players: Player[] = Array.from({ length: playerCount }, (_, i) => ({
    id: `player-${i + 1}`,
    name: `Jugador ${i + 1}`,
    role: null,
    clue: null,
    hasVoted: false,
    currentVote: null,
    ping: null,
    pingsUsed: 0,
    suspicionMarkers: [], // ⚡ NUEVO
  }));

  return {
    phase: 'START',
    players,
    totalPlayers: playerCount,
    currentPlayerIndex: 0,
    saboteurCount,
    stability: GAME_CONFIG.initialStability,
    currentRound: 1,
    totalRounds: GAME_CONFIG.roundsPerGame,
    timeLeft: GAME_CONFIG.baseTimeSeconds,
    totalTime: GAME_CONFIG.baseTimeSeconds,
    timerActive: false,
    currentOptions: [],
    correctOptionId: null,
    missionSuccess: null,
    identifiedSaboteur: null,
    currentEvent: null,
    timeline: [],
    lastDecisionTime: GAME_CONFIG.baseTimeSeconds, // ⚡ NUEVO
  };
};

/**
 * Genera opciones de decisión para una ronda
 */
export const generateDecisionOptions = (round: number = 1): {
  options: DecisionOption[];
  correctId: string;
} => {
  // Ronda 1: 4 cables (más fácil)
  // Ronda 2: 4 cables (mismo nivel de dificultad)
  const optionIds = ['red', 'blue', 'green', 'yellow'];
  
  const correctId = optionIds[Math.floor(Math.random() * optionIds.length)];
  
  const options: DecisionOption[] = optionIds.map(id => ({
    id,
    label: `Cable ${id.charAt(0).toUpperCase() + id.slice(1)}`,
    isCorrect: id === correctId,
    votes: 0,
  }));
  
  return { options, correctId };
};

/**
 * Procesa el resultado de una votación
 */
export const processVotingResult = (gameState: GameState): GameState => {
  const { currentOptions } = gameState;
  
  const sortedOptions = [...currentOptions].sort((a, b) => b.votes - a.votes);
  const winningOption = sortedOptions[0];
  
  const hasTie = sortedOptions.length > 1 && sortedOptions[0].votes === sortedOptions[1].votes;
  
  let newStability = gameState.stability;
  let isCorrect = false;
  
  if (hasTie) {
    const incorrectOptions = sortedOptions.filter(opt => !opt.isCorrect);
    isCorrect = incorrectOptions.length === 0;
    newStability = isCorrect ? newStability : newStability - 1;
  } else {
    isCorrect = winningOption.isCorrect;
    newStability = isCorrect ? newStability : newStability - 1;
  }
  
  const timelineEvent: TimelineEvent = {
    timestamp: gameState.totalTime - gameState.timeLeft,
    type: 'DECISION',
    description: isCorrect 
      ? `✅ Decisión correcta: ${winningOption.label}`
      : `❌ Decisión incorrecta: ${winningOption.label}`,
    data: {
      option: winningOption.id,
      votes: winningOption.votes,
      wasCorrect: isCorrect,
    },
  };
  
  return {
    ...gameState,
    stability: newStability,
    timeline: [...gameState.timeline, timelineEvent],
    lastDecisionTime: gameState.timeLeft, // ⚡ Actualizar tiempo de última decisión
  };
};

/**
 * ⚡ NUEVO: Verifica si se debe aplicar penalización por indecisión
 */
export const checkTimePressurePenalty = (gameState: GameState): {
  shouldApplyPenalty: boolean;
  timeUntilPenalty: number;
} => {
  if (!TIME_PRESSURE_CONFIG.enabled) {
    return { shouldApplyPenalty: false, timeUntilPenalty: 0 };
  }
  
  const timeSinceLastDecision = gameState.lastDecisionTime - gameState.timeLeft;
  const timeUntilPenalty = TIME_PRESSURE_CONFIG.intervalSeconds - timeSinceLastDecision;
  
  const shouldApplyPenalty = timeSinceLastDecision >= TIME_PRESSURE_CONFIG.intervalSeconds;
  
  return { shouldApplyPenalty, timeUntilPenalty: Math.max(0, timeUntilPenalty) };
};

/**
 * ⚡ NUEVO: Aplica penalización por indecisión
 */
export const applyTimePressurePenalty = (gameState: GameState): GameState => {
  const newStability = Math.max(0, gameState.stability - TIME_PRESSURE_CONFIG.stabilityPenalty);
  
  const timelineEvent: TimelineEvent = {
    timestamp: gameState.totalTime - gameState.timeLeft,
    type: 'EVENT',
    description: `⏱️ Penalización por indecisión: -${TIME_PRESSURE_CONFIG.stabilityPenalty} estabilidad`,
    data: {
      reason: 'TIME_PRESSURE',
      penalty: TIME_PRESSURE_CONFIG.stabilityPenalty,
    },
  };
  
  return {
    ...gameState,
    stability: newStability,
    timeline: [...gameState.timeline, timelineEvent],
    lastDecisionTime: gameState.timeLeft, // Resetear contador
  };
};

/**
 * Verifica si la misión ha terminado
 */
export const isMissionOver = (gameState: GameState): boolean => {
  if (gameState.stability <= 0) return true;
  if (gameState.timeLeft <= 0) return true;
  if (gameState.currentRound > gameState.totalRounds) return true;
  
  return false;
};

/**
 * Determina el resultado de la misión
 */
export const determineMissionSuccess = (gameState: GameState): boolean => {
  return gameState.currentRound > gameState.totalRounds && gameState.stability > 0;
};

/**
 * Resetea los votos de todos los jugadores
 */
export const resetPlayerVotes = (players: Player[]): Player[] => {
  return players.map(player => ({
    ...player,
    hasVoted: false,
    currentVote: null,
    ping: null,
  }));
};

/**
 * Registra el voto de un jugador
 */
export const registerVote = (
  players: Player[],
  playerId: string,
  optionId: string
): Player[] => {
  return players.map(player => 
    player.id === playerId
      ? { ...player, hasVoted: true, currentVote: optionId }
      : player
  );
};

/**
 * Registra el ping de un jugador
 */
export const registerPing = (
  players: Player[],
  playerId: string,
  pingType: 'SAFE' | 'SUSPICIOUS'
): Player[] => {
  return players.map(player => 
    player.id === playerId
      ? { ...player, ping: pingType, pingsUsed: player.pingsUsed + 1 }
      : player
  );
};

/**
 * Cuenta los votos para cada opción
 */
export const countVotes = (
  players: Player[],
  options: DecisionOption[]
): DecisionOption[] => {
  const voteCounts: Record<string, number> = {};
  
  options.forEach(opt => {
    voteCounts[opt.id] = 0;
  });
  
  players.forEach(player => {
    if (player.currentVote && voteCounts[player.currentVote] !== undefined) {
      voteCounts[player.currentVote]++;
    }
  });
  
  return options.map(opt => ({
    ...opt,
    votes: voteCounts[opt.id],
  }));
};

/**
 * Verifica si todos los jugadores han votado
 */
export const allPlayersVoted = (players: Player[]): boolean => {
  return players.every(player => player.hasVoted);
};

/**
 * ⚡ NUEVO: Añade marcador de sospecha a un jugador
 */
export const addSuspicionMarker = (
  players: Player[],
  playerId: string,
  markerType: string,
  round: number
): Player[] => {
  return players.map(player =>
    player.id === playerId
      ? {
          ...player,
          suspicionMarkers: [
            ...(player.suspicionMarkers || []),
            { type: markerType, round },
          ],
        }
      : player
  );
};

/**
 * ⚡ NUEVO: Detecta comportamiento sospechoso automáticamente
 */
export const detectSuspiciousBehavior = (
  player: Player,
  votedOption: string,
  correctOption: string,
  round: number
): { hasSuspicion: boolean; markerType: string | null } => {
  // Si votó por la opción incorrecta cuando tenía información
  if (votedOption !== correctOption && player.clue) {
    // Analizar si su pista contradice su voto (simplificado)
    return { hasSuspicion: true, markerType: 'VOTED_AGAINST_CLUE' };
  }
  
  return { hasSuspicion: false, markerType: null };
};

/**
 * Calcula el resultado final del juego
 */
export const calculateFinalResult = (
  missionSuccess: boolean,
  saboteurIdentified: boolean
): {
  title: string;
  description: string;
  type: 'TOTAL_VICTORY' | 'BITTER_VICTORY' | 'TECHNICAL_TIE' | 'SABOTEUR_VICTORY';
} => {
  if (missionSuccess && saboteurIdentified) {
    return {
      title: '🎉 VICTORIA TOTAL',
      description: 'Completasteis la misión Y desenmascarasteis al saboteador',
      type: 'TOTAL_VICTORY',
    };
  }
  
  if (missionSuccess && !saboteurIdentified) {
    return {
      title: '⚖️ EMPATE TÉCNICO',
      description: 'Completasteis la misión, pero el saboteador escapó',
      type: 'TECHNICAL_TIE',
    };
  }
  
  if (!missionSuccess && saboteurIdentified) {
    return {
      title: '😤 VICTORIA AMARGA',
      description: 'Falló la misión, pero identificasteis al traidor',
      type: 'BITTER_VICTORY',
    };
  }
  
  return {
    title: '💀 VICTORIA DEL SABOTEADOR',
    description: 'Falló la misión Y el saboteador quedó oculto',
    type: 'SABOTEUR_VICTORY',
  };
};