'use client';

import React, { useState } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { StartScreen } from '@/components/screens/StartScreen';
import { HowToPlayScreen } from '@/components/screens/HowToPlayScreen';
import { ConfigScreen } from '@/components/screens/ConfigScreen';
import { WarningScreen } from '@/components/screens/WarningScreen';
import { RoleAssignmentScreen } from '@/components/screens/RoleAssignmentScreen';
import { MissionScreen } from '@/components/screens/MissionScreen';
import { ResolutionScreen } from '@/components/screens/ResolutionScreen';
import { GroupJudgmentScreen } from '@/components/screens/GroupJudgmentScreen';
import { RevelationScreen } from '@/components/screens/RevelationScreen';
import { GroupVotingScreen } from '@/components/screens/GroupVotingScreen';

export default function Home() {
  // Estado local para pantalla de reglas
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const {
    gameState,
    currentPlayer,
    goToConfig,
    startWarning,
    assignRolesAndClues,
    nextPlayerAssignment,
    startVoting,
    continueAfterResolution,
    voteSaboteur,
    resetGame,
    submitGroupVote,
  } = useGameState();

  // Manejar navegación de reglas
  const handleHowToPlay = () => {
    setShowHowToPlay(true);
  };

  const handleBackFromRules = () => {
    setShowHowToPlay(false);
  };

  const handleStartFromRules = () => {
    setShowHowToPlay(false);
    goToConfig();
  };

  // Si está en pantalla de reglas
  if (showHowToPlay) {
    return (
      <HowToPlayScreen
        onBack={handleBackFromRules}
        onStartGame={handleStartFromRules}
      />
    );
  }

  const renderPhase = () => {
    switch (gameState.phase) {
      case 'START':
        return (
          <StartScreen 
            onStart={goToConfig}
            onHowToPlay={handleHowToPlay}
          />
        );

      case 'CONFIG':
        return <ConfigScreen onStartGame={startWarning} />;

      case 'WARNING':
        return <WarningScreen onCountdownComplete={assignRolesAndClues} />;

      case 'ROLE_ASSIGNMENT':
        if (!currentPlayer) return null;
        return (
          <RoleAssignmentScreen
            currentPlayer={currentPlayer}
            timeLeft={gameState.timeLeft}
            onNext={nextPlayerAssignment}
          />
        );

      case 'MISSION':
        return (
          <MissionScreen
            timeLeft={gameState.timeLeft}
            totalTime={gameState.totalTime}
            stability={gameState.stability}
            currentRound={gameState.currentRound}
            totalRounds={gameState.totalRounds}
            options={gameState.currentOptions}
            lastDecisionTime={gameState.lastDecisionTime}
            onStartVoting={startVoting}
          />
        );

      case 'VOTING':
        return (
          <GroupVotingScreen
            options={gameState.currentOptions}
            timeLeft={gameState.timeLeft}
            onVoteComplete={submitGroupVote}
          />
        );

      case 'RESOLUTION':
        const winningOption = [...gameState.currentOptions].sort((a, b) => b.votes - a.votes)[0];
        const wasCorrect = winningOption?.isCorrect || false;
        
        return (
          <ResolutionScreen
            wasCorrect={wasCorrect}
            selectedOption={winningOption}
            stability={gameState.stability}
            onContinue={continueAfterResolution}
          />
        );

      case 'FINAL_JUDGMENT':
        return (
          <GroupJudgmentScreen
            players={gameState.players}
            missionSuccess={gameState.missionSuccess || false}
            onAccuseSaboteur={voteSaboteur}
          />
        );

      case 'REVELATION':
        return (
          <RevelationScreen
            players={gameState.players}
            missionSuccess={gameState.missionSuccess || false}
            identifiedSaboteur={gameState.identifiedSaboteur}
            timeline={gameState.timeline}
            onPlayAgain={resetGame}
          />
        );

      default:
        return (
          <div className="min-h-screen bg-black flex items-center justify-center">
            <p className="text-white text-2xl">Fase: {gameState.phase}</p>
          </div>
        );
    }
  };

  return <main>{renderPhase()}</main>;
}