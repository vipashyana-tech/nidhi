import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { resolveFinal } from '../services/nidhi'
import { Button, Icon } from '../components/base'

/**
 * Desafio final: muestra las diez letras conseguidas y valida la palabra secreta.
 */
export function FinalChallengePage() {
  const { t } = useLanguage()
  const { currentTeam, pruebas, refresh } = useGame()
  const navigate = useNavigate()
  const [word, setWord] = useState('')
  const [error, setError] = useState(false)
  const [working, setWorking] = useState(false)
  const [cooldown, setCooldown] = useState(0)

  const isLocked = cooldown > 0

  useEffect(() => {
    if (!isLocked) return
    const timer = window.setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isLocked])

  if (!currentTeam) {
    return <Navigate to="/" replace />
  }

  const allCompleted = currentTeam.completed_count >= pruebas.length && pruebas.length > 0

  if (currentTeam.finish_order !== null) {
    return <Navigate to="/mission" replace />
  }

  async function handleValidate() {
    if (!word.trim()) return
    setWorking(true)
    setError(false)
    try {
      await resolveFinal(currentTeam!.id, word)
      await refresh()
      navigate('/mission')
    } catch {
      setError(true)
      setWord('')
      setCooldown(15)
    } finally {
      setWorking(false)
    }
  }

  if (!allCompleted) {
    return (
      <div className="flex flex-col items-center gap-4 pt-10 text-center">
        <Icon name="lock" size={40} className="text-brand-600" />
        <p className="max-w-xs text-brand-300">{t('prueba.final.notAllCompleted')}</p>
        <Link to="/dashboard">
          <Button variant="outline">{t('prueba.result.backDashboard')}</Button>
        </Link>
      </div>
    )
  }

  const letters = currentTeam.progress
    .filter((item) => item.letter)
    .map((item) => item.letter)

  return (
    <div className="flex flex-col items-center gap-5 pt-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500 text-brand-950 shadow-glow">
        <Icon name="flag" size={32} />
      </div>
      <div>
        <h1 className="text-2xl font-extrabold text-gold-400">{t('prueba.final.title')}</h1>
        <p className="mt-1 text-sm text-brand-300">{t('prueba.final.subtitle')}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {letters.map((letter, index) => (
          <span
            key={index}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-600/40 bg-brand-800 text-xl font-extrabold text-gold-400"
          >
            {letter}
          </span>
        ))}
      </div>

      <div className="w-full max-w-xs">
        <label className="mb-2 block text-sm text-brand-300">
          {t('prueba.final.enterWord')}
        </label>
        <input
          value={word}
          onChange={(event) => setWord(event.target.value.toUpperCase())}
          disabled={isLocked}
          className="w-full rounded-xl border border-brand-700 bg-brand-800 px-4 py-3 text-center text-lg font-bold uppercase tracking-widest text-brand-100 disabled:opacity-50"
          maxLength={10}
          autoCapitalize="characters"
        />
        {error && !isLocked && (
          <p className="mt-2 text-sm text-red-300">{t('prueba.final.wrong')}</p>
        )}
        {isLocked && (
          <p className="mt-2 text-sm text-gold-400">
            {t('prueba.final.cooldown', { seconds: cooldown })}
          </p>
        )}
      </div>

      <Button
        size="lg"
        className="w-full max-w-xs"
        loading={working}
        disabled={word.length === 0 || isLocked}
        onClick={handleValidate}
      >
        {t('prueba.final.validate')}
      </Button>
    </div>
  )
}

export default FinalChallengePage
