import http from '../lib/http'
import type { GameSession, Judge, Prueba, Team, TeamProgress } from '../types'

/** Prefijo de los endpoints de la app Nidhi. */
const BASE = '/nidhi'

/**
 * Obtiene la partida activa (o la primera disponible).
 */
export async function fetchActiveSession(): Promise<GameSession | null> {
  const { data } = await http.get<GameSession[]>(`${BASE}/sessions/`)
  if (data.length === 0) return null
  const active = data.find((s) => s.status === 'active') ?? data[0]
  return active
}

/** Obtiene un listado de partidas. */
export async function fetchSessions(): Promise<GameSession[]> {
  const { data } = await http.get<GameSession[]>(`${BASE}/sessions/`)
  return data
}

/** Actualiza una partida (por ejemplo, para iniciarla o finalizarla). */
export async function updateSession(
  id: number,
  payload: Partial<GameSession>,
): Promise<GameSession> {
  const { data } = await http.patch<GameSession>(`${BASE}/sessions/${id}/`, payload)
  return data
}

/** Reinicia una partida: vuelve a 'pending' y borra el progreso de los equipos. */
export async function resetSession(id: number): Promise<GameSession> {
  const { data } = await http.post<GameSession>(`${BASE}/sessions/${id}/reset/`)
  return data
}

/** Obtiene los equipos de una partida. */
export async function fetchTeams(sessionId: number): Promise<Team[]> {
  const { data } = await http.get<Team[]>(`${BASE}/teams/`, {
    params: { session: sessionId },
  })
  return data
}

/** Obtiene las pruebas de una partida. */
export async function fetchPruebas(sessionId: number): Promise<Prueba[]> {
  const { data } = await http.get<Prueba[]>(`${BASE}/pruebas/`, {
    params: { session: sessionId },
  })
  return data
}

/** Obtiene los jueces de una partida. */
export async function fetchJudges(sessionId: number): Promise<Judge[]> {
  const { data } = await http.get<Judge[]>(`${BASE}/judges/`, {
    params: { session: sessionId },
  })
  return data
}

/** Obtiene el progreso de un equipo. */
export async function fetchTeamProgress(teamId: number): Promise<TeamProgress[]> {
  const { data } = await http.get<TeamProgress[]>(`${BASE}/progress/`, {
    params: { team: teamId },
  })
  return data
}

/** Actualiza el progreso de un equipo en una prueba. */
export async function updateProgress(
  id: number,
  payload: Partial<TeamProgress>,
): Promise<TeamProgress> {
  const { data } = await http.patch<TeamProgress>(`${BASE}/progress/${id}/`, payload)
  return data
}

/**
 * Marca una prueba como superada: calcula la puntuacion, entrega la letra y
 * desbloquea la siguiente prueba.
 *
 * @param retries numero de reintentos (para puntuacion base + bonus - penalizacion).
 * @param score puntuacion opcional calculada por el propio juego.
 */
export async function completeProgress(
  id: number,
  retries: number,
  score?: number,
): Promise<TeamProgress> {
  const { data } = await http.post<TeamProgress>(`${BASE}/progress/${id}/complete/`, {
    retries,
    score,
  })
  return data
}

/**
 * Valida la palabra secreta del equipo y registra el orden de finalizacion.
 */
export async function resolveFinal(teamId: number, word: string): Promise<Team> {
  const { data } = await http.post<Team>(`${BASE}/teams/${teamId}/resolve_final/`, {
    word,
  })
  return data
}

/**
 * Comprueba la contrasena de acceso a un panel (admin, juez 1 o juez 2).
 */
export async function checkAccess(role: string, password: string): Promise<boolean> {
  try {
    await http.post(`${BASE}/access/`, { role, password })
    return true
  } catch {
    return false
  }
}

/**
 * Registra un equipo: actualiza los nombres de sus integrantes y lo marca como
 * registrado.
 */
export async function registerTeam(teamId: number, names: string[]): Promise<Team> {
  const { data } = await http.post<Team>(`${BASE}/teams/${teamId}/register/`, { names })
  return data
}

/**
 * Guarda el registro en curso del juez (lanzamientos o recorridos) antes de
 * la validacion definitiva, para que se conserve aunque se recargue la pagina.
 */
export async function saveRecording(
  progressId: number,
  recording: Record<string, unknown>,
): Promise<TeamProgress> {
  const { data } = await http.patch<TeamProgress>(`${BASE}/progress/${progressId}/`, {
    recording,
  })
  return data
}
