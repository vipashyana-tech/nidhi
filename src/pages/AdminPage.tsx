import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { resetSession, updateSession } from '../services/nidhi'
import { Button, Icon } from '../components/base'
import PasswordGate from '../components/auth/PasswordGate'
import type { GameSession } from '../types'

/**
 * Panel de administracion: registro secuencial de equipos y control de la partida.
 */
function AdminContent() {
  const { t } = useLanguage()
  const { session, teams, refresh } = useGame()
  const [working, setWorking] = useState(false)

  async function changeStatus(status: 'active' | 'finished') {
    if (!session) return
    setWorking(true)
    try {
      const payload: Partial<GameSession> = { status }
      if (status === 'active') {
        payload.start_time = new Date().toISOString()
      }
      await updateSession(session.id, payload)
      await refresh()
    } finally {
      setWorking(false)
    }
  }

  async function resetCompetition() {
    if (!session) return
    setWorking(true)
    try {
      await resetSession(session.id)
      await refresh()
    } finally {
      setWorking(false)
    }
  }

  if (!session) {
    return <p className="text-brand-300">{t('common.loading')}</p>
  }

  const pendingTeams = teams.filter((team) => !team.registered)
  const registeredCount = teams.length - pendingTeams.length
  const currentTeam = pendingTeams[0] ?? null

  if (session.status === 'active') {
    return (
      <div className="flex flex-col items-center gap-6 pt-8 text-center">
        <h1 className="text-2xl font-extrabold text-gold-400">{t('admin.title')}</h1>
        <p className="text-brand-100">{t('admin.inProgress')}</p>
        <Button
          variant="danger"
          size="lg"
          loading={working}
          onClick={() => changeStatus('finished')}
        >
          {t('admin.finishGame')}
        </Button>
      </div>
    )
  }

  if (session.status === 'finished') {
    const sorted = [...teams].sort((a, b) => b.final_score - a.final_score)
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-center text-2xl font-extrabold text-gold-400">
          {t('admin.title')}
        </h1>
        <h2 className="text-center font-bold text-brand-100">
          {t('classification.title')}
        </h2>
        <div className="flex flex-col gap-2">
          {sorted.map((team, index) => (
            <div
              key={team.id}
              className="flex items-center justify-between rounded-xl border border-brand-800 bg-brand-900 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 text-center text-lg font-extrabold text-gold-400">
                  {index + 1}
                </span>
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: team.color }}
                />
                <span className="font-semibold text-brand-100">{team.name}</span>
              </div>
              <span className="font-bold text-gold-400">
                {team.final_score} {t('common.points')}
              </span>
            </div>
          ))}
        </div>

        <Button
          variant="outline"
          size="lg"
          loading={working}
          leftIcon={<Icon name="refresh" size={18} />}
          onClick={resetCompetition}
        >
          {t('admin.newGame')}
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <h1 className="text-2xl font-extrabold text-gold-400">{t('admin.title')}</h1>

      <p className="text-brand-300">
        {t('admin.registeredCount', { count: registeredCount, total: teams.length })}
      </p>

      {currentTeam ? (
        <div className="flex flex-col items-center gap-3">
          <span
            className="rounded-full px-4 py-1 font-bold text-brand-950"
            style={{ backgroundColor: currentTeam.color }}
          >
            {currentTeam.name}
          </span>
          <div className="rounded-2xl bg-white p-4 shadow-glow">
            <QRCodeSVG value={currentTeam.qr_token} size={220} />
          </div>
          <p className="max-w-xs text-sm text-brand-300">{t('admin.scanHint')}</p>
        </div>
      ) : (
        <p className="text-brand-100">{t('admin.allRegistered')}</p>
      )}

      <Button
        size="lg"
        loading={working}
        disabled={registeredCount === 0}
        leftIcon={<Icon name="flag" size={18} />}
        onClick={() => changeStatus('active')}
      >
        {t('admin.startGame')}
      </Button>
    </div>
  )
}

export function AdminPage() {
  const { t } = useLanguage()
  return (
    <PasswordGate roles={['admin']} title={t('admin.title')}>
      <AdminContent />
    </PasswordGate>
  )
}

export default AdminPage
