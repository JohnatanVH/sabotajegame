// ============================================================================
// GENERADOR DE PISTAS MEJORADO - ACERTIJOS Y LÓGICA
// ============================================================================

import { PlayerRole } from '@/types/game.types';

/**
 * Tipo de pista según su naturaleza lógica
 */
type ClueCategory = 
  | 'LOGIC_PUZZLE'      // Acertijo lógico
  | 'PATTERN'           // Patrón o secuencia
  | 'RIDDLE'            // Adivinanza
  | 'CONDITIONAL'       // Condicional (si... entonces...)
  | 'COMPARISON'        // Comparación entre opciones
  | 'METAPHOR'          // Metáfora o pista indirecta
  | 'CONTRADICTION';    // Pista contradictoria

/**
 * Pool de pistas por categoría
 */
const CLUE_TEMPLATES = {
  LOGIC_PUZZLE: [
    'Si el cable correcto no es frío, entonces está entre los cálidos.',
    'Dos cables comparten una propiedad. Solo uno de ellos es la solución.',
    'El cable correcto está exactamente a dos posiciones del azul.',
    'Entre los cables primarios, solo uno es seguro.',
    'La solución no está en los extremos del espectro de colores.',
  ],
  
  PATTERN: [
    'Los cables siguen un patrón RGB. El correcto es el segundo.',
    'De tres cables, el del medio es incorrecto.',
    'El cable correcto está en una posición impar.',
    'La respuesta sigue la secuencia: primario → secundario.',
    'Dos cables tienen la misma temperatura cromática. Uno es correcto.',
  ],
  
  RIDDLE: [
    'No soy el cielo, pero puedo ser profundo. ¿Quién soy?',
    'Ardo sin fuego, pero no destruyo. ¿Cuál soy?',
    'Comparto nombre con la envidia. Soy seguro.',
    'Brillo como el sol, pero no quemo.',
    'Fluyo sin ser agua. Mi nombre lo dice todo.',
  ],
  
  CONDITIONAL: [
    'Si el rojo es incorrecto, entonces el verde es correcto.',
    'Cuando hay amarillo, el azul siempre miente.',
    'Si cortas un cable frío, la bomba explota.',
    'El cable correcto solo funciona si el equipo confía.',
    'Si ves rojo, piensa en lo opuesto.',
  ],
  
  COMPARISON: [
    'Entre rojo y azul, el más frío es seguro.',
    'De dos cables cálidos, elige el menos intenso.',
    'El cable correcto es más oscuro que el amarillo.',
    'Compara primarios: el que está en la bandera francesa es correcto.',
    'Entre tres opciones, la del medio es falsa.',
  ],
  
  METAPHOR: [
    'Donde hay vida, hay esperanza. Busca en la naturaleza.',
    'El fuego engaña. Busca la calma.',
    'La respuesta está en el equilibrio, no en los extremos.',
    'Como el mar en calma, esa es la respuesta.',
    'La sangre alerta, pero no salva.',
  ],
  
  CONTRADICTION: [
    'Uno de los cables cálidos es correcto... o tal vez no.',
    'La información sobre el azul puede ser falsa.',
    'Confía en los fríos, pero con precaución.',
    'El rojo es seguro... según una fuente no verificada.',
    'Evita el verde... a menos que sea la única opción.',
  ],
};

/**
 * Mapeo de colores a propiedades para lógica
 */
const COLOR_PROPERTIES: Record<string, {
  temperature: 'warm' | 'cold';
  primary: boolean;
  position: number;
  associations: string[];
}> = {
  red: { 
    temperature: 'warm', 
    primary: true, 
    position: 0,
    associations: ['fuego', 'sangre', 'peligro', 'pasión']
  },
  blue: { 
    temperature: 'cold', 
    primary: true, 
    position: 1,
    associations: ['agua', 'cielo', 'calma', 'profundidad']
  },
  green: { 
    temperature: 'cold', 
    primary: false, 
    position: 2,
    associations: ['naturaleza', 'vida', 'envidia', 'equilibrio']
  },
  yellow: { 
    temperature: 'warm', 
    primary: true, 
    position: 3,
    associations: ['sol', 'luz', 'energía', 'brillo']
  },
};

/**
 * Genera una pista inteligente según el rol y la respuesta correcta
 */
export const generateClue = (
  role: PlayerRole,
  correctOptionId: string,
  allOptionIds: string[],
  difficultyLevel: number = 0.5
): string => {
  // El saboteador recibe pista especial
  if (role === 'SABOTEUR') {
    return generateSaboteurClue();
  }
  
  // Inocentes reciben pistas variadas
  return generateIntelligentClue(correctOptionId, allOptionIds, difficultyLevel);
};

/**
 * Genera pista del saboteador
 */
const generateSaboteurClue = (): string => {
  const messages = [
    '🎭 SABOTEADOR: No conoces la solución. Observa las dudas del grupo y empuja hacia el error sin exponerte.',
    '🎭 SABOTEADOR: Tu misión es crear desconfianza. Cuestiona las pistas más seguras cuando sea el momento.',
    '🎭 SABOTEADOR: Aparenta duda cuando el grupo esté cerca de acertar. Simula tener información útil.',
  ];
  
  return messages[Math.floor(Math.random() * messages.length)];
};

/**
 * Genera pista inteligente para inocentes
 */
const generateIntelligentClue = (
  correctOptionId: string,
  allOptionIds: string[],
  difficultyLevel: number
): string => {
  const correctProps = COLOR_PROPERTIES[correctOptionId];
  const incorrectOptions = allOptionIds.filter(id => id !== correctOptionId);
  
  // Seleccionar categoría según dificultad
  const categories: ClueCategory[] = difficultyLevel > 0.7
    ? ['RIDDLE', 'METAPHOR', 'CONTRADICTION', 'CONDITIONAL']
    : ['LOGIC_PUZZLE', 'PATTERN', 'COMPARISON', 'CONDITIONAL'];
  
  const category = categories[Math.floor(Math.random() * categories.length)];
  
  // Generar pista según categoría
  switch (category) {
    case 'LOGIC_PUZZLE':
      return generateLogicPuzzle(correctOptionId, correctProps, allOptionIds);
    
    case 'PATTERN':
      return generatePatternClue(correctOptionId, allOptionIds);
    
    case 'RIDDLE':
      return generateRiddle(correctOptionId, correctProps);
    
    case 'CONDITIONAL':
      return generateConditional(correctOptionId, incorrectOptions);
    
    case 'COMPARISON':
      return generateComparison(correctOptionId, incorrectOptions);
    
    case 'METAPHOR':
      return generateMetaphor(correctOptionId, correctProps);
    
    case 'CONTRADICTION':
      return generateContradiction(correctOptionId, allOptionIds);
    
    default:
      return generateLogicPuzzle(correctOptionId, correctProps, allOptionIds);
  }
};

/**
 * Genera pista de lógica
 */
const generateLogicPuzzle = (
  correctId: string,
  props: typeof COLOR_PROPERTIES[string],
  allIds: string[]
): string => {
  const templates = [
    `El cable seguro tiene temperatura ${props.temperature === 'warm' ? 'cálida' : 'fría'}.`,
    `De los ${allIds.length} cables, ${props.primary ? 'uno primario' : 'uno secundario'} es correcto.`,
    `Busca un cable ${props.temperature === 'warm' ? 'cálido' : 'frío'}. Ahí está la respuesta.`,
    `Entre los cables, el que representa "${props.associations[0]}" es seguro.`,
  ];
  
  return templates[Math.floor(Math.random() * templates.length)];
};

/**
 * Genera pista de patrón
 */
const generatePatternClue = (correctId: string, allIds: string[]): string => {
  const position = allIds.indexOf(correctId);
  
  const templates = [
    `El cable correcto está en posición ${position + 1} de ${allIds.length}.`,
    `No es el primero ni el último. ${allIds.length > 3 ? 'Busca en el medio.' : ''}`,
    `De izquierda a derecha, el cable #${position + 1} es seguro.`,
  ];
  
  return templates[Math.floor(Math.random() * templates.length)];
};

/**
 * Genera adivinanza
 */
const generateRiddle = (
  correctId: string,
  props: typeof COLOR_PROPERTIES[string]
): string => {
  const association = props.associations[Math.floor(Math.random() * props.associations.length)];
  
  const riddles: Record<string, string[]> = {
    red: [
      'Ardo sin fuego, señalo peligro, pero hoy no soy la respuesta.',
      'Comparto color con la pasión, pero la calma es lo que necesitas.',
    ],
    blue: [
      'Profundo como el mar, tranquilo como el cielo. Ahí encontrarás paz.',
      'No soy el fuego, soy su opuesto. Búscame.',
    ],
    green: [
      'Donde crece la vida, ahí está la esperanza. Ese soy yo.',
      'Entre lo cálido y lo frío, soy el equilibrio perfecto.',
    ],
    yellow: [
      'Brillo como el astro rey, pero no quemo. Ilumino el camino.',
      'Soy luz pura, energía sin calor. Confía en mí.',
    ],
  };
  
  const options = riddles[correctId] || [`La respuesta está en "${association}".`];
  return options[Math.floor(Math.random() * options.length)];
};

/**
 * Genera pista condicional
 */
const generateConditional = (correctId: string, incorrectIds: string[]): string => {
  const wrongId = incorrectIds[Math.floor(Math.random() * incorrectIds.length)];
  
  const templates = [
    `Si ${wrongId} es correcto, todos perdemos. Busca otra opción.`,
    `El ${correctId} es seguro solo si confías en la lógica.`,
    `Cuando veas ${wrongId}, piensa en lo contrario.`,
  ];
  
  return templates[Math.floor(Math.random() * templates.length)];
};

/**
 * Genera comparación
 */
const generateComparison = (correctId: string, incorrectIds: string[]): string => {
  const compareWith = incorrectIds[0];
  const correctProps = COLOR_PROPERTIES[correctId];
  const compareProps = COLOR_PROPERTIES[compareWith];
  
  if (correctProps.temperature !== compareProps.temperature) {
    return `Entre ${correctId} y ${compareWith}, el ${correctProps.temperature === 'cold' ? 'más frío' : 'más cálido'} es correcto.`;
  }
  
  return `De los cables similares, ${correctId} es el seguro.`;
};

/**
 * Genera metáfora
 */
const generateMetaphor = (
  correctId: string,
  props: typeof COLOR_PROPERTIES[string]
): string => {
  const association = props.associations[0];
  
  const templates = [
    `Donde hay ${association}, hay seguridad.`,
    `La respuesta fluye como ${association}.`,
    `Piensa en ${association}. Ahí está tu cable.`,
  ];
  
  return templates[Math.floor(Math.random() * templates.length)];
};

/**
 * Genera contradicción (pista difícil)
 */
const generateContradiction = (correctId: string, allIds: string[]): string => {
  const wrongId = allIds.find(id => id !== correctId) || allIds[0];
  
  const templates = [
    `El ${wrongId} parece seguro... pero las apariencias engañan.`,
    `Dicen que ${correctId} es peligroso. No siempre hay que creer todo.`,
    `Información no verificada: evita ${correctId}. (¿Confías en esto?)`,
  ];
  
  return templates[Math.floor(Math.random() * templates.length)];
};

/**
 * Valida si una pista está bien formada
 */
export const validateClue = (clue: string): boolean => {
  return clue.length > 10 && clue.length < 300;
};