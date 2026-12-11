import { useState } from 'react'
import type { Team, TeamProgress } from '../../types'
import { useLanguage } from '../../contexts/LanguageContext'
import { saveRecording } from '../../services/nidhi'
import { Button } from '../base'

const MAX_RUNS = 8
const RUN_POINTS = 25

interface ConexionRecording {
  runs?: boolean[];
  participation?: number[];
}

interface ConexionPanelProps {
  team: Team;
  progress: TeamProgress;
  onValidate: (score: number) => void;
}

/**
 * Panel de registro del juez para la PRUEBA 008 - Conexion total.
 *
 * Registra los 8 recorridos (valido/fallido) y la participacion individual de
 * cada integrante. La validacion solo se habilita al completar los 8 recorridos
 * y cuando todos los integrantes han participado al menos una vez.
 */
export function ConexionPanel({ team, progress, onValidate }: ConexionPanelProps) {
  const { t } = useLanguage()
  const [runs, setRuns] = useState<boolean[]>(() => {
    const rec = progress.recording as ConexionRecording
    return Array.isArray(rec?.runs) ? rec.runs : []
  })
  const [participation, setParticipation] = useState<Set<number>>(() => {
    const rec = progress.recording as ConexionRecording
    return new Set(Array.isArray(rec?.participation) ? rec.participation : [])
  })

  const isCompleted = progress.status === 'completed'
  const validCount = runs.filter(Boolean).length
  const score = validCount * RUN_POINTS
  const allParticipated =
    team.members.length > 0 && team.members.every((member) => participation.has(member.id))
  const canValidate = runs.length === MAX_RUNS && allParticipated && !isCompleted

  function persist(nextRuns: boolean[], nextParticipation: Set<number>) {
    setRuns(nextRuns)
    setParticipation(nextParticipation)
    void saveRecording(progress.id, {
      runs: nextRuns,
      participation: [...nextParticipation],
    })
  }

  function recordRun(valid: boolean) {
    if (isCompleted || runs.length >= MAX_RUNS) return
    persist([...runs, valid], participation)
  }

  function undo() {
    persist(runs.slice(0, -1), participation)
  }

  function toggleParticipation(memberId: number) {
    const next = new Set(participation)
    if (next.has(memberId)) {
      next.delete(memberId)
    } else {
      next.add(memberId)
    }
    persist(runs, next)
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-brand-800 bg-brand-900 p-4">
      <div className="flex items-center justify-between">
        <span className="font-bold text-brand-100">{team.name}</span>
        <span className="text-sm text-brand-300">
          {t('judge.runs')}:{' '}
          <span className="font-bold text-brand-100">
            {runs.length}/{MAX_RUNS}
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
            <Button onClick={() => recordRun(true)} disabled={runs.length >= MAX_RUNS}>
              {t('judge.validRun')}
            </Button>
            <Button variant="danger" onClick={() => recordRun(false)} disabled={runs.length >= MAX_RUNS}>
              {t('judge.failedRun')}
            </Button>
          </div>

          {runs.length > 0 && (
            <div>
              <div className="flex flex-wrap gap-1.5">
                {runs.map((valid, index) => (
                  <span
                    key={index}
                    className={
                      valid
                        ? 'flex h-8 items-center justify-center rounded-lg bg-green-900 px-2 text-sm font-bold text-green-200'
                        : 'flex h-8 items-center justify-center rounded-lg bg-red-900 px-2 text-sm font-bold text-red-200'
                    }
                  >
                    {valid ? '+25' : '0'}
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

          <div>
            <p className="mb-2 text-xs uppercase tracking-widest text-brand-300">
              {t('judge.participation')}
            </p>
            <div className="flex flex-col gap-1.5">
              {team.members.map((member) => (
                <label
                  key={member.id}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-brand-700 px-3 py-2"
                >
                  <input
                    type="checkbox"
                    checked={participation.has(member.id)}
                    onChange={() => toggleParticipation(member.id)}
                    className="h-4 w-4 accent-gold-500"
                  />
                  <span className="text-sm text-brand-100">{member.name}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-brand-300">
              {allParticipated
                ? t('judge.allParticipated')
                : t('judge.participation')}
            </p>
          </div>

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

export default ConexionPanel
