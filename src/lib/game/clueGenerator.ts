// ============================================================================
// GENERADOR DE PISTAS MEJORADO - LÓGICA REAL DE DEDUCCIÓN
// ============================================================================

import { PlayerRole } from '@/types/game.types';

/**
 * Tipos de pistas que requieren cruzar información
 */
type ClueType = 
  | 'RELATIONAL'      // Pistas sobre relación entre cables
  | 'NEGATION'        // Pistas que eliminan opciones
  | 'CONDITIONAL'     // Si X entonces Y
  | 'POSITIONAL'      // Basadas en posición
  | 'PROPERTY'        // Basadas en propiedades (color, temperatura)
  | 'SABOTEUR_LIE';   // Pistas falsas pero creíbles

/**
 * Propiedades de cada cable para lógica
 */
const CABLE_PROPERTIES: Record<string, {
  color: string;
  isPrimary: boolean;
  isWarm: boolean;
  position: number;
  adjacent: string[];
}> = {
  red: { 
    color: 'rojo', 
    isPrimary: true, 
    isWarm: true, 
    position: 0,
    adjacent: ['blue']
  },
  blue: { 
    color: 'azul', 
    isPrimary: true, 
    isWarm: false, 
    position: 1,
    adjacent: ['red', 'green']
  },
  green: { 
    color: 'verde', 
    isPrimary: false, 
    isWarm: false, 
    position: 2,
    adjacent: ['blue', 'yellow']
  },
  yellow: { 
    color: 'amarillo', 
    isPrimary: true, 
    isWarm: true, 
    position: 3,
    adjacent: ['green']
  },
};

/**
 * Genera una pista que requiere deducción cruzada
 */
export const generateClue = (
  role: PlayerRole,
  correctOptionId: string,
  allOptionIds: string[]
): string => {
  // Saboteadores reciben pistas falsas pero creíbles
  if (role === 'SABOTEUR') {
    return generateSaboteurClue(correctOptionId, allOptionIds);
  }
  
  // Inocentes reciben pistas que requieren combinar información
  return generateInnocentClue(correctOptionId, allOptionIds);
};

/**
 * Genera pista para inocentes (VERDADERA pero requiere deducción)
 */
const generateInnocentClue = (
  correctId: string,
  allIds: string[]
): string => {
  const correct = CABLE_PROPERTIES[correctId];
  const incorrect = allIds.filter(id => id !== correctId).map(id => CABLE_PROPERTIES[id]);
  
  // Pool de pistas verdaderas (requieren cruzar con otras pistas)
  const clueTemplates: Array<() => string> = [
    // PISTAS RELACIONALES
    () => {
      const otherCable = incorrect[Math.floor(Math.random() * incorrect.length)];
      if (correct.isPrimary && !otherCable.isPrimary) {
        return `Entre ${correct.color} y ${otherCable.color}, el primario es correcto`;
      }
      if (correct.isWarm !== otherCable.isWarm) {
        return `Entre ${correct.color} y ${otherCable.color}, el ${correct.isWarm ? 'cálido' : 'frío'} es seguro`;
      }
      return `El cable ${correct.color} es más seguro que ${otherCable.color}`;
    },
    
    // PISTAS DE NEGACIÓN
    () => {
      const wrongCables = incorrect.slice(0, 2);
      return `El cable correcto NO es ${wrongCables.map(c => c.color).join(' ni ')}`;
    },
    
    // PISTAS POSICIONALES
    () => {
      if (correct.position === 0) return `El cable correcto está en el extremo izquierdo`;
      if (correct.position === 3) return `El cable correcto está en el extremo derecho`;
      if (correct.position === 1 || correct.position === 2) {
        return `El cable correcto NO está en los extremos`;
      }
      return `El cable correcto está en posición ${correct.position + 1}`;
    },
    
    // PISTAS DE ADYACENCIA
    () => {
      const adjacentWrong = incorrect.find(c => correct.adjacent.includes(c.color.toLowerCase()));
      if (adjacentWrong) {
        return `El cable correcto está junto al ${adjacentWrong.color}`;
      }
      return `El cable correcto NO tiene cables fríos a su lado`;
    },
    
    // PISTAS CONDICIONALES
    () => {
      const wrongCable = incorrect[0];
      return `Si ${wrongCable.color} es incorrecto, entonces ${correct.color} es correcto`;
    },
    
    // PISTAS DE PROPIEDADES
    () => {
      if (correct.isPrimary) {
        return `El cable correcto es un color primario`;
      }
      return `El cable correcto NO es primario`;
    },
    
    () => {
      if (correct.isWarm) {
        return `El cable correcto tiene temperatura cálida`;
      }
      return `El cable correcto tiene temperatura fría`;
    },
    
    // PISTAS DE ELIMINACIÓN PARCIAL
    () => {
      const wrongType = incorrect.filter(c => c.isWarm === incorrect[0].isWarm);
      if (wrongType.length >= 2) {
        const temp = wrongType[0].isWarm ? 'cálidos' : 'fríos';
        return `Al menos uno de los cables ${temp} es incorrecto`;
      }
      return `No todos los cables primarios son seguros`;
    },
    
    // PISTAS DE COMBINACIÓN
    () => {
      const countPrimary = allIds.filter(id => CABLE_PROPERTIES[id].isPrimary).length;
      if (correct.isPrimary) {
        return `Hay ${countPrimary} cables primarios. Uno de ellos es correcto`;
      }
      return `De los ${countPrimary} cables primarios, ninguno es correcto`;
    },
  ];
  
  // Seleccionar una pista aleatoria
  const selectedTemplate = clueTemplates[Math.floor(Math.random() * clueTemplates.length)];
  return selectedTemplate();
};

/**
 * Genera pista para saboteadores (FALSA pero creíble)
 */
const generateSaboteurClue = (
  correctId: string,
  allIds: string[]
): string => {
  const correct = CABLE_PROPERTIES[correctId];
  const incorrectIds = allIds.filter(id => id !== correctId);
  const wrongCable = CABLE_PROPERTIES[incorrectIds[Math.floor(Math.random() * incorrectIds.length)]];
  
  // Pistas falsas que suenan verdaderas
  const saboteurClues = [
    // Mentir sobre propiedades
    `El cable correcto es ${!correct.isWarm ? 'cálido' : 'frío'}`,
    
    // Mentir sobre posición
    () => {
      if (correct.position <= 1) return `El cable correcto está en la mitad derecha`;
      return `El cable correcto está en la mitad izquierda`;
    },
    
    // Señalar un cable incorrecto
    `Entre ${correct.color} y ${wrongCable.color}, ${wrongCable.color} es el correcto`,
    
    // Mentira sobre tipo
    `El cable correcto ${correct.isPrimary ? 'NO' : 'SÍ'} es primario`,
    
    // Contradicción sutil
    () => {
      const otherWrong = incorrectIds[1] || incorrectIds[0];
      return `El cable ${otherWrong} es muy probable. Confía en mí`;
    },
    
    // Negación falsa
    `El cable correcto NO es ${correct.color}`,
    
    // Pista ambigua que empuja al error
    `He visto que los cables ${wrongCable.isWarm ? 'cálidos' : 'fríos'} suelen ser correctos`,
    
    // Crear urgencia falsa
    `Rápido, cortad el ${wrongCable.color} antes de que sea tarde`,
  ];
  
  const selectedClue = saboteurClues[Math.floor(Math.random() * saboteurClues.length)];
  return typeof selectedClue === 'function' ? selectedClue() : selectedClue;
};

/**
 * Valida que una pista sea útil (no demasiado obvia)
 */
export const validateClue = (clue: string): boolean => {
  // Pistas demasiado cortas no son útiles
  if (clue.length < 15) return false;
  
  // Pistas que revelan directamente la respuesta
  const obviousPatterns = [
    /el cable (rojo|azul|verde|amarillo) es correcto/i,
    /corta el cable (rojo|azul|verde|amarillo)/i,
    /la respuesta es (rojo|azul|verde|amarillo)/i,
  ];
  
  return !obviousPatterns.some(pattern => pattern.test(clue));
};

/**
 * Genera un set completo de pistas para todos los jugadores
 * Garantiza que las pistas sean complementarias
 */
export const generateClueSet = (
  playerCount: number,
  saboteurCount: number,
  correctId: string,
  allIds: string[]
): string[] => {
  const clues: string[] = [];
  const innocentCount = playerCount - saboteurCount;
  
  // Generar pistas para inocentes
  for (let i = 0; i < innocentCount; i++) {
    let clue: string;
    let attempts = 0;
    
    do {
      clue = generateInnocentClue(correctId, allIds);
      attempts++;
    } while (clues.includes(clue) && attempts < 10);
    
    clues.push(clue);
  }
  
  // Generar pistas para saboteadores
  for (let i = 0; i < saboteurCount; i++) {
    let clue: string;
    let attempts = 0;
    
    do {
      clue = generateSaboteurClue(correctId, allIds);
      attempts++;
    } while (clues.includes(clue) && attempts < 10);
    
    clues.push(clue);
  }
  
  return clues;
};