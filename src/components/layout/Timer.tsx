import { useEffect, useState } from 'react'
import { useGame } from '../../contexts/GameContext'
import { formatTime } from '../../services/utils'

/**
 * Cronometro general sincronizado: cuenta atras desde el inicio de la partida.
 */
export function Timer() {
  const { session } = useGame()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const tick = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(tick)
  }, [])

  if (!session?.start_time) {
    return <span className="font-mono text-sm text-brand-300">--:--</span>
  }

  const start = new Date(session.start_time).getTime()
  const totalMs = session.duration_minutes * 60_000

  // Si la partida esta finalizada, el cronometro se congela en la hora de cierre.
  const isFinished = session.status === 'finished' && session.finished_at
  const endTime = isFinished ? new Date(session.finished_at!).getTime() : now
  const remainingMs = Math.max(0, start + totalMs - endTime)
  const remainingSec = Math.ceil(remainingMs / 1000)
  const isLow = remainingSec <= 300

  return (
    <span
      className={
        isLow
          ? 'font-mono text-sm font-bold text-red-400'
          : 'font-mono text-sm font-bold text-gold-400'
      }
    >
      {formatTime(remainingSec)}
    </span>
  )
}

export default Timer
