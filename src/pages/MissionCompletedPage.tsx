import { Navigate } from 'react-router-dom'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { Icon } from '../components/base'
import { formatTime } from '../services/utils'

/**
 * Pantalla final de mision completada con el resumen de resultados del equipo.
 */
export function MissionCompletedPage() {
  const { t } = useLanguage()
  const { currentTeam, session } = useGame()

  if (!currentTeam) {
    return <Navigate to="/" replace />
  }

  if (currentTeam.finish_order === null) {
    return <Navigate to="/final" replace />
  }

  const totalSeconds = (() => {
    if (!session?.start_time || !currentTeam.finished_at) return 0
    const start = new Date(session.start_time).getTime()
    const end = new Date(currentTeam.finished_at).getTime()
    return Math.max(0, Math.floor((end - start) / 1000))
  })()

  return (
    <div className="flex flex-col items-center gap-5 pt-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 text-green-400">
        <Icon name="trophy" size={44} />
      </div>
      <h1 className="text-3xl font-extrabold text-gold-400">
        {t('prueba.final.missionCompleted')}
      </h1>

      <div className="w-full max-w-md rounded-2xl border border-brand-800 bg-brand-900 p-5 text-left">
        <div className="mb-3 flex items-center justify-between border-b border-brand-800 pb-3">
          <span className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: currentTeam.color }}
            />
            <span className="font-bold text-brand-100">{currentTeam.name}</span>
          </span>
          <span className="text-sm text-brand-300">
            {t('prueba.final.finishOrder')}{' '}
            <span className="font-bold text-gold-400">#{currentTeam.finish_order}</span>
          </span>
        </div>

        <dl className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-brand-300">{t('prueba.final.members')}</dt>
            <dd className="text-brand-100">
              {currentTeam.members.map((m) => m.name).join(', ')}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brand-300">{t('prueba.final.secretWord')}</dt>
            <dd className="font-bold tracking-widest text-gold-400">
              {currentTeam.secret_word}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brand-300">{t('prueba.final.completedPruebas')}</dt>
            <dd className="text-brand-100">{currentTeam.completed_count}/10</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brand-300">{t('prueba.final.accumulatedScore')}</dt>
            <dd className="text-brand-100">{currentTeam.total_score}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brand-300">{t('prueba.final.finishBonus')}</dt>
            <dd className="text-green-400">+{currentTeam.finish_bonus}</dd>
          </div>
          <div className="flex justify-between border-t border-brand-800 pt-2 text-base">
            <dt className="font-bold text-brand-100">{t('prueba.final.finalScore')}</dt>
            <dd className="font-extrabold text-gold-400">{currentTeam.final_score}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brand-300">{t('prueba.final.totalTime')}</dt>
            <dd className="text-brand-100">{formatTime(totalSeconds)}</dd>
          </div>
        </dl>
      </div>

      <div>
        <p className="text-xs text-brand-300">
          {t('prueba.final.accumulatedScore')}: {currentTeam.total_score} +{' '}
          {t('prueba.final.finishBonus').toLowerCase()}: {currentTeam.finish_bonus}
        </p>
      </div>
    </div>
  )
}

export default MissionCompletedPage
