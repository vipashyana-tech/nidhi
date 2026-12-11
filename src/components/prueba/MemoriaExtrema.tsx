import { useEffect, useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../base'
import { cn, shuffle } from '../../services/utils'

const COLORS = [
  '#e53935',
  '#f4511e',
  '#fb8c00',
  '#fdd835',
  '#43a047',
  '#00897b',
  '#1e88e5',
  '#8e24aa',
]

const MEMORIZE_SECONDS = 15
const PENALTY_SECONDS = 15

type Phase = 'memorize' | 'order' | 'penalty'

interface MemoriaExtremaProps {
  prueba: Prueba;
  onComplete: (retries: number, score?: number) => void;
}

/**
 * PRUEBA 004 - Memoria extrema.
 *
 * Memoriza el orden de ocho esferas de colores durante 15 segundos y despues
 * vuelve a colocarlas en el orden original.
 */
export function MemoriaExtrema({ prueba, onComplete }: MemoriaExtremaProps) {
  const { t } = useLanguage()
  const [original] = useState<number[]>(() => shuffle([0, 1, 2, 3, 4, 5, 6, 7]))
  const [order, setOrder] = useState<number[]>(() => shuffle([0, 1, 2, 3, 4, 5, 6, 7]))
  const [phase, setPhase] = useState<Phase>('memorize')
  const [seconds, setSeconds] = useState(MEMORIZE_SECONDS)
  const [selected, setSelected] = useState<number | null>(null)
  const [retries, setRetries] = useState(0)

  useEffect(() => {
    if (phase === 'order') return
    setSeconds(phase === 'memorize' ? MEMORIZE_SECONDS : PENALTY_SECONDS)
    const timer = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          setPhase('order')
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [phase])

  function availableScore(): number {
    const base = prueba.points_base
    const bonus = retries === 0 ? prueba.points_bonus_first : 0
    const penalty = prueba.points_penalty_retry * retries
    return Math.max(0, Math.min(prueba.points_max, base + bonus - penalty))
  }

  function handleSphereClick(position: number) {
    if (phase !== 'order') return
    if (selected === null) {
      setSelected(position)
    } else if (selected === position) {
      setSelected(null)
    } else {
      setOrder((prev) => {
        const next = [...prev]
        const tmp = next[selected]
        next[selected] = next[position]
        next[position] = tmp
        return next
      })
      setSelected(null)
    }
  }

  function verify() {
    const correct = order.every((value, index) => value === original[index])
    if (correct) {
      onComplete(retries)
    } else {
      setRetries((prev) => prev + 1)
      setSelected(null)
      setPhase('penalty')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {phase === 'memorize' && (
        <div className="rounded-2xl border border-gold-600/40 bg-gold-500/10 p-4 text-center">
          <p className="font-bold text-gold-400">{t('prueba.memoria.memorize')}</p>
          <p className="mt-1 text-3xl font-extrabold text-brand-100">{seconds}s</p>
        </div>
      )}

      {phase === 'penalty' && (
        <div className="rounded-2xl border border-red-600/40 bg-red-900/20 p-4 text-center">
          <p className="font-bold text-red-300">{t('prueba.common.wrong')}</p>
          <p className="mt-1 text-3xl font-extrabold text-brand-100">{seconds}s</p>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {(phase === 'memorize' ? original : order).map((colorIndex, position) => (
          <button
            key={position}
            onClick={() => handleSphereClick(position)}
            disabled={phase !== 'order'}
            className={cn(
              'flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold text-white shadow-soft transition-all',
              selected === position && 'ring-4 ring-gold-400',
              phase === 'order' && 'cursor-pointer',
            )}
            style={{ backgroundColor: COLORS[colorIndex] }}
          >
            {phase === 'memorize' ? position + 1 : ''}
          </button>
        ))}
      </div>

      {phase === 'order' && (
        <p className="text-center text-sm text-brand-300">
          {t('prueba.memoria.order')}
        </p>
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

      <Button onClick={verify} disabled={phase !== 'order'}>
        {t('prueba.memoria.verify')}
      </Button>
    </div>
  )
}

export default MemoriaExtrema
