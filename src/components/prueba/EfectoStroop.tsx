import { useEffect, useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { shuffle } from '../../services/utils'

const COLORS = [
  '#e53935',
  '#1e88e5',
  '#43a047',
  '#fdd835',
  '#fb8c00',
  '#8e24aa',
  '#ec407a',
  '#424242',
]

const NAMES = [
  'ROJO',
  'AZUL',
  'VERDE',
  'AMARILLO',
  'NARANJA',
  'MORADO',
  'ROSA',
  'NEGRO',
]

const TIME_LIMIT = 2
const PENALTY = 15
const REQUIRED = 3

interface Option {
  bg: number;
  text: number;
}

interface Question {
  target: number;
  options: Option[];
}

function newQuestion(): Question {
  const target = Math.floor(Math.random() * COLORS.length)
  const backgrounds = shuffle([0, 1, 2, 3, 4, 5, 6, 7])
  const options: Option[] = backgrounds.map((bg) => ({
    bg,
    text: Math.floor(Math.random() * COLORS.length),
  }))
  return { target, options }
}

interface EfectoStroopProps {
  prueba: Prueba;
  onComplete: (retries: number, score?: number) => void;
}

/**
 * PRUEBA 005 - El efecto Stroop.
 *
 * Selecciona la opcion cuyo color de fondo coincide con la palabra objetivo,
 * ignorando el texto escrito dentro de cada opcion. Tres aciertos consecutivos.
 */
export function EfectoStroop({ prueba, onComplete }: EfectoStroopProps) {
  const { t } = useLanguage()
  const [question, setQuestion] = useState<Question>(() => newQuestion())
  const [consecutive, setConsecutive] = useState(0)
  const [retries, setRetries] = useState(0)
  const [phase, setPhase] = useState<'question' | 'penalty'>('question')
  const [seconds, setSeconds] = useState(TIME_LIMIT)

  useEffect(() => {
    if (phase === 'penalty') {
      setSeconds(PENALTY)
      const timer = window.setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            window.clearInterval(timer)
            setPhase('question')
            setQuestion(newQuestion())
            return 0
          }
          return s - 1
        })
      }, 1000)
      return () => window.clearInterval(timer)
    }

    setSeconds(TIME_LIMIT)
    const timer = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          window.clearInterval(timer)
          setConsecutive(0)
          setRetries((r) => r + 1)
          setPhase('penalty')
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [phase, question])

  function availableScore(): number {
    const base = prueba.points_base
    const bonus = retries === 0 ? prueba.points_bonus_first : 0
    const penalty = prueba.points_penalty_retry * retries
    return Math.max(0, Math.min(prueba.points_max, base + bonus - penalty))
  }

  function handleSelect(option: Option) {
    if (phase !== 'question') return
    if (option.bg === question.target) {
      const next = consecutive + 1
      if (next >= REQUIRED) {
        onComplete(retries)
      } else {
        setConsecutive(next)
        setQuestion(newQuestion())
      }
    } else {
      setConsecutive(0)
      setRetries((r) => r + 1)
      setPhase('penalty')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-2xl border border-gold-600/40 bg-gold-500/10 p-4 text-center">
        <p className="text-4xl font-extrabold tracking-widest text-gold-400">
          {NAMES[question.target]}
        </p>
        {phase === 'question' && (
          <p className="mt-2 text-sm text-brand-300">{seconds}s</p>
        )}
        {phase === 'penalty' && (
          <p className="mt-2 text-sm text-red-300">{seconds}s</p>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(option)}
            disabled={phase !== 'question'}
            className="flex aspect-square flex-col items-center justify-center rounded-xl p-1 text-center transition-all disabled:opacity-60"
            style={{ backgroundColor: COLORS[option.bg] }}
          >
            <span className="text-xs font-bold text-white drop-shadow">
              {NAMES[option.text]}
            </span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-brand-300">
          {t('prueba.stroop.consecutive')}:{' '}
          <span className="font-bold text-brand-100">{consecutive}/{REQUIRED}</span>
        </span>
        <span className="text-brand-300">
          {t('prueba.common.retries')}:{' '}
          <span className="font-bold text-brand-100">{retries}</span>
        </span>
      </div>

      <span className="text-center text-sm text-brand-300">
        {t('prueba.common.availableScore')}:{' '}
        <span className="font-bold text-gold-400">{availableScore()}</span>
      </span>
    </div>
  )
}

export default EfectoStroop
