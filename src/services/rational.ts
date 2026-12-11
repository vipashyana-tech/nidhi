/**
 * Aritmetica racional exacta (fracciones) para evitar errores de redondeo.
 */

/** Fraccion: numerador / denominador (denominador siempre positivo y reducido). */
export interface Fraction {
  n: number;
  d: number;
}

/** Maximo comun divisor (Euclides). */
function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x
}

/** Crea una fraccion reducida a partir de numerador y denominador. */
export function makeFraction(n: number, d = 1): Fraction {
  if (d === 0) throw new Error('Division por cero')
  let num = n
  let den = d
  if (den < 0) {
    num = -num
    den = -den
  }
  const divisor = gcd(num, den)
  return { n: num / divisor, d: den / divisor }
}

/** Suma de fracciones. */
export function add(a: Fraction, b: Fraction): Fraction {
  return makeFraction(a.n * b.d + b.n * a.d, a.d * b.d)
}

/** Resta de fracciones (respeta el orden: a - b). */
export function sub(a: Fraction, b: Fraction): Fraction {
  return makeFraction(a.n * b.d - b.n * a.d, a.d * b.d)
}

/** Multiplicacion de fracciones. */
export function mul(a: Fraction, b: Fraction): Fraction {
  return makeFraction(a.n * b.n, a.d * b.d)
}

/** Division de fracciones (respeta el orden: a / b). Devuelve null si b es cero. */
export function div(a: Fraction, b: Fraction): Fraction | null {
  if (b.n === 0) return null
  return makeFraction(a.n * b.d, a.d * b.n)
}

/** Compara dos fracciones. */
export function equals(a: Fraction, b: Fraction): boolean {
  return a.n === b.n && a.d === b.d
}

/** Convierte una fraccion a texto legible (entero o decimal con 4 decimales). */
export function toDisplay(f: Fraction): string {
  if (f.d === 1) return String(f.n)
  const value = f.n / f.d
  const rounded = Math.round(value * 10000) / 10000
  return String(rounded)
}
