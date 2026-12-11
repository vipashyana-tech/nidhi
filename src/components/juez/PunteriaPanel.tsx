import { useState } from 'react'
import type { Team, TeamProgress } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { saveRecording } from '../../services/nidhi'
import { Button } from '../base'

const MAX_THROWS = 10

interface PunteriaRecording {
  throws?: number[];
}

interface PunteriaPanelProps {
  team: Team;
  progress: TeamProgress;
  onValidate: (score: number) => void;
}

/**
 * Panel de registro del juez para la PRUEBA 002 - Punteria de elite.
 *
 * Registra el resultado de cada uno de los 10 lanzamientos y calcula la
 * puntuacion automaticamente. La validacion solo se habilita al completar
 * los 10 lanzamientos.
 */
export function PunteriaPanel({ team, progress, onValidate }: PunteriaPanelProps) {
  const { t } = useLanguage()
  const [throws, setThrows] = useState<number[]>(() => {
    const rec = progress.recording as PunteriaRecording
    return Array.isArray(rec?.throws) ? rec.throws : []
  })

  const isCompleted = progress.status === 'completed'
  const score = throws.reduce((sum, value) => sum + value, 0)
  const canValidate = throws.length === MAX_THROWS && !isCompleted

  function persist(nextThrows: number[]) {
    setThrows(nextThrows)
    void saveRecording(progress.id, { throws: nextThrows })
  }

  function recordThrow(value: number) {
    if (isCompleted || throws.length >= MAX_THROWS) return
    persist([...throws, value])
  }

  function undo() {
    persist(throws.slice(0, -1))
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-brand-800 bg-brand-900 p-4">
      <div className="flex items-center justify-between">
        <span className="font-bold text-brand-100">{team.name}</span>
        <span className="text-sm text-brand-300">
          {t('judge.throws')}:{' '}
          <span className="font-bold text-brand-100">
            {throws.length}/{MAX_THROWS}
          </span>
        </span>
      </div>

      {isCompleted && (
        <p className="rounded-xl bg-green-900/40 px-3 py-2 text-sm text-green-200">
          {t('judge.completedAlready')} · {progress.score} pts
        </p>
      )}

      {!isCompleted && (
        <>
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={() => recordThrow(20)} disabled={throws.length >= MAX_THROWS}>
              {t('judge.throw20')}
            </Button>
            <Button onClick={() => recordThrow(12)} disabled={throws.length >= MAX_THROWS}>
              {t('judge.throw12')}
            </Button>
            <Button onClick={() => recordThrow(5)} disabled={throws.length >= MAX_THROWS}>
              {t('judge.throw5')}
            </Button>
            <Button variant="danger" onClick={() => recordThrow(0)} disabled={throws.length >= MAX_THROWS}>
              {t('judge.throw0')}
            </Button>
          </div>

          {throws.length > 0 && (
            <div>
              <div className="flex flex-wrap gap-1.5">
                {throws.map((value, index) => (
                  <span
                    key={index}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-800 text-sm font-bold text-brand-100"
                  >
                    {value}
                  </span>
                ))}
              </div>
              <button
                onClick={undo}
                className="mt-2 text-sm text-brand-300 hover:text-brand-100"
              >
                {t('judge.undo')}
              </button>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-sm text-brand-300">
              {t('prueba.result.score')}:{' '}
              <span className="text-lg font-extrabold text-gold-400">{score}</span>
            </span>
            <Button onClick={() => onValidate(score)} disabled={!canValidate}>
              {t('judge.validateDefinitive')}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

export default PunteriaPanel
