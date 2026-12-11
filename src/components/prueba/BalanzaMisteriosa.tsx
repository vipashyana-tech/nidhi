import { useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../base'
import type { Balanza, BalanzaExercise, Shape as ShapeKind } from '../../config/exercises'

interface BalanzaMisteriosaProps {
  prueba: Prueba;
  exercise: BalanzaExercise;
  onComplete: (retries: number, score?: number) => void;
}

/** Dibuja una figura geometrica con su color. */
function Shape({ kind }: { kind: ShapeKind }) {
  if (kind === 'circle') {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26">
        <circle cx="13" cy="13" r="10" fill="#e53935" />
      </svg>
    )
  }
  if (kind === 'square') {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26">
        <rect x="4" y="4" width="18" height="18" rx="2" fill="#1e88e5" />
      </svg>
    )
  }
  return (
    <svg width="26" height="26" viewBox="0 0 26 26">
      <polygon points="13,3 24,22 2,22" fill="#43a047" />
    </svg>
  )
}

/** Dibuja un termino de una balanza (figura o numero). */
function TermView({ term }: { term: ShapeKind | number }) {
  if (typeof term === 'number') {
    return <span className="text-lg font-bold text-brand-100">{term}</span>
  }
  return <Shape kind={term} />
}

/** Dibuja una balanza (lado izquierdo = lado derecho). */
function BalanceRow({ balanza }: { balanza: Balanza }) {
  return (
    <div className="flex items-center justify-center gap-2">
      {balanza.left.map((term, i) => (
        <span key={`l${i}`} className="flex items-center gap-2">
          {i > 0 && <span className="text-brand-300">+</span>}
          <TermView term={term} />
        </span>
      ))}
      <span className="mx-1 text-brand-300">=</span>
      {balanza.right.map((term, i) => (
        <span key={`r${i}`} className="flex items-center gap-2">
          {i > 0 && <span className="text-brand-300">+</span>}
          <TermView term={term} />
        </span>
      ))}
    </div>
  )
}

/**
 * PRUEBA 010 - La balanza misteriosa.
 *
 * Deduce el valor de cada figura y resuelve la operacion final.
 * Respuesta del ejercicio establecido: 14 (circulo 6, cuadrado 4, triangulo 2).
 */
export function BalanzaMisteriosa({ prueba, exercise, onComplete }: BalanzaMisteriosaProps) {
  const { t } = useLanguage()
  const [input, setInput] = useState('')
  const [retries, setRetries] = useState(0)
  const [error, setError] = useState(false)

  function availableScore(): number {
    const base = prueba.points_base
    const bonus = retries === 0 ? prueba.points_bonus_first : 0
    const penalty = prueba.points_penalty_retry * retries
    return Math.max(0, Math.min(prueba.points_max, base + bonus - penalty))
  }

  function pressDigit(digit: string) {
    if (input.length >= 3) return
    setInput((prev) => prev + digit)
  }

  function check() {
    if (input === '') return
    if (parseInt(input, 10) === exercise.answer) {
      onComplete(retries)
    } else {
      setRetries((prev) => prev + 1)
      setInput('')
      setError(true)
      setTimeout(() => setError(false), 1500)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-brand-800 bg-brand-900 p-4">
        <p className="mb-3 text-xs uppercase tracking-widest text-brand-300">
          {t('prueba.balanza.scales')}
        </p>
        <div className="flex flex-col gap-3">
          {exercise.balanzas.map((balanza, index) => (
            <BalanceRow key={index} balanza={balanza} />
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gold-600/40 bg-gold-500/10 p-4 text-center">
        <p className="text-sm uppercase tracking-widest text-brand-300">
          {t('prueba.balanza.finalOperation')}
        </p>
        <div className="mt-2 flex items-center justify-center gap-2">
          <Shape kind="circle" />
          <span className="text-brand-100">+</span>
          <Shape kind="square" />
          <span className="text-brand-100">×</span>
          <Shape kind="triangle" />
          <span className="text-brand-100">= ?</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-brand-300">
          {t('prueba.common.retries')}:{' '}
          <span className="font-bold text-brand-100">{retries}</span>
        </span>
        <span className="text-brand-300">
          {t('prueba.common.availableScore')}:{' '}
          <span className="font-bold text-gold-400">{availableScore()}</span>
        </span>
      </div>

      <div className="text-center">
        <p className="text-3xl font-extrabold tracking-widest text-gold-400">
          {input || '—'}
        </p>
        {error && (
          <p className="mt-1 text-sm text-red-300">{t('prueba.common.wrong')}</p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
          <button
            key={digit}
            onClick={() => pressDigit(digit)}
            className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-100 hover:border-gold-500"
          >
            {digit}
          </button>
        ))}
        <button
          onClick={() => setInput('')}
          className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-300"
        >
          C
        </button>
        <button
          onClick={() => pressDigit('0')}
          className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-100 hover:border-gold-500"
        >
          0
        </button>
        <button
          onClick={() => setInput((prev) => prev.slice(0, -1))}
          className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-300"
        >
          ⌫
        </button>
      </div>

      <Button onClick={check} disabled={input === ''}>
        {t('prueba.common.check')}
      </Button>
    </div>
  )
}

export default BalanzaMisteriosa
