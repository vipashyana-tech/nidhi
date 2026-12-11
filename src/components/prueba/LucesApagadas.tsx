import { useState } from 'react'
import type { Prueba } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button } from '../base'
import { cn } from '../../services/utils'

const SIZE = 5
const TOTAL = SIZE * SIZE

interface LucesApagadasProps {
  prueba: Prueba;
  onComplete: (retries: number, score?: number) => void;
}

/** Vecinos ortogonales de una celda en un tablero 5x5. */
function neighbors(index: number): number[] {
  const row = Math.floor(index / SIZE)
  const col = index % SIZE
  const result = [index]
  if (row > 0) result.push(index - SIZE)
  if (row < SIZE - 1) result.push(index + SIZE)
  if (col > 0) result.push(index - 1)
  if (col < SIZE - 1) result.push(index + 1)
  return result
}

/** Aplica un movimiento (toggle) a una celda y sus vecinos. */
function applyMove(cells: boolean[], index: number): boolean[] {
  const next = [...cells]
  for (const n of neighbors(index)) {
    next[n] = !next[n]
  }
  return next
}

/** Genera un tablero resoluble partiendo de todo apagado y aplicando movimientos. */
function generateSolvable(moves = 12): boolean[] {
  let cells = Array<boolean>(TOTAL).fill(false)
  for (let i = 0; i < moves; i++) {
    const randomIndex = Math.floor(Math.random() * TOTAL)
    cells = applyMove(cells, randomIndex)
  }
  return cells
}

/**
 * PRUEBA 007 - Apagar las luces.
 *
 * Tablero 5x5: pulsa una luz para cambiar su estado y el de sus vecinas
 * ortogonales hasta apagar las 25 luces.
 */
export function LucesApagadas({ prueba, onComplete }: LucesApagadasProps) {
  const { t } = useLanguage()
  const [cells, setCells] = useState<boolean[]>(() => generateSolvable())
  const [moves, setMoves] = useState(0)
  const [restarts, setRestarts] = useState(0)
  const [confirmReset, setConfirmReset] = useState(false)

  const litCount = cells.filter(Boolean).length

  function availableScore(): number {
    const base = prueba.points_base
    const bonus = restarts === 0 ? prueba.points_bonus_first : 0
    const penalty = prueba.points_penalty_retry * restarts
    return Math.max(0, Math.min(prueba.points_max, base + bonus - penalty))
  }

  function handleClick(index: number) {
    const next = applyMove(cells, index)
    setCells(next)
    setMoves((prev) => prev + 1)
    if (next.every((light) => !light)) {
      onComplete(restarts)
    }
  }

  function handleReset() {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    setCells(generateSolvable())
    setMoves(0)
    setRestarts((prev) => prev + 1)
    setConfirmReset(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-brand-300">
          {t('prueba.luces.lightsOn')}:{' '}
          <span className="font-bold text-brand-100">{litCount}</span>
        </span>
        <span className="text-brand-300">
          {t('prueba.luces.moves')}:{' '}
          <span className="font-bold text-brand-100">{moves}</span>
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {cells.map((light, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={cn(
              'aspect-square rounded-xl border-2 transition-all',
              light
                ? 'border-gold-400 bg-gold-400 shadow-glow'
                : 'border-brand-700 bg-brand-800 hover:border-gold-500',
            )}
            aria-label={`light-${index}`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-brand-300">
          {t('prueba.luces.restarts')}:{' '}
          <span className="font-bold text-brand-100">{restarts}</span>
        </span>
        <span className="text-brand-300">
          {t('prueba.common.availableScore')}:{' '}
          <span className="font-bold text-gold-400">{availableScore()}</span>
        </span>
      </div>

      {confirmReset && (
        <p className="rounded-xl bg-red-900/40 px-3 py-2 text-sm text-red-200">
          {t('prueba.luces.resetConfirm')}
        </p>
      )}

      <Button variant={confirmReset ? 'danger' : 'outline'} onClick={handleReset}>
        {t('prueba.common.reset')}
      </Button>
    </div>
  )
}

export default LucesApagadas
