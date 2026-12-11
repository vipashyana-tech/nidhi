import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { Button, Icon } from '../components/base'
import QrScanner from '../components/qr/QrScanner'
import type { Team } from '../types'

/**
 * Pantalla de acceso: identificacion del equipo mediante QR.
 */
export function HomePage() {
  const { t } = useLanguage()
  const { teams, currentTeam, setCurrentTeamId } = useGame()
  const navigate = useNavigate()
  const [scanning, setScanning] = useState(false)

  function selectTeam(team: Team) {
    setCurrentTeamId(team.id)
    navigate(team.registered ? '/dashboard' : '/register')
  }

  function handleDetected(value: string) {
    const team = teams.find((item) => item.qr_token === value)
    setScanning(false)
    if (team) {
      selectTeam(team)
    } else {
      alert(t('home.teamNotFound'))
    }
  }

  return (
    <div className="flex flex-col items-center pt-8 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gold-500 text-brand-950 shadow-glow">
        <Icon name="compass" size={52} />
      </div>
      <h1 className="text-4xl font-extrabold tracking-wide text-gold-400">
        {t('app.name')}
      </h1>
      <p className="mt-1 text-sm uppercase tracking-[0.3em] text-brand-300">
        {t('app.subtitle')}
      </p>
      <p className="mt-4 text-base italic text-brand-200">{t('app.slogan')}</p>

      <Button
        size="lg"
        className="mt-8 w-full max-w-xs"
        leftIcon={<Icon name="qr" size={20} />}
        onClick={() => setScanning(true)}
      >
        {t('home.scanQr')}
      </Button>

      {currentTeam && (
        <Button
          variant="outline"
          className="mt-3 w-full max-w-xs"
          leftIcon={<Icon name="users" size={20} />}
          onClick={() => navigate(currentTeam.registered ? '/dashboard' : '/register')}
        >
          {currentTeam.name}
        </Button>
      )}

      <div className="mt-10 w-full max-w-xs border-t border-brand-800 pt-5">
        <div className="flex justify-center gap-6 text-sm">
          <Link
            to="/admin"
            className="flex items-center gap-1.5 text-brand-400 transition-colors hover:text-gold-400"
          >
            <Icon name="flag" size={16} />
            {t('admin.title')}
          </Link>
          <Link
            to="/judge"
            className="flex items-center gap-1.5 text-brand-400 transition-colors hover:text-gold-400"
          >
            <Icon name="users" size={16} />
            {t('judge.title')}
          </Link>
        </div>
      </div>

      {scanning && (
        <QrScanner
          onDetected={handleDetected}
          onClose={() => setScanning(false)}
        />
      )}
    </div>
  )
}

export default HomePage
