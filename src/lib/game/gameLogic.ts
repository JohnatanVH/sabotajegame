// ============================================================================
// LÓGICA CENTRAL DEL JUEGO
// ============================================================================

import { GameState, DecisionOption, Player, TimelineEvent } from '@/types/game.types';
import { GAME_CONFIG } from '@/constants/gameConfig';

/**
 * Inicializa el estado del juego
 * 
 * @param playerCount - Número de jugadores
 * @param saboteurCount - Número de saboteadores
 * @returns Estado inicial del juego
 */
export const initializeGame = (
  playerCount: number,
  saboteurCount: number
): GameState => {
  // Crear jugadores base
  const players: Player[] = Array.from({ length: playerCount }, (_, i) => ({
    id: `player-${i + 1}`,
    name: `Jugador ${i + 1}`,
    role: null,
    clue: null,
    hasVoted: false,
    currentVote: null,
    ping: null,
    pingsUsed: 0,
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
  };
};

/**
 * Genera opciones de decisión para una ronda
 * 
 * @returns Array de opciones con una correcta marcada
 */
export const generateDecisionOptions = (): {
  options: DecisionOption[];
  correctId: string;
} => {
  const optionIds = ['red', 'blue', 'green', 'yellow'];
  
  // Seleccionar aleatoriamente cuál es la correcta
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
 * 
 * @param gameState - Estado actual del juego
 * @returns Estado actualizado con resultado
 */
export const processVotingResult = (gameState: GameState): GameState => {
  const { currentOptions } = gameState;
  
  // Encontrar la opción más votada
  const sortedOptions = [...currentOptions].sort((a, b) => b.votes - a.votes);
  const winningOption = sortedOptions[0];
  
  // Verificar si hay empate
  const hastie = sortedOptions.length > 1 && sortedOptions[0].votes === sortedOptions[1].votes;
  
  let newStability = gameState.stability;
  let isCorrect = false;
  
  if (hastie) {
    // Empate: se ejecuta la opción más peligrosa (incorrecta)
    const incorrectOptions = sortedOptions.filter(opt => !opt.isCorrect);
    isCorrect = incorrectOptions.length === 0; // Si todas son correctas (imposible), es correcto
    newStability = isCorrect ? newStability : newStability - 1;
  } else {
    // Decisión normal
    isCorrect = winningOption.isCorrect;
    newStability = isCorrect ? newStability : newStability - 1;
  }
  
  // Agregar evento a timeline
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
  };
};

/**
 * Verifica si la misión ha terminado
 * 
 * @param gameState - Estado actual del juego
 * @returns true si la misión terminó (éxito o fracaso)
 */
export const isMissionOver = (gameState: GameState): boolean => {
  // Fracaso por estabilidad
  if (gameState.stability <= 0) {
    return true;
  }
  
  // Fracaso por tiempo
  if (gameState.timeLeft <= 0) {
    return true;
  }
  
  // Éxito por completar todas las rondas
  if (gameState.currentRound > gameState.totalRounds) {
    return true;
  }
  
  return false;
};

/**
 * Determina el resultado de la misión
 * 
 * @param gameState - Estado actual del juego
 * @returns true si la misión fue exitosa
 */
export const determineMissionSuccess = (gameState: GameState): boolean => {
  // Éxito: completó todas las rondas con estabilidad > 0
  return gameState.currentRound > gameState.totalRounds && gameState.stability > 0;
};

/**
 * Resetea los votos de todos los jugadores para una nueva ronda
 * 
 * @param players - Array de jugadores
 * @returns Array de jugadores con votos reseteados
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
 * 
 * @param players - Array de jugadores
 * @param playerId - ID del jugador que vota
 * @param optionId - ID de la opción votada
 * @returns Array de jugadores actualizado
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
 * 
 * @param players - Array de jugadores
 * @param playerId - ID del jugador
 * @param pingType - Tipo de ping (SAFE o SUSPICIOUS)
 * @returns Array de jugadores actualizado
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
 * 
 * @param players - Array de jugadores
 * @param options - Opciones de decisión
 * @returns Opciones con votos contabilizados
 */
export const countVotes = (
  players: Player[],
  options: DecisionOption[]
): DecisionOption[] => {
  const voteCounts: Record<string, number> = {};
  
  // Inicializar conteo
  options.forEach(opt => {
    voteCounts[opt.id] = 0;
  });
  
  // Contar votos
  players.forEach(player => {
    if (player.currentVote && voteCounts[player.currentVote] !== undefined) {
      voteCounts[player.currentVote]++;
    }
  });
  
  // Actualizar opciones
  return options.map(opt => ({
    ...opt,
    votes: voteCounts[opt.id],
  }));
};

/**
 * Verifica si todos los jugadores han votado
 * 
 * @param players - Array de jugadores
 * @returns true si todos votaron
 */
export const allPlayersVoted = (players: Player[]): boolean => {
  return players.every(player => player.hasVoted);
};

/**
 * Calcula el resultado final del juego
 * 
 * @param missionSuccess - Si la misión fue exitosa
 * @param saboteurIdentified - Si se identificó al saboteador
 * @returns Mensaje del resultado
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
      description: 'Completasteis la misión, pero el saboteador se infiltró',
      type: 'TECHNICAL_TIE',
    };
  }
  
  if (!missionSuccess && saboteurIdentified) {
    return {
      title: '😤 VICTORIA AMARGA',
      description: 'Falló la misión, pero identificasteis al saboteador',
      type: 'BITTER_VICTORY',
    };
  }
  
  return {
    title: '💀 VICTORIA DEL SABOTEADOR',
    description: 'Falló la misión Y el saboteador quedó oculto',
    type: 'SABOTEUR_VICTORY',
  };
};