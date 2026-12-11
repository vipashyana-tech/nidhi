import { useEffect, useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../base'
import type { CajaFuerteExercise } from '../../config/exercises'

/** Describe una pista a partir de sus conteos (bien/mal colocados). */
function describeClue(well: number, wrong: number): string {
  if (well === 0 && wrong === 0) return 'ninguno correcto'
  const parts: string[] = []
  if (well > 0) parts.push(`${well} bien colocado${well > 1 ? 's' : ''}`)
  if (wrong > 0) parts.push(`${wrong} mal colocado${wrong > 1 ? 's' : ''}`)
  return parts.join(' y ')
}

interface CajaFuerteProps {
  prueba: Prueba;
  exercise: CajaFuerteExercise;
  onComplete: (retries: number, score?: number) => void;
}

/**
 * PRUEBA 006 - La caja fuerte.
 *
 * Deduce la combinacion de tres cifras usando las cinco pistas.
 */
export function CajaFuerte({ prueba, exercise, onComplete }: CajaFuerteProps) {
  const { t } = useLanguage()
  const [input, setInput] = useState('')
  const [retries, setRetries] = useState(0)
  const [penalty, setPenalty] = useState(0)
  const [error, setError] = useState(false)

  const locked = penalty > 0
  const isPenalizing = penalty > 0

  useEffect(() => {
    if (!isPenalizing) return
    const timer = window.setInterval(() => {
      setPenalty((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isPenalizing])

  function availableScore(): number {
    const base = prueba.points_base
    const bonus = retries === 0 ? prueba.points_bonus_first : 0
    const penaltyPoints = prueba.points_penalty_retry * retries
    return Math.max(0, Math.min(prueba.points_max, base + bonus - penaltyPoints))
  }

  function pressDigit(digit: string) {
    if (locked) return
    if (input.length >= 3) return
    setInput((prev) => prev + digit)
  }

  function check() {
    if (locked || input.length !== 3) return
    if (input === exercise.answer) {
      onComplete(retries)
    } else {
      setRetries((prev) => prev + 1)
      setInput('')
      setError(true)
      setPenalty(15)
      setTimeout(() => setError(false), 1500)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-brand-800 bg-brand-900 p-4">
        <p className="mb-2 text-xs uppercase tracking-widest text-brand-300">
          {t('prueba.cajaFuerte.clues')}
        </p>
        <ul className="flex flex-col gap-1.5">
          {exercise.clues.map((clue, index) => (
            <li key={index} className="text-sm text-brand-100">
              <span className="mr-1 font-bold text-gold-400">{index + 1}.</span>
              <span className="font-mono">{clue.guess}</span>
              <span className="text-brand-300"> → {describeClue(clue.well, clue.wrong)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center">
        <p className="text-xs text-brand-300">{t('prueba.cajaFuerte.enterCode')}</p>
        <div className="mx-auto mt-2 flex w-full max-w-xs justify-center gap-3">
          {[0, 1, 2].map((slot) => (
            <div
              key={slot}
              className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-gold-600/40 bg-brand-800 text-2xl font-extrabold text-gold-400"
            >
              {input[slot] ?? ''}
            </div>
          ))}
        </div>
      </div>

      {locked && (
        <p className="text-center text-sm text-red-300">
          {t('prueba.common.wrong')} · {penalty}s
        </p>
      )}
      {error && !locked && (
        <p className="text-center text-sm text-red-300">{t('prueba.common.wrong')}</p>
      )}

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

      <div className="grid grid-cols-3 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
          <button
            key={digit}
            onClick={() => pressDigit(digit)}
            disabled={locked}
            className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-100 hover:border-gold-500 disabled:opacity-40"
          >
            {digit}
          </button>
        ))}
        <button
          onClick={() => setInput('')}
          disabled={locked}
          className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-300 disabled:opacity-40"
        >
          C
        </button>
        <button
          onClick={() => pressDigit('0')}
          disabled={locked}
          className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-100 hover:border-gold-500 disabled:opacity-40"
        >
          0
        </button>
        <button
          onClick={() => setInput((prev) => prev.slice(0, -1))}
          disabled={locked}
          className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl font-bold text-brand-300 disabled:opacity-40"
        >
          ⌫
        </button>
      </div>

      <Button onClick={check} disabled={locked || input.length !== 3}>
        {t('prueba.cajaFuerte.open')}
      </Button>
    </div>
  )
}

export default CajaFuerte
