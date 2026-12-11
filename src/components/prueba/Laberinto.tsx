import { useCallback, useEffect, useRef, useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../base'
import { cn } from '../../services/utils'

const ROWS = 13
const COLS = 17
const MAX_COLLISIONS = 5
const TIME_LIMIT = 60
const COLLISION_PENALTY = 15
const RETRY_PENALTY = 10
const GOAL: [number, number] = [ROWS - 2, COLS - 2]

type Phase = 'intro' | 'playing' | 'failed'

type Direction = 'up' | 'down' | 'left' | 'right'

/** Genera un laberinto perfecto (resoluble) mediante backtracking recursivo. */
function generateMaze(): number[][] {
  const grid = Array.from({ length: ROWS }, () => Array<number>(COLS).fill(1))
  const stack: Array<[number, number]> = [[1, 1]]
  grid[1][1] = 0
  const dirs: Array<[number, number]> = [
    [-2, 0],
    [2, 0],
    [0, -2],
    [0, 2],
  ]
  while (stack.length > 0) {
    const [r, c] = stack[stack.length - 1]
    const options: Array<[number, number, number, number]> = []
    for (const [dr, dc] of dirs) {
      const nr = r + dr
      const nc = c + dc
      if (nr > 0 && nr < ROWS - 1 && nc > 0 && nc < COLS - 1 && grid[nr][nc] === 1) {
        options.push([nr, nc, dr, dc])
      }
    }
    if (options.length === 0) {
      stack.pop()
      continue
    }
    const [nr, nc, dr, dc] = options[Math.floor(Math.random() * options.length)]
    grid[nr][nc] = 0
    grid[r + dr / 2][c + dc / 2] = 0
    stack.push([nr, nc])
  }
  return grid
}

interface LaberintoProps {
  prueba: Prueba;
  onComplete: (retries: number, score?: number) => void;
}

/**
 * PRUEBA 003 - El laberinto imposible.
 *
 * Conduce la bola hasta la meta inclinando el dispositivo o con los controles
 * tactiles, sin superar las 5 colisiones y en un maximo de 60 segundos.
 */
export function Laberinto({ prueba, onComplete }: LaberintoProps) {
  const { t } = useLanguage()
  const [maze] = useState<number[][]>(() => generateMaze())
  const [phase, setPhase] = useState<Phase>('intro')
  const [ball, setBall] = useState<[number, number]>([1, 1])
  const [collisions, setCollisions] = useState(0)
  const [retries, setRetries] = useState(0)
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT)

  const ballRef = useRef(ball)
  const collisionsRef = useRef(0)
  const retriesRef = useRef(0)
  const phaseRef = useRef(phase)
  const lastMoveRef = useRef(0)

  ballRef.current = ball
  collisionsRef.current = collisions
  retriesRef.current = retries
  phaseRef.current = phase

  function resetAttempt() {
    setBall([1, 1])
    ballRef.current = [1, 1]
    setCollisions(0)
    collisionsRef.current = 0
    setTimeLeft(TIME_LIMIT)
    setPhase('playing')
  }

  const fail = useCallback(() => {
    setRetries((prev) => {
      retriesRef.current = prev + 1
      return prev + 1
    })
    setPhase('failed')
  }, [])

  const move = useCallback(
    (direction: Direction) => {
      if (phaseRef.current !== 'playing') return
      const [r, c] = ballRef.current
      let dr = 0
      let dc = 0
      if (direction === 'up') dr = -1
      if (direction === 'down') dr = 1
      if (direction === 'left') dc = -1
      if (direction === 'right') dc = 1

      const nr = r + dr
      const nc = c + dc
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return
      if (maze[nr][nc] === 1) {
        const nextCollisions = collisionsRef.current + 1
        collisionsRef.current = nextCollisions
        setCollisions(nextCollisions)
        if (nextCollisions > MAX_COLLISIONS) {
          fail()
        }
        return
      }
      ballRef.current = [nr, nc]
      setBall([nr, nc])
      if (nr === GOAL[0] && nc === GOAL[1]) {
        const collisionsNow = collisionsRef.current
        const base = prueba.points_base
        const bonus = collisionsNow === 0 ? prueba.points_bonus_first : 0
        const penalty = COLLISION_PENALTY * collisionsNow + RETRY_PENALTY * retriesRef.current
        const finalScore = Math.max(0, Math.min(prueba.points_max, base + bonus - penalty))
        onComplete(retriesRef.current, finalScore)
      }
    },
    [maze, fail, prueba, onComplete],
  )

  // Temporizador de 60 segundos.
  useEffect(() => {
    if (phase !== 'playing') return
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          fail()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [phase, fail])

  // Teclado (modo depuracion en PC).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.repeat) return
      if (event.key === 'ArrowUp') move('up')
      if (event.key === 'ArrowDown') move('down')
      if (event.key === 'ArrowLeft') move('left')
      if (event.key === 'ArrowRight') move('right')
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [move])

  // Sensores de movimiento (inclinacion del dispositivo).
  useEffect(() => {
    function onOrientation(event: DeviceOrientationEvent) {
      const now = Date.now()
      if (now - lastMoveRef.current < 300) return
      const gamma = event.gamma ?? 0
      const beta = event.beta ?? 0
      if (gamma > 15) {
        move('right')
      } else if (gamma < -15) {
        move('left')
      } else if (beta > 15) {
        move('down')
      } else if (beta < -15) {
        move('up')
      } else {
        return
      }
      lastMoveRef.current = now
    }
    window.addEventListener('deviceorientation', onOrientation)
    return () => window.removeEventListener('deviceorientation', onOrientation)
  }, [move])

  const currentScore = Math.max(
    0,
    Math.min(
      prueba.points_max,
      prueba.points_base +
        (collisions === 0 ? prueba.points_bonus_first : 0) -
        COLLISION_PENALTY * collisions -
        RETRY_PENALTY * retries,
    ),
  )

  return (
    <div className="flex flex-col gap-4">
      {phase === 'intro' && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-brand-800 bg-brand-900 p-6 text-center">
          <p className="text-brand-300">{t('prueba.laberinto.instructions')}</p>
          <Button onClick={resetAttempt}>{t('prueba.common.start')}</Button>
        </div>
      )}

      {phase === 'playing' && (
        <>
          <div className="flex items-center justify-between text-sm">
            <span className="text-brand-300">
              {t('prueba.laberinto.collisions')}:{' '}
              <span className="font-bold text-brand-100">
                {collisions}/{MAX_COLLISIONS}
              </span>
            </span>
            <span className="text-brand-300">
              {t('prueba.common.retries')}:{' '}
              <span className="font-bold text-brand-100">{retries}</span>
            </span>
            <span className="font-bold text-gold-400">{timeLeft}s</span>
          </div>

          <div
            className="overflow-hidden rounded-xl border border-brand-700"
            style={{ display: 'grid', gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
          >
            {maze.map((row, r) =>
              row.map((cell, c) => {
                const isBall = r === ball[0] && c === ball[1]
                const isGoal = r === GOAL[0] && c === GOAL[1]
                return (
                  <div
                    key={`${r}-${c}`}
                    className={cn(
                      'aspect-square',
                      cell === 1
                        ? 'bg-brand-950'
                        : isGoal
                          ? 'bg-green-500/40'
                          : 'bg-brand-900',
                      isBall && 'flex items-center justify-center',
                    )}
                  >
                    {isBall && (
                      <span className="h-3/4 w-3/4 rounded-full bg-gold-400 shadow-glow" />
                    )}
                  </div>
                )
              }),
            )}
          </div>

          <div className="mx-auto grid grid-cols-3 gap-2">
            <span />
            <button
              onClick={() => move('up')}
              className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl text-brand-100 active:bg-brand-700"
            >
              ↑
            </button>
            <span />
            <button
              onClick={() => move('left')}
              className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl text-brand-100 active:bg-brand-700"
            >
              ←
            </button>
            <span />
            <button
              onClick={() => move('right')}
              className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl text-brand-100 active:bg-brand-700"
            >
              →
            </button>
            <span />
            <button
              onClick={() => move('down')}
              className="rounded-xl border border-brand-700 bg-brand-800 py-3 text-xl text-brand-100 active:bg-brand-700"
            >
              ↓
            </button>
            <span />
          </div>

          <p className="text-center text-sm text-brand-300">
            {t('prueba.common.availableScore')}:{' '}
            <span className="font-bold text-gold-400">{currentScore}</span>
          </p>
        </>
      )}

      {phase === 'failed' && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-red-600/40 bg-red-900/20 p-6 text-center">
          <p className="font-bold text-red-300">
            {t('prueba.common.wrong')}
          </p>
          <Button onClick={resetAttempt}>{t('prueba.common.reset')}</Button>
        </div>
      )}
    </div>
  )
}

export default Laberinto
