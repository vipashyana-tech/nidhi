import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { registerTeam } from '../services/nidhi'
import { Button } from '../components/base'

/**
 * Registro del equipo: tras escanear su QR, el equipo introduce los nombres de
 * sus integrantes. Al guardar, el equipo queda marcado como registrado.
 */
export function TeamRegistrationPage() {
  const { t } = useLanguage()
  const { currentTeam, loading, refresh } = useGame()
  const navigate = useNavigate()
  const [names, setNames] = useState<string[]>([])
  const [working, setWorking] = useState(false)

  const memberCount = currentTeam?.members.length ?? 0

  // Inicializa (o reinicia) los campos de nombres cuando cambia el numero de integrantes.
  useEffect(() => {
    setNames(Array(memberCount).fill(''))
  }, [memberCount])

  if (loading) {
    return <p className="pt-8 text-center text-brand-300">{t('common.loading')}</p>
  }

  if (!currentTeam) {
    return <Navigate to="/" replace />
  }

  if (currentTeam.registered) {
    return <Navigate to="/dashboard" replace />
  }

  const count = currentTeam.members.length
  const allFilled = names.length === count && names.every((name) => name.trim() !== '')

  function updateName(index: number, value: string) {
    setNames((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }

  async function submit() {
    if (!allFilled) return
    setWorking(true)
    try {
      await registerTeam(currentTeam!.id, names.map((name) => name.trim()))
      await refresh()
      navigate('/dashboard')
    } finally {
      setWorking(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6 pt-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500 text-brand-950 shadow-glow">
        <span className="text-2xl font-extrabold">
          {currentTeam.name.replace(/\D/g, '') || '?'}
        </span>
      </div>
      <div>
        <h1 className="text-2xl font-extrabold text-gold-400">{currentTeam.name}</h1>
        <p className="mt-1 text-sm text-brand-300">{t('register.subtitle')}</p>
      </div>

      <div className="flex w-full max-w-xs flex-col gap-3">
        {names.map((name, index) => (
          <input
            key={index}
            value={name}
            onChange={(event) => updateName(index, event.target.value)}
            placeholder={`${t('register.namePlaceholder')} ${index + 1}`}
            className="w-full rounded-xl border border-brand-700 bg-brand-800 px-4 py-3 text-brand-100 placeholder:text-brand-500"
          />
        ))}
      </div>

      <Button
        size="lg"
        className="w-full max-w-xs"
        loading={working}
        disabled={!allFilled}
        onClick={submit}
      >
        {t('register.submit')}
      </Button>
    </div>
  )
}

export default TeamRegistrationPage
