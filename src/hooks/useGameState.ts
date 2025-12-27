// ============================================================================
// HOOK PRINCIPAL CON PRESIÓN DE TIEMPO
// ============================================================================

import { useState, useEffect, useCallback } from 'react';
import { GameState, Player, TimelineEvent } from '@/types/game.types';
import { 
  initializeGame, 
  generateDecisionOptions, 
  processVotingResult, 
  isMissionOver, 
  determineMissionSuccess, 
  resetPlayerVotes, 
  registerVote, 
  registerPing,
  checkTimePressurePenalty, // ⚡ NUEVO
  applyTimePressurePenalty, // ⚡ NUEVO
} from '@/lib/game/gameLogic';
import { assignRoles } from '@/lib/game/roleAssignment';
import { generateClue } from '@/lib/game/clueGenerator';
import { calculateSaboteurs } from '@/constants/gameConfig';

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(
    initializeGame(4, 1)
  );

  // ⚡ NUEVO: Estado para advertencia de presión de tiempo
  const [timePressureWarning, setTimePressureWarning] = useState(false);

  // ============================================================================
  // CONFIGURACIÓN
  // ============================================================================

  const startNewGame = useCallback((playerCount: number) => {
    const saboteurCount = calculateSaboteurs(playerCount);
    const newGame = initializeGame(playerCount, saboteurCount);
    setGameState(newGame);
  }, []);

  const goToConfig = useCallback(() => {
    setGameState(prev => ({ ...prev, phase: 'CONFIG' }));
  }, []);

  const startWarning = useCallback((playerCount: number) => {
    const saboteurCount = calculateSaboteurs(playerCount);
    const newGame = initializeGame(playerCount, saboteurCount);
    setGameState({ ...newGame, phase: 'WARNING' });
  }, []);

  // ============================================================================
  // ASIGNACIÓN DE ROLES
  // ============================================================================

  const assignRolesAndClues = useCallback(() => {
    const { correctId, options } = generateDecisionOptions(1);
    const allOptionIds = options.map(opt => opt.id);

    let playersWithRoles = assignRoles(gameState.players, gameState.saboteurCount);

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
      timerActive: true,
      lastDecisionTime: prev.totalTime, // ⚡ Inicializar
    }));
  }, [gameState.players, gameState.saboteurCount]);

  const nextPlayerAssignment = useCallback(() => {
    const nextIndex = gameState.currentPlayerIndex + 1;

    if (nextIndex >= gameState.totalPlayers) {
      setGameState(prev => ({ ...prev, phase: 'MISSION' }));
    } else {
      setGameState(prev => ({ ...prev, currentPlayerIndex: nextIndex }));
    }
  }, [gameState.currentPlayerIndex, gameState.totalPlayers]);

  // ============================================================================
  // VOTACIÓN
  // ============================================================================

  const startVoting = useCallback(() => {
    setGameState(prev => ({ ...prev, phase: 'VOTING' }));
  }, []);

  const submitGroupVote = useCallback((selectedOptionId: string) => {
    setGameState(prev => {
      const updatedOptions = prev.currentOptions.map(opt => ({
        ...opt,
        votes: opt.id === selectedOptionId ? prev.totalPlayers : 0,
      }));

      const winningOption = updatedOptions.find(opt => opt.id === selectedOptionId)!;
      const wasCorrect = winningOption.isCorrect;

      const newStability = wasCorrect ? prev.stability : prev.stability - 1;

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
        lastDecisionTime: prev.timeLeft, // ⚡ Actualizar tiempo de última decisión
      };
    });
    
    // ⚡ Limpiar advertencia
    setTimePressureWarning(false);
  }, []);

  const voteOption = useCallback((playerId: string, optionId: string) => {
    const updatedPlayers = registerVote(gameState.players, playerId, optionId);
    setGameState(prev => ({ ...prev, players: updatedPlayers }));
  }, [gameState.players]);

  const placePing = useCallback((playerId: string, pingType: 'SAFE' | 'SUSPICIOUS') => {
    const updatedPlayers = registerPing(gameState.players, playerId, pingType);
    setGameState(prev => ({ ...prev, players: updatedPlayers }));
  }, [gameState.players]);

  // ============================================================================
  // RESOLUCIÓN
  // ============================================================================

  const continueAfterResolution = useCallback(() => {
    setGameState(prev => {
      const missionEnded = isMissionOver(prev);
      
      if (missionEnded) {
        const success = determineMissionSuccess(prev);
        
        return {
          ...prev,
          phase: 'FINAL_JUDGMENT',
          missionSuccess: success,
          timerActive: false,
        };
      }

      // Nueva ronda
      const { options, correctId } = generateDecisionOptions(prev.currentRound + 1);
      const resetPlayers = resetPlayerVotes(prev.players);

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
  // JUICIO FINAL
  // ============================================================================

  const voteSaboteur = useCallback((suspectId: string) => {
    const suspect = gameState.players.find(p => p.id === suspectId);
    const isCorrect = suspect?.role === 'SABOTEUR';

    setGameState(prev => ({
      ...prev,
      identifiedSaboteur: isCorrect ? suspectId : null,
      phase: 'REVELATION',
    }));
  }, [gameState.players]);

  // ============================================================================
  // ⚡ TEMPORIZADOR CON PRESIÓN DE TIEMPO
  // ============================================================================

  useEffect(() => {
    if (!gameState.timerActive || gameState.timeLeft <= 0) return;

    const interval = setInterval(() => {
      setGameState(prev => {
        const newTimeLeft = prev.timeLeft - 1;

        // Tiempo agotado
        if (newTimeLeft <= 0) {
          return {
            ...prev,
            timeLeft: 0,
            timerActive: false,
            phase: 'FINAL_JUDGMENT',
            missionSuccess: false,
          };
        }

        // ⚡ Verificar penalización por indecisión
        const { shouldApplyPenalty, timeUntilPenalty } = checkTimePressurePenalty({
          ...prev,
          timeLeft: newTimeLeft,
        });

        // Mostrar advertencia cuando queden 10 segundos
        if (timeUntilPenalty <= 10 && timeUntilPenalty > 0) {
          setTimePressureWarning(true);
        } else {
          setTimePressureWarning(false);
        }

        // Aplicar penalización si es necesario
        if (shouldApplyPenalty && prev.phase === 'MISSION') {
          const penalized = applyTimePressurePenalty({ ...prev, timeLeft: newTimeLeft });
          return penalized;
        }

        return { ...prev, timeLeft: newTimeLeft };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState.timerActive, gameState.timeLeft, gameState.phase]);

  // ============================================================================
  // UTILIDADES
  // ============================================================================

  const resetGame = useCallback(() => {
    const newGame = initializeGame(4, 1);
    setGameState(newGame);
    setTimePressureWarning(false);
  }, []);

  const getCurrentPlayer = useCallback((): Player | null => {
    return gameState.players[gameState.currentPlayerIndex] || null;
  }, [gameState.players, gameState.currentPlayerIndex]);

  // ============================================================================
  // RETORNO
  // ============================================================================

  return {
    gameState,
    currentPlayer: getCurrentPlayer(),
    timePressureWarning, // ⚡ NUEVO

    startNewGame,
    goToConfig,
    startWarning,

    assignRolesAndClues,
    nextPlayerAssignment,

    startVoting,
    voteOption,
    placePing,
    submitGroupVote,

    continueAfterResolution,

    voteSaboteur,

    resetGame,
  };
};