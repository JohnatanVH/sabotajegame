// ============================================================================
// HOOK PRINCIPAL DEL JUEGO
// Orquesta toda la lógica y estado del juego
// ============================================================================

import { useState, useEffect, useCallback } from 'react';
import { GameState, Player, DecisionOption, TimelineEvent } from '@/types/game.types';
import { initializeGame, generateDecisionOptions, processVotingResult, isMissionOver, determineMissionSuccess, resetPlayerVotes, registerVote, registerPing, countVotes, allPlayersVoted } from '@/lib/game/gameLogic';
import { assignRoles } from '@/lib/game/roleAssignment';
import { generateClue } from '@/lib/game/clueGenerator';
import { calculateSaboteurs } from '@/constants/gameConfig';

/**
 * Hook principal para gestionar el estado del juego
 */
export const useGameState = () => {
  // Estado del juego
  const [gameState, setGameState] = useState<GameState>(
    initializeGame(4, 1)
  );

  // ============================================================================
  // ACCIONES DE CONFIGURACIÓN
  // ============================================================================

  /**
   * Inicia una nueva partida con el número de jugadores especificado
   */
  const startNewGame = useCallback((playerCount: number) => {
    const saboteurCount = calculateSaboteurs(playerCount);
    const newGame = initializeGame(playerCount, saboteurCount);
    setGameState(newGame);
  }, []);

  /**
   * Avanza a la fase de configuración
   */
  const goToConfig = useCallback(() => {
    setGameState(prev => ({ ...prev, phase: 'CONFIG' }));
  }, []);

  /**
   * Inicia la cuenta regresiva y preparación del juego
   */
  const startWarning = useCallback((playerCount: number) => {
    const saboteurCount = calculateSaboteurs(playerCount);
    const newGame = initializeGame(playerCount, saboteurCount);
    setGameState({ ...newGame, phase: 'WARNING' });
  }, []);

  // ============================================================================
  // ACCIONES DE ASIGNACIÓN DE ROLES
  // ============================================================================

  /**
   * Asigna roles a todos los jugadores y genera sus pistas
   */
  const assignRolesAndClues = useCallback(() => {
    // Generar opciones de decisión para obtener la respuesta correcta
    const { correctId, options } = generateDecisionOptions();
    const allOptionIds = options.map(opt => opt.id);

    // Asignar roles
    let playersWithRoles = assignRoles(gameState.players, gameState.saboteurCount);

    // Generar pistas para cada jugador
    playersWithRoles = playersWithRoles.map(player => ({
      ...player,
      clue: generateClue(player.role!, correctId, allOptionIds),
    }));

    setGameState(prev => ({
      ...prev,
      players: playersWithRoles,
      currentOptions: options,
      correctOptionId: correctId,
      phase: 'ROLE_ASSIGNMENT',
      currentPlayerIndex: 0,
      timerActive: true, // ⏱️ El timer inicia aquí
    }));
  }, [gameState.players, gameState.saboteurCount]);

  /**
   * Avanza al siguiente jugador en la asignación de roles
   */
  const nextPlayerAssignment = useCallback(() => {
    const nextIndex = gameState.currentPlayerIndex + 1;

    if (nextIndex >= gameState.totalPlayers) {
      // Todos los jugadores vieron su información, ir a misión
      setGameState(prev => ({ ...prev, phase: 'MISSION' }));
    } else {
      setGameState(prev => ({ ...prev, currentPlayerIndex: nextIndex }));
    }
  }, [gameState.currentPlayerIndex, gameState.totalPlayers]);

  // ============================================================================
  // ACCIONES DE VOTACIÓN
  // ============================================================================

/**
 * Inicia la fase de votación GRUPAL (una sola votación)
 */
const startVoting = useCallback(() => {
  setGameState(prev => ({
    ...prev,
    phase: 'VOTING',
  }));
}, []);

/**
 * Procesa la votación grupal (una sola decisión)
 */
const submitGroupVote = useCallback((selectedOptionId: string) => {
  setGameState(prev => {
    // Marcar la opción seleccionada con todos los votos
    const updatedOptions = prev.currentOptions.map(opt => ({
      ...opt,
      votes: opt.id === selectedOptionId ? prev.totalPlayers : 0,
    }));

    // Procesar resultado
    const winningOption = updatedOptions.find(opt => opt.id === selectedOptionId)!;
    const wasCorrect = winningOption.isCorrect;

    const newStability = wasCorrect ? prev.stability : prev.stability - 1;

    // Agregar a timeline
    const timelineEvent: TimelineEvent = {
      timestamp: prev.totalTime - prev.timeLeft,
      type: 'DECISION',
      description: wasCorrect 
        ? `✅ Decisión correcta: ${winningOption.label}`
        : `❌ Decisión incorrecta: ${winningOption.label}`,
      data: {
        option: winningOption.id,
        wasCorrect,
      },
    };

    return {
      ...prev,
      currentOptions: updatedOptions,
      stability: newStability,
      timeline: [...prev.timeline, timelineEvent],
      phase: 'RESOLUTION',
    };
  });
}, []);

  /**
   * Registra el voto de un jugador
   */
  const voteOption = useCallback((playerId: string, optionId: string) => {
    const updatedPlayers = registerVote(gameState.players, playerId, optionId);
    setGameState(prev => ({ ...prev, players: updatedPlayers }));
  }, [gameState.players]);

  /**
   * Registra el ping de un jugador
   */
  const placePing = useCallback((playerId: string, pingType: 'SAFE' | 'SUSPICIOUS') => {
    const updatedPlayers = registerPing(gameState.players, playerId, pingType);
    setGameState(prev => ({ ...prev, players: updatedPlayers }));
  }, [gameState.players]);

  /**
   * Avanza al siguiente jugador en votación
   */
  const nextPlayerVoting = useCallback(() => {
    const nextIndex = gameState.currentPlayerIndex + 1;

    if (nextIndex >= gameState.totalPlayers) {
      // Todos votaron, procesar resultado
      processRoundResult();
    } else {
      setGameState(prev => ({ ...prev, currentPlayerIndex: nextIndex }));
    }
  }, [gameState.currentPlayerIndex, gameState.totalPlayers]);

/**
 * Procesa el resultado de la ronda actual
 */
const processRoundResult = useCallback(() => {
  setGameState(prev => {
    // Contar votos
    const optionsWithVotes = countVotes(prev.players, prev.currentOptions);
    
    // Procesar resultado
    const updatedState = processVotingResult({
      ...prev,
      currentOptions: optionsWithVotes,
    });

    // Ir a pantalla de resolución
    return {
      ...prev,
      ...updatedState,
      phase: 'RESOLUTION',
    };
  });
}, []);

/**
 * Continúa después de mostrar la resolución
 */
const continueAfterResolution = useCallback(() => {
  setGameState(prev => {
    // Verificar si la misión terminó
    const missionEnded = isMissionOver(prev);
    
    if (missionEnded) {
      // Determinar si fue exitosa
      const success = determineMissionSuccess(prev);
      
      return {
        ...prev,
        phase: 'FINAL_JUDGMENT',
        missionSuccess: success,
        timerActive: false,
      };
    }

    // Continuar a siguiente ronda
    const { options, correctId } = generateDecisionOptions();
    const resetPlayers = resetPlayerVotes(prev.players);

    // Generar nuevas pistas para la siguiente ronda
    const allOptionIds = options.map(opt => opt.id);
    const playersWithNewClues = resetPlayers.map(player => ({
      ...player,
      clue: generateClue(player.role!, correctId, allOptionIds),
    }));

    return {
      ...prev,
      players: playersWithNewClues,
      currentOptions: options,
      correctOptionId: correctId,
      currentRound: prev.currentRound + 1,
      phase: 'MISSION',
    };
  });
}, []);

  // ============================================================================
  // ACCIONES DE JUICIO FINAL
  // ============================================================================

  /**
   * Procesa el voto del juicio final
   */
  const voteSaboteur = useCallback((suspectId: string) => {
    // Verificar si el sospechoso es realmente saboteador
    const suspect = gameState.players.find(p => p.id === suspectId);
    const isCorrect = suspect?.role === 'SABOTEUR';

    setGameState(prev => ({
      ...prev,
      identifiedSaboteur: isCorrect ? suspectId : null,
      phase: 'REVELATION',
    }));
  }, [gameState.players]);

  // ============================================================================
  // TEMPORIZADOR
  // ============================================================================

  useEffect(() => {
    if (!gameState.timerActive || gameState.timeLeft <= 0) return;

    const interval = setInterval(() => {
      setGameState(prev => {
        const newTimeLeft = prev.timeLeft - 1;

        if (newTimeLeft <= 0) {
          // Tiempo agotado - fracaso de misión
          return {
            ...prev,
            timeLeft: 0,
            timerActive: false,
            phase: 'FINAL_JUDGMENT',
            missionSuccess: false,
          };
        }

        return { ...prev, timeLeft: newTimeLeft };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState.timerActive, gameState.timeLeft]);

  // ============================================================================
  // UTILIDADES
  // ============================================================================

  /**
   * Reinicia el juego completamente
   */
  const resetGame = useCallback(() => {
    const newGame = initializeGame(4, 1);
    setGameState(newGame);
  }, []);

  /**
   * Obtiene el jugador actual (para pass & play)
   */
  const getCurrentPlayer = useCallback((): Player | null => {
    return gameState.players[gameState.currentPlayerIndex] || null;
  }, [gameState.players, gameState.currentPlayerIndex]);

  // ============================================================================
  // RETORNO DEL HOOK
  // ============================================================================

  return {
  // Estado
  gameState,
  currentPlayer: getCurrentPlayer(),

  // Acciones de configuración
  startNewGame,
  goToConfig,
  startWarning,

  // Acciones de roles
  assignRolesAndClues,
  nextPlayerAssignment,

  // Acciones de votación
  startVoting,
  voteOption,
  placePing,
  nextPlayerVoting,

  // Acciones de resolución
  continueAfterResolution,

  // Acciones de juicio
  voteSaboteur,

  // Utilidades
  resetGame,

  submitGroupVote
};
};