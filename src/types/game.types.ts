// ============================================================================
// TIPOS PRINCIPALES DEL JUEGO SABOTAJE - ACTUALIZADOS
// ============================================================================

export type PlayerRole = 'INNOCENT' | 'SABOTEUR';

export type GamePhase = 
  | 'START'
  | 'CONFIG'
  | 'WARNING'
  | 'ROLE_ASSIGNMENT'
  | 'MISSION'
  | 'VOTING'
  | 'RESOLUTION'
  | 'EVENT'
  | 'FINAL_JUDGMENT'
  | 'REVELATION'
  | 'END';

export type PingType = 'SAFE' | 'SUSPICIOUS' | null;

export interface DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  votes: number;
}

/**
 * ⚡ NUEVO: Marcador de sospecha
 */
export interface SuspicionMarker {
  type: string;           // Tipo de comportamiento sospechoso
  round: number;          // Ronda en la que ocurrió
}

/**
 * Jugador con marcadores de sospecha
 */
export interface Player {
  id: string;
  name: string;
  role: PlayerRole | null;
  clue: string | null;
  hasVoted: boolean;
  currentVote: string | null;
  ping: PingType;
  pingsUsed: number;
  suspicionMarkers?: SuspicionMarker[]; // ⚡ NUEVO
}

export interface TimelineEvent {
  timestamp: number;
  type: 'VOTE' | 'PING' | 'DECISION' | 'EVENT';
  playerId?: string;
  description: string;
  data?: Record<string, unknown>;
}

export interface GameEvent {
  type: 'HIDDEN_INFO' | 'BLIND_VOTE' | 'TIME_PRESSURE';
  description: string;
  active: boolean;
}

/**
 * Estado del juego con presión de tiempo
 */
export interface GameState {
  phase: GamePhase;
  players: Player[];
  totalPlayers: number;
  currentPlayerIndex: number;
  saboteurCount: number;
  stability: number;
  currentRound: number;
  totalRounds: number;
  timeLeft: number;
  totalTime: number;
  timerActive: boolean;
  currentOptions: DecisionOption[];
  correctOptionId: string | null;
  missionSuccess: boolean | null;
  identifiedSaboteur: string | null;
  currentEvent: GameEvent | null;
  timeline: TimelineEvent[];
  lastDecisionTime: number; // ⚡ NUEVO: Para calcular penalización
}

export interface GameConfig {
  minPlayers: number;
  maxPlayers: number;
  baseTimeSeconds: number;
  initialStability: number;
  maxPingsPerPlayer: number;
  roundsPerGame: number;
}