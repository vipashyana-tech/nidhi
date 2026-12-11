import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { completeProgress } from '../services/nidhi'
import { Badge, Button, Icon } from '../components/base'
import NumeroObjetivo from '../components/prueba/NumeroObjetivo'
import Reflejos from '../components/prueba/Reflejos'
import Laberinto from '../components/prueba/Laberinto'
import MemoriaExtrema from '../components/prueba/MemoriaExtrema'
import EfectoStroop from '../components/prueba/EfectoStroop'
import CajaFuerte from '../components/prueba/CajaFuerte'
import LucesApagadas from '../components/prueba/LucesApagadas'
import BalanzaMisteriosa from '../components/prueba/BalanzaMisteriosa'
import { BALANZA_BANK, CAJA_FUERTE_BANK, NUMERO_OBJETIVO_BANK } from '../config/exercises'
import type { Prueba, Team, TeamProgress } from '../types'

/**
 * Pantalla de una prueba concreta: enruta al juego correspondiente y gestiona
 * la validacion (completado) contra el backend.
 */
export function PruebaPage() {
  const { t } = useLanguage()
  const { pruebaId } = useParams()
  const { session, currentTeam, pruebas, refresh } = useGame()
  const navigate = useNavigate()

  const [result, setResult] = useState<TeamProgress | null>(null)
  const [completing, setCompleting] = useState(false)

  if (!currentTeam) {
    return <Navigate to="/" replace />
  }

  if (session && session.status !== 'active') {
    return <Navigate to="/dashboard" replace />
  }

  const prueba: Prueba | undefined = pruebas.find(
    (item) => item.id === Number(pruebaId),
  )

  if (!prueba) {
    return <Navigate to="/dashboard" replace />
  }

  const progress = currentTeam.progress.find(
    (item) => item.prueba === prueba.id,
  )

  async function handleComplete(retries: number, score?: number) {
    if (!progress) return
    setCompleting(true)
    try {
      const completed = await completeProgress(progress.id, retries, score)
      setResult(completed)
      await refresh()
    } finally {
      setCompleting(false)
    }
  }

  const renderGame = (p: Prueba, team: Team) => {
    const teamIndex = Math.max(0, (team.order - 1) % 8)
    const cajaFuerte = CAJA_FUERTE_BANK[teamIndex % CAJA_FUERTE_BANK.length]
    const numeroObjetivo = NUMERO_OBJETIVO_BANK[teamIndex % NUMERO_OBJETIVO_BANK.length]
    const balanza = BALANZA_BANK[teamIndex % BALANZA_BANK.length]

    switch (p.code) {
      case 'PRUEBA 001':
        return <Reflejos prueba={p} onComplete={handleComplete} />
      case 'PRUEBA 003':
        return <Laberinto prueba={p} onComplete={handleComplete} />
      case 'PRUEBA 004':
        return <MemoriaExtrema prueba={p} onComplete={handleComplete} />
      case 'PRUEBA 005':
        return <EfectoStroop prueba={p} onComplete={handleComplete} />
      case 'PRUEBA 006':
        return <CajaFuerte prueba={p} exercise={cajaFuerte} onComplete={handleComplete} />
      case 'PRUEBA 007':
        return <LucesApagadas prueba={p} onComplete={handleComplete} />
      case 'PRUEBA 009':
        return (
          <NumeroObjetivo
            prueba={p}
            initialNumbers={numeroObjetivo.numbers}
            target={numeroObjetivo.target}
            onComplete={handleComplete}
          />
        )
      case 'PRUEBA 010':
        return <BalanzaMisteriosa prueba={p} exercise={balanza} onComplete={handleComplete} />
      case 'PRUEBA 002':
      case 'PRUEBA 008':
        return (
          <div className="rounded-2xl border border-brand-800 bg-brand-900 p-8 text-center">
            <Icon name="users" size={40} className="mx-auto text-brand-600" />
            <p className="mt-3 text-brand-300">{t('prueba.physical')}</p>
          </div>
        )
      default:
        return (
          <div className="rounded-2xl border border-brand-800 bg-brand-900 p-8 text-center">
            <p className="text-brand-300">{t('prueba.inDevelopment')}</p>
          </div>
        )
    }
  }

  if (result) {
    return (
      <div className="flex flex-col items-center gap-5 pt-10 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20 text-green-400">
          <Icon name="check-circle" size={48} />
        </div>
        <h1 className="text-2xl font-extrabold text-brand-100">
          {t('prueba.result.success')}
        </h1>
        <div className="w-full max-w-xs rounded-2xl border border-brand-800 bg-brand-900 p-5">
          <p className="text-sm text-brand-300">{t('prueba.result.score')}</p>
          <p className="text-4xl font-extrabold text-gold-400">{result.score}</p>
          {result.letter && (
            <div className="mt-3 flex items-center justify-center gap-2">
              <span className="text-sm text-brand-300">{t('prueba.result.letter')}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-500 text-lg font-extrabold text-brand-950">
                {result.letter}
              </span>
            </div>
          )}
        </div>
        <div className="flex w-full max-w-xs gap-3">
          <Link to="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full">
              {t('prueba.result.backDashboard')}
            </Button>
          </Link>
          <Button className="flex-1" onClick={() => navigate('/classification')}>
            {t('prueba.result.continue')}
          </Button>
        </div>
      </div>
    )
  }

  const isPlayable = progress?.status === 'unlocked'

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-brand-300">{prueba.code}</p>
          <h1 className="text-xl font-bold text-brand-100">{prueba.name_es}</h1>
        </div>
        {progress && (
          <Badge variant={progress.status === 'completed' ? 'success' : progress.status === 'unlocked' ? 'warning' : 'danger'}>
            {t(`dashboard.${progress.status}`)}
          </Badge>
        )}
      </div>

      {progress?.status === 'completed' ? (
        <div className="rounded-2xl border border-green-600/40 bg-green-900/20 p-8 text-center">
          <Icon name="check-circle" size={40} className="mx-auto text-green-400" />
          <p className="mt-3 font-bold text-green-300">{t('prueba.alreadyCompleted')}</p>
          <p className="mt-1 text-xl font-extrabold text-gold-400">
            {progress.score} {t('common.points')}
          </p>
        </div>
      ) : !isPlayable ? (
        <div className="rounded-2xl border border-brand-800 bg-brand-900 p-8 text-center">
          <Icon name="lock" size={40} className="mx-auto text-brand-600" />
          <p className="mt-3 text-brand-300">{t('dashboard.locked')}</p>
        </div>
      ) : (
        renderGame(prueba, currentTeam)
      )}

      {completing && (
        <p className="text-center text-sm text-brand-300">{t('common.loading')}</p>
      )}
    </div>
  )
}

export default PruebaPage
