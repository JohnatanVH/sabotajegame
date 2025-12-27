// ============================================================================
// TIPOS PRINCIPALES DEL JUEGO SABOTAJE
// ============================================================================

/**
 * Roles posibles de un jugador
 */
export type PlayerRole = 'INNOCENT' | 'SABOTEUR';

/**
 * Fases del juego en orden cronológico
 */
export type GamePhase = 
  | 'START'              // Pantalla inicial
  | 'CONFIG'             // Configuración de jugadores
  | 'WARNING'            // Advertencia antes de iniciar
  | 'ROLE_ASSIGNMENT'    // Asignación de roles (pass & play)
  | 'MISSION'            // Pantalla principal del juego
  | 'VOTING'             // Fase de votación
  | 'RESOLUTION'         // Resultado de la decisión
  | 'EVENT'              // Evento de interferencia (opcional)
  | 'FINAL_JUDGMENT'     // Juicio final para identificar saboteador
  | 'REVELATION'         // Revelación de roles y línea de tiempo
  | 'END';               // Resultado final

/**
 * Tipo de ping que puede colocar un jugador
 */
export type PingType = 'SAFE' | 'SUSPICIOUS' | null;

/**
 * Opciones disponibles en cada ronda de decisión
 */
export interface DecisionOption {
  id: string;
  label: string;          // "Cable Rojo", "Cable Azul", etc.
  isCorrect: boolean;     // Si es la opción correcta
  votes: number;          // Votos acumulados
}

/**
 * Estructura de un jugador
 */
export interface Player {
  id: string;
  name: string;
  role: PlayerRole | null;
  clue: string | null;          // Pista que recibe el jugador
  hasVoted: boolean;             // Si ya votó en la ronda actual
  currentVote: string | null;    // ID de la opción votada
  ping: PingType;                // Ping colocado en la ronda
  pingsUsed: number;             // Pings usados en el juego
}

/**
 * Registro de una acción en la línea de tiempo
 */
export interface TimelineEvent {
  timestamp: number;             // Tiempo en segundos desde inicio
  type: 'VOTE' | 'PING' | 'DECISION' | 'EVENT';
  playerId?: string;
  description: string;
  data?: Record<string, unknown>;                 // Datos adicionales del evento
}

/**
 * Evento de interferencia
 */
export interface GameEvent {
  type: 'HIDDEN_INFO' | 'BLIND_VOTE' | 'TIME_PRESSURE';
  description: string;
  active: boolean;
}

/**
 * Estado completo del juego
 */
export interface GameState {
  // Fase actual
  phase: GamePhase;
  
  // Jugadores
  players: Player[];
  totalPlayers: number;
  currentPlayerIndex: number;    // Para pass & play
  
  // Configuración
  saboteurCount: number;
  
  // Estado de la misión
  stability: number;             // Puntos de estabilidad (3 a 0)
  currentRound: number;          // Ronda actual
  totalRounds: number;           // Total de rondas en la partida
  
  // Tiempo
  timeLeft: number;              // Segundos restantes
  totalTime: number;             // Tiempo total inicial
  timerActive: boolean;          // Si el timer está corriendo
  
  // Decisiones
  currentOptions: DecisionOption[];
  correctOptionId: string | null;
  
  // Resultados
  missionSuccess: boolean | null;
  identifiedSaboteur: string | null;  // ID del jugador identificado
  
  // Eventos y timeline
  currentEvent: GameEvent | null;
  timeline: TimelineEvent[];
}

/**
 * Configuración inicial del juego
 */
export interface GameConfig {
  minPlayers: number;
  maxPlayers: number;
  baseTimeSeconds: number;
  initialStability: number;
  maxPingsPerPlayer: number;
  roundsPerGame: number;
}