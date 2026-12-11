import { Link, Navigate } from 'react-router-dom'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { Badge, Button, Icon } from '../components/base'
import type { ProgressStatus } from '../types'

const STATUS_VARIANT: Record<ProgressStatus, 'danger' | 'warning' | 'success'> = {
  locked: 'danger',
  unlocked: 'warning',
  completed: 'success',
}

/**
 * Panel principal del equipo: progreso, puntuacion, letras y siguiente pista.
 */
export function DashboardPage() {
  const { t } = useLanguage()
  const { session, currentTeam, pruebas } = useGame()

  if (!currentTeam) {
    return <Navigate to="/" replace />
  }

  if (session && session.status !== 'active') {
    return (
      <div className="flex flex-col items-center gap-4 pt-16 text-center">
        <Icon name="timer" size={40} className="text-brand-600" />
        <p className="text-brand-300">{t('dashboard.waitingStart')}</p>
      </div>
    )
  }

  const progressByPrueba = new Map(
    currentTeam.progress.map((item) => [item.prueba, item]),
  )

  const nextClue = currentTeam.progress.find(
    (item) => item.status === 'unlocked',
  )

  const letters = currentTeam.progress
    .filter((item) => item.letter)
    .map((item) => item.letter)

  const allCompleted =
    currentTeam.completed_count >= pruebas.length && pruebas.length > 0

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-brand-800 bg-brand-900 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold text-brand-950"
              style={{ backgroundColor: currentTeam.color }}
            >
              {currentTeam.name.replace(/\D/g, '') || '?'}
            </span>
            <div>
              <h1 className="text-xl font-bold text-brand-100">{currentTeam.name}</h1>
              <p className="text-sm text-brand-300">
                {currentTeam.members.map((m) => m.name).join(' · ')}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              localStorage.removeItem('nidhi-current-team')
              window.location.reload()
            }}
          >
            {t('dashboard.logout')}
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-brand-800 p-3 text-center">
            <p className="text-2xl font-extrabold text-gold-400">
              {currentTeam.total_score}
            </p>
            <p className="text-xs text-brand-300">{t('dashboard.score')}</p>
          </div>
          <div className="rounded-xl bg-brand-800 p-3 text-center">
            <p className="text-2xl font-extrabold text-brand-100">
              {currentTeam.progress.filter((p) => p.status === 'completed').length}
              <span className="text-sm text-brand-300">/{pruebas.length}</span>
            </p>
            <p className="text-xs text-brand-300">{t('dashboard.completed')}</p>
          </div>
          <div className="rounded-xl bg-brand-800 p-3 text-center">
            <p className="text-2xl font-extrabold text-gold-400">
              {letters.length}
              <span className="text-sm text-brand-300">/{pruebas.length}</span>
            </p>
            <p className="text-xs text-brand-300">{t('dashboard.letters')}</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-brand-800 bg-brand-900 p-5">
        <h2 className="mb-3 text-xs uppercase tracking-widest text-brand-300">
          {t('dashboard.letters')}
        </h2>
        <div className="grid grid-cols-5 gap-2">
          {pruebas.map((prueba) => {
            const item = progressByPrueba.get(prueba.id)
            const letter = item?.status === 'completed' ? item.letter : ''
            return (
              <span
                key={prueba.id}
                className={
                  letter
                    ? 'flex aspect-square items-center justify-center rounded-xl border border-gold-600/40 bg-brand-800 text-xl font-extrabold text-gold-400'
                    : 'flex aspect-square items-center justify-center rounded-xl border border-brand-700 bg-brand-900 text-xl text-brand-600'
                }
              >
                {letter || '?'}
              </span>
            )
          })}
        </div>
        {allCompleted && (
          <Link to="/final" className="mt-4 block">
            <Button className="w-full" leftIcon={<Icon name="flag" size={18} />}>
              {t('dashboard.finalChallenge')}
            </Button>
          </Link>
        )}
      </section>

      {nextClue && (() => {
        const nextPrueba = pruebas.find((item) => item.id === nextClue.prueba)
        return (
          <section className="rounded-2xl border border-gold-600/40 bg-gold-500/10 p-5">
            <div className="flex items-center gap-2">
              <Icon name="compass" size={18} className="text-gold-400" />
              <h2 className="font-bold text-gold-400">{t('dashboard.nextClue')}</h2>
            </div>
            <p className="mt-2 text-brand-100">{nextClue.prueba_name_es}</p>
            {nextPrueba?.hint_es && (
              <p className="mt-1 text-sm italic text-brand-300">{nextPrueba.hint_es}</p>
            )}
          </section>
        )
      })()}

      <section>
        <h2 className="mb-3 font-bold text-brand-100">{t('dashboard.pruebas')}</h2>
        <div className="flex flex-col gap-2">
          {pruebas.map((prueba) => {
            const progress = progressByPrueba.get(prueba.id)
            const status: ProgressStatus = progress?.status ?? 'locked'
            const isPlayable = status === 'unlocked' || status === 'completed'
            const content = (
              <>
                <div className="flex items-center gap-3">
                  <Icon
                    name={status === 'completed' ? 'check-circle' : status === 'unlocked' ? 'unlock' : 'lock'}
                    size={20}
                    className={
                      status === 'completed'
                        ? 'text-green-400'
                        : status === 'unlocked'
                          ? 'text-gold-400'
                          : 'text-brand-600'
                    }
                  />
                  <div>
                    <p className="font-medium text-brand-100">{prueba.code}</p>
                    <p className="text-sm text-brand-300">{prueba.name_es}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {progress?.score !== undefined && progress.status === 'completed' && (
                    <span className="text-sm font-bold text-gold-400">
                      {progress.score} {t('common.points')}
                    </span>
                  )}
                  <Badge variant={STATUS_VARIANT[status]}>
                    {t(`dashboard.${status}`)}
                  </Badge>
                </div>
              </>
            )

            if (isPlayable) {
              return (
                <Link
                  key={prueba.id}
                  to={`/prueba/${prueba.id}`}
                  className="flex items-center justify-between rounded-xl border border-brand-800 bg-brand-900 px-4 py-3 transition-all hover:border-gold-500"
                >
                  {content}
                </Link>
              )
            }
            return (
              <div
                key={prueba.id}
                className="flex items-center justify-between rounded-xl border border-brand-800 bg-brand-900 px-4 py-3"
              >
                {content}
              </div>
            )
          })}
        </div>
      </section>

      <div className="flex gap-3">
        <Link to="/classification" className="flex-1">
          <Button variant="outline" className="w-full" leftIcon={<Icon name="trophy" size={18} />}>
            {t('dashboard.classification')}
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default DashboardPage
