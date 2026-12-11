/**
 * Bancos de ejercicios de las pruebas 006, 009 y 010.
 *
 * Cada equipo recibe un ejercicio distinto (segun su numero) de dificultad
 * equivalente. Todos los ejercicios estan verificados: los de numero objetivo
 * son resolubles y los de caja fuerte y balanza tienen solucion unica.
 */

/** PRUEBA 009 - El numero objetivo. */
export interface NumeroObjetivoExercise {
  numbers: number[];
  target: number;
}

export const NUMERO_OBJETIVO_BANK: NumeroObjetivoExercise[] = [
  { numbers: [3, 5, 7, 8], target: 60 },
  { numbers: [1, 2, 3, 4], target: 24 },
  { numbers: [2, 3, 5, 7], target: 42 },
  { numbers: [2, 4, 6, 8], target: 24 },
]

/** PRUEBA 006 - La caja fuerte. */
export interface CajaFuerteClue {
  guess: string;
  well: number;
  wrong: number;
}

export interface CajaFuerteExercise {
  answer: string;
  clues: CajaFuerteClue[];
}

export const CAJA_FUERTE_BANK: CajaFuerteExercise[] = [
  {
    answer: '042',
    clues: [
      { guess: '682', well: 1, wrong: 0 },
      { guess: '614', well: 0, wrong: 1 },
      { guess: '206', well: 0, wrong: 2 },
      { guess: '738', well: 0, wrong: 0 },
      { guess: '780', well: 0, wrong: 1 },
    ],
  },
  {
    answer: '594',
    clues: [
      { guess: '071', well: 0, wrong: 0 },
      { guess: '614', well: 1, wrong: 0 },
      { guess: '953', well: 0, wrong: 2 },
      { guess: '103', well: 0, wrong: 0 },
      { guess: '413', well: 0, wrong: 1 },
    ],
  },
  {
    answer: '164',
    clues: [
      { guess: '752', well: 0, wrong: 0 },
      { guess: '593', well: 0, wrong: 0 },
      { guess: '412', well: 0, wrong: 2 },
      { guess: '832', well: 0, wrong: 0 },
      { guess: '764', well: 2, wrong: 0 },
    ],
  },
  {
    answer: '835',
    clues: [
      { guess: '039', well: 1, wrong: 0 },
      { guess: '564', well: 0, wrong: 1 },
      { guess: '135', well: 2, wrong: 0 },
      { guess: '376', well: 0, wrong: 1 },
      { guess: '724', well: 0, wrong: 0 },
    ],
  },
]

/** PRUEBA 010 - La balanza misteriosa. */
export type Shape = 'circle' | 'square' | 'triangle'

export interface Balanza {
  left: Array<Shape | number>;
  right: Array<Shape | number>;
}

export interface BalanzaExercise {
  balanzas: Balanza[];
  answer: number;
}

export const BALANZA_BANK: BalanzaExercise[] = [
  {
    balanzas: [
      { left: ['circle', 'circle'], right: ['square', 'square', 'square'] },
      { left: ['square', 'triangle'], right: ['circle'] },
      { left: ['triangle', 'triangle', 'triangle'], right: [6] },
    ],
    answer: 14,
  },
  {
    balanzas: [
      { left: ['circle', 'circle', 'circle'], right: ['square', 'square', 'square', 'square'] },
      { left: ['square', 'triangle'], right: ['circle'] },
      { left: ['triangle', 'triangle'], right: [6] },
    ],
    answer: 39,
  },
  {
    balanzas: [
      { left: ['circle'], right: ['square', 'triangle'] },
      { left: ['square', 'square'], right: ['triangle', 'triangle', 'triangle'] },
      { left: ['triangle', 'triangle', 'triangle', 'triangle'], right: [8] },
    ],
    answer: 11,
  },
  {
    balanzas: [
      { left: ['circle'], right: ['square', 'square'] },
      { left: ['square'], right: ['triangle', 'triangle'] },
      { left: ['triangle', 'triangle', 'triangle'], right: [6] },
    ],
    answer: 16,
  },
]
