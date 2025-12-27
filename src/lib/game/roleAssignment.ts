// ============================================================================
// LÓGICA DE ASIGNACIÓN DE ROLES
// ============================================================================

import { Player, PlayerRole } from '@/types/game.types';

/**
 * Asigna roles aleatoriamente a los jugadores
 * Garantiza distribución correcta de saboteadores
 * 
 * @param players - Array de jugadores sin roles asignados
 * @param saboteurCount - Número de saboteadores a asignar
 * @returns Array de jugadores con roles asignados
 */
export const assignRoles = (
  players: Player[], 
  saboteurCount: number
): Player[] => {
  const totalPlayers = players.length;
  
  // Validación
  if (saboteurCount >= totalPlayers) {
    throw new Error('No puede haber más saboteadores que jugadores');
  }
  
  // Crear array de roles: saboteadores + inocentes
  const roles: PlayerRole[] = [
    ...Array(saboteurCount).fill('SABOTEUR' as PlayerRole),
    ...Array(totalPlayers - saboteurCount).fill('INNOCENT' as PlayerRole),
  ];
  
  // Mezclar roles usando Fisher-Yates shuffle
  shuffleArray(roles);
  
  // Asignar roles a jugadores
  return players.map((player, index) => ({
    ...player,
    role: roles[index],
  }));
};

/**
 * Algoritmo Fisher-Yates para mezclar array
 * Garantiza distribución uniforme y aleatoria
 * 
 * @param array - Array a mezclar (se modifica in-place)
 */
const shuffleArray = <T>(array: T[]): void => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
};

/**
 * Verifica si un jugador es saboteador
 * 
 * @param player - Jugador a verificar
 * @returns true si es saboteador
 */
export const isSaboteur = (player: Player): boolean => {
  return player.role === 'SABOTEUR';
};

/**
 * Cuenta cuántos saboteadores hay en el juego
 * 
 * @param players - Array de jugadores
 * @returns Número de saboteadores
 */
export const countSaboteurs = (players: Player[]): number => {
  return players.filter(isSaboteur).length;
};

/**
 * Obtiene todos los saboteadores del juego
 * 
 * @param players - Array de jugadores
 * @returns Array de saboteadores
 */
export const getSaboteurs = (players: Player[]): Player[] => {
  return players.filter(isSaboteur);
};

/**
 * Obtiene todos los inocentes del juego
 * 
 * @param players - Array de jugadores
 * @returns Array de inocentes
 */
export const getInnocents = (players: Player[]): Player[] => {
  return players.filter(player => !isSaboteur(player));
};