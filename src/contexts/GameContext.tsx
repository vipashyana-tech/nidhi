/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import type { GameSession, Judge, Prueba, Team } from '../types'
import {
  fetchActiveSession,
  fetchJudges,
  fetchPruebas,
  fetchTeams,
} from '../services/nidhi'

/** Forma del contexto de juego. */
interface GameContextValue {
  session: GameSession | null;
  teams: Team[];
  pruebas: Prueba[];
  judges: Judge[];
  currentTeam: Team | null;
  loading: boolean;
  error: string | null;
  setCurrentTeamId: (id: number | null) => void;
  refresh: () => Promise<void>;
}

const GameContext = createContext<GameContextValue | undefined>(undefined)

/** Devuelve el contexto de juego. */
export function useGame(): GameContextValue {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame debe usarse dentro de GameProvider')
  }
  return context
}

const TEAM_KEY = 'nidhi-current-team'

/** Props del proveedor de juego. */
interface GameProviderProps {
  children: ReactNode;
}

/**
 * Proveedor global del estado del juego (partida, equipos, pruebas y jueces).
 */
export function GameProvider({ children }: GameProviderProps) {
  const [session, setSession] = useState<GameSession | null>(null)
  const [teams, setTeams] = useState<Team[]>([])
  const [pruebas, setPruebas] = useState<Prueba[]>([])
  const [judges, setJudges] = useState<Judge[]>([])
  const [currentTeamId, setCurrentTeamIdState] = useState<number | null>(() => {
    const saved = localStorage.getItem(TEAM_KEY)
    return saved ? Number(saved) : null
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchAll = useCallback(async () => {
    const activeSession = await fetchActiveSession()
    setSession(activeSession)
    if (activeSession) {
      const [loadedTeams, loadedPruebas, loadedJudges] = await Promise.all([
        fetchTeams(activeSession.id),
        fetchPruebas(activeSession.id),
        fetchJudges(activeSession.id),
      ])
      setTeams(loadedTeams)
      setPruebas(loadedPruebas)
      setJudges(loadedJudges)
    } else {
      setTeams([])
      setPruebas([])
      setJudges([])
    }
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await fetchAll()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error de conexión')
    } finally {
      setLoading(false)
    }
  }, [fetchAll])

  useEffect(() => {
    void load()
    const interval = window.setInterval(() => {
      void fetchAll().catch(() => undefined)
    }, 3000)
    return () => window.clearInterval(interval)
  }, [load, fetchAll])

  const setCurrentTeamId = useCallback((id: number | null) => {
    setCurrentTeamIdState(id)
    if (id === null) {
      localStorage.removeItem(TEAM_KEY)
    } else {
      localStorage.setItem(TEAM_KEY, String(id))
    }
  }, [])

  const currentTeam = useMemo(
    () => teams.find((team) => team.id === currentTeamId) ?? null,
    [teams, currentTeamId],
  )

  const value = useMemo(
    () => ({
      session,
      teams,
      pruebas,
      judges,
      currentTeam,
      loading,
      error,
      setCurrentTeamId,
      refresh: load,
    }),
    [session, teams, pruebas, judges, currentTeam, loading, error, setCurrentTeamId, load],
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
