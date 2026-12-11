import { useEffect, useRef, useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../base'
import { shuffle } from '../../services/utils'

const COLORS = [
  '#e53935',
  '#1e88e5',
  '#43a047',
  '#fdd835',
  '#fb8c00',
  '#8e24aa',
  '#ec407a',
  '#00acc1',
]

const DURATION_MS = 30000
const VISIBLE_MS = 500
const SPAWN_INTERVAL_MS = 750
const TARGET_COUNT = 12
const TOTAL_SPAWNS = 40
const HIT_POINTS = 15
const ERROR_POINTS = 15
const PERFECT_BONUS = 20

type Phase = 'intro' | 'playing' | 'result'

interface Circle {
  id: number;
  isTarget: boolean;
  x: number;
  y: number;
  spawnedAt: number;
}

interface ReflejosProps {
  prueba: Prueba;
  onComplete: (retries: number, score?: number) => void;
}

/**
 * PRUEBA 001 - Reflejos de competicion.
 *
 * Pulsa unicamente los circulos del color objetivo durante 30 segundos.
 */
export function Reflejos({ prueba, onComplete }: ReflejosProps) {
  const { t } = useLanguage()
  const [phase, setPhase] = useState<Phase>('intro')
  const [targetIndex, setTargetIndex] = useState(() => Math.floor(Math.random() * COLORS.length))
  const [circles, setCircles] = useState<Circle[]>([])
  const [hits, setHits] = useState(0)
  const [errors, setErrors] = useState(0)
  const [missed, setMissed] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [attempts, setAttempts] = useState(0)

  const spawnQueueRef = useRef<boolean[]>([])
  const queueIndexRef = useRef(0)
  const idRef = useRef(0)
  const startRef = useRef(0)
  const lastSpawnRef = useRef(0)
  const circlesRef = useRef<Circle[]>([])

  function startAttempt() {
    const queue = Array<boolean>(TOTAL_SPAWNS).fill(false)
    for (let i = 0; i < TARGET_COUNT; i++) queue[i] = true
    spawnQueueRef.current = shuffle(queue)
    queueIndexRef.current = 0
    idRef.current = 0
    circlesRef.current = []
    setCircles([])
    setHits(0)
    setErrors(0)
    setMissed(0)
    setTimeLeft(30)
    setTargetIndex(Math.floor(Math.random() * COLORS.length))
    startRef.current = Date.now()
    lastSpawnRef.current = 0
    setPhase('playing')
  }

  useEffect(() => {
    if (phase !== 'playing') return

    const tick = window.setInterval(() => {
      const now = Date.now()
      const elapsed = now - startRef.current

      const active = circlesRef.current.filter((c) => now - c.spawnedAt <= VISIBLE_MS)
      const expiredTargets = circlesRef.current.filter(
        (c) => c.isTarget && now - c.spawnedAt > VISIBLE_MS,
      ).length
      circlesRef.current = active
      if (expiredTargets > 0) setMissed((prev) => prev + expiredTargets)

      const canSpawn =
        now - lastSpawnRef.current >= SPAWN_INTERVAL_MS &&
        queueIndexRef.current < spawnQueueRef.current.length
      if (canSpawn) {
        const isTarget = spawnQueueRef.current[queueIndexRef.current]
        queueIndexRef.current += 1
        const circle: Circle = {
          id: idRef.current++,
          isTarget,
          x: 5 + Math.random() * 85,
          y: 10 + Math.random() * 70,
          spawnedAt: now,
        }
        circlesRef.current = [...circlesRef.current, circle]
        lastSpawnRef.current = now
      }

      setCircles([...circlesRef.current])

      const remaining = Math.max(0, (DURATION_MS - elapsed) / 1000)
      setTimeLeft(Math.ceil(remaining))
      if (elapsed >= DURATION_MS) {
        window.clearInterval(tick)
        setPhase('result')
      }
    }, 50)

    return () => window.clearInterval(tick)
  }, [phase])

  function handleCircleTap(circle: Circle) {
    if (phase !== 'playing') return
    circlesRef.current = circlesRef.current.filter((c) => c.id !== circle.id)
    setCircles([...circlesRef.current])
    if (circle.isTarget) {
      setHits((prev) => prev + 1)
    } else {
      setErrors((prev) => prev + 1)
    }
  }

  function score(): number {
    const perfect = hits === TARGET_COUNT && errors === 0
    const raw = hits * HIT_POINTS - errors * ERROR_POINTS + (perfect ? PERFECT_BONUS : 0)
    return Math.max(0, Math.min(prueba.points_max, raw))
  }

  return (
    <div className="flex flex-col gap-4">
      {phase === 'intro' && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-brand-800 bg-brand-900 p-6 text-center">
          <p className="text-sm text-brand-300">{t('prueba.reflejos.targetColor')}</p>
          <span
            className="h-16 w-16 rounded-full shadow-glow"
            style={{ backgroundColor: COLORS[targetIndex] }}
          />
          <Button onClick={startAttempt}>{t('prueba.reflejos.start')}</Button>
        </div>
      )}

      {phase === 'playing' && (
        <>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-brand-300">
              {t('prueba.reflejos.targetColor')}:
              <span
                className="inline-block h-5 w-5 rounded-full"
                style={{ backgroundColor: COLORS[targetIndex] }}
              />
            </span>
            <span className="text-brand-300">
              {t('prueba.reflejos.hits')}:{' '}
              <span className="font-bold text-brand-100">{hits}</span>{' '}
              · {t('prueba.reflejos.errors')}:{' '}
              <span className="font-bold text-brand-100">{errors}</span>{' '}
              · <span className="font-bold text-gold-400">{timeLeft}s</span>
            </span>
          </div>

          <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-brand-800 bg-brand-900">
            {circles.map((circle) => (
              <button
                key={circle.id}
                onClick={() => handleCircleTap(circle)}
                className="absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-soft"
                style={{
                  left: `${circle.x}%`,
                  top: `${circle.y}%`,
                  backgroundColor: COLORS[circle.isTarget ? targetIndex : (circle.id + targetIndex) % COLORS.length],
                }}
                aria-label="circle"
              />
            ))}
          </div>
        </>
      )}

      {phase === 'result' && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-brand-800 bg-brand-900 p-6 text-center">
          <h2 className="text-xl font-bold text-brand-100">{t('prueba.result.score')}</h2>
          <div className="grid w-full grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-brand-800 p-3">
              <p className="text-brand-300">{t('prueba.reflejos.hits')}</p>
              <p className="text-2xl font-bold text-brand-100">{hits}</p>
            </div>
            <div className="rounded-xl bg-brand-800 p-3">
              <p className="text-brand-300">{t('prueba.reflejos.errors')}</p>
              <p className="text-2xl font-bold text-brand-100">{errors}</p>
            </div>
            <div className="rounded-xl bg-brand-800 p-3">
              <p className="text-brand-300">{t('prueba.reflejos.missed')}</p>
              <p className="text-2xl font-bold text-brand-100">{missed}</p>
            </div>
            <div className="rounded-xl bg-brand-800 p-3">
              <p className="text-brand-300">{t('prueba.result.score')}</p>
              <p className="text-2xl font-bold text-gold-400">{score()}</p>
            </div>
          </div>
          <div className="flex w-full gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setAttempts((prev) => prev + 1)
                startAttempt()
              }}
            >
              {t('prueba.reflejos.repeat')}
            </Button>
            <Button className="flex-1" onClick={() => onComplete(attempts, score())}>
              {t('prueba.reflejos.validate')}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reflejos
