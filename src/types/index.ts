/**
 * Tipos compartidos de la app Nidhi.
 */

/** Estado de una partida. */
export type SessionStatus = 'pending' | 'active' | 'finished'

/** Tipo de prueba. */
export type PruebaType = 'digital' | 'fisica'

/** Estado de una prueba para un equipo. */
export type ProgressStatus = 'locked' | 'unlocked' | 'completed'

/** Integrante de un equipo. */
export interface TeamMember {
  id: number;
  name: string;
  order: number;
}

/** Progreso de un equipo en una prueba. */
export interface TeamProgress {
  id: number;
  prueba: number;
  prueba_code: string;
  prueba_name_es: string;
  prueba_order: number;
  prueba_type: PruebaType;
  status: ProgressStatus;
  score: number;
  attempts: number;
  retries: number;
  letter: string;
  completed_at: string | null;
  validated_by: number | null;
  recording: Record<string, unknown>;
  updated_at: string;
}

/** Equipo participante. */
export interface Team {
  id: number;
  session: number;
  name: string;
  color: string;
  qr_token: string;
  secret_word: string;
  order: number;
  registered: boolean;
  finish_order: number | null;
  finish_bonus: number;
  finished_at: string | null;
  members: TeamMember[];
  progress: TeamProgress[];
  total_score: number;
  final_score: number;
  completed_count: number;
}

/** Prueba o estacion. */
export interface Prueba {
  id: number;
  session: number;
  order: number;
  code: string;
  name_es: string;
  name_en: string;
  description_es: string;
  description_en: string;
  type: PruebaType;
  hint_es: string;
  hint_en: string;
  location: string;
  qr_token: string;
  points_base: number;
  points_bonus_first: number;
  points_penalty_retry: number;
  points_max: number;
  is_active: boolean;
}

/** Juez. */
export interface Judge {
  id: number;
  session: number;
  name: string;
  panel_number: number;
  is_active: boolean;
}

/** Partida. */
export interface GameSession {
  id: number;
  name: string;
  status: SessionStatus;
  duration_minutes: number;
  start_time: string | null;
  finished_at: string | null;
  created_at: string;
  updated_at: string;
  teams_count: number;
  pruebas_count: number;
}
