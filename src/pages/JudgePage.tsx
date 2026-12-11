import { useMemo, useState } from 'react'
import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { completeProgress } from '../services/nidhi'
import { clearStoredRole, getStoredRole } from '../services/auth'
import { Badge, Icon } from '../components/base'
import PunteriaPanel from '../components/juez/PunteriaPanel'
import ConexionPanel from '../components/juez/ConexionPanel'
import PasswordGate from '../components/auth/PasswordGate'

/** Prueba fisica que gestiona cada panel de juez. */
const PANEL_PRUEBA: Record<number, string> = {
  1: 'PRUEBA 002',
  2: 'PRUEBA 008',
}

/**
 * Contenido del panel del juez: registro de la prueba fisica correspondiente
 * al panel autenticado (PRUEBA 002 punteria o PRUEBA 008 conexion).
 */
function JudgeContent({ panel }: { panel: number }) {
  const { t } = useLanguage()
  const { teams, pruebas, refresh } = useGame()
  const [teamId, setTeamId] = useState<number | null>(null)
  const [working, setWorking] = useState(false)

  const panelPrueba = useMemo(
    () => pruebas.find((item) => item.code === PANEL_PRUEBA[panel]),
    [pruebas, panel],
  )

  const selectedTeam = useMemo(
    () => teams.find((team) => team.id === teamId) ?? null,
    [teams, teamId],
  )

  const progress = useMemo(() => {
    if (!selectedTeam || !panelPrueba) return null
    return selectedTeam.progress.find((item) => item.prueba === panelPrueba.id) ?? null
  }, [selectedTeam, panelPrueba])

  async function handleValidate(score: number) {
    if (!progress) return
    setWorking(true)
    try {
      await completeProgress(progress.id, 0, score)
      await refresh()
    } finally {
      setWorking(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-gold-400">
          {t('judge.title')}
        </h1>
      </div>

      <div className="flex items-center justify-between">
        <Badge variant="brand">
          {t('judge.panel')} {panel}
        </Badge>
        <button
          className="text-sm text-brand-300 hover:text-brand-100"
          onClick={() => {
            clearStoredRole()
            window.location.reload()
          }}
        >
          {t('auth.logout')}
        </button>
      </div>

      {panelPrueba && (
        <div className="flex items-center gap-2">
          <span className="font-medium text-brand-100">{panelPrueba.code}</span>
          <Badge variant="warning">{panelPrueba.name_es}</Badge>
        </div>
      )}

      <section>
        <h2 className="mb-2 font-bold text-brand-100">{t('judge.selectTeam')}</h2>
        <div className="flex flex-wrap gap-2">
          {teams.map((team) => {
            const teamProgress = panelPrueba
              ? team.progress.find((item) => item.prueba === panelPrueba.id)
              : undefined
            const done = teamProgress?.status === 'completed'
            return (
              <button
                key={team.id}
                onClick={() => setTeamId(team.id)}
                className={
                  team.id === teamId
                    ? 'flex items-center gap-2 rounded-xl border border-gold-500 bg-brand-800 px-3 py-2'
                    : 'flex items-center gap-2 rounded-xl border border-brand-700 bg-brand-900 px-3 py-2 hover:border-gold-500'
                }
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: team.color }}
                />
                <span className="font-medium text-brand-100">{team.name}</span>
                {done && (
                  <Icon name="check-circle" size={16} className="text-green-400" />
                )}
              </button>
            )
          })}
        </div>
      </section>

      {selectedTeam && progress && panelPrueba && (
        <div className="flex flex-col gap-4">
          {panelPrueba.code === 'PRUEBA 002' ? (
            <PunteriaPanel
              key={progress.id}
              team={selectedTeam}
              progress={progress}
              onValidate={handleValidate}
            />
          ) : (
            <ConexionPanel
              key={progress.id}
              team={selectedTeam}
              progress={progress}
              onValidate={handleValidate}
            />
          )}
          {working && (
            <p className="text-center text-sm text-brand-300">{t('common.loading')}</p>
          )}
        </div>
      )}
    </div>
  )
}

export function JudgePage() {
  const { t } = useLanguage()
  const [panel, setPanel] = useState<number>(() =>
    getStoredRole() === 'judge2' ? 2 : 1,
  )

  return (
    <PasswordGate
      roles={['judge1', 'judge2']}
      title={t('judge.title')}
      onAuthenticated={(role) => setPanel(role === 'judge1' ? 1 : 2)}
    >
      <JudgeContent panel={panel} />
    </PasswordGate>
  )
}

export default JudgePage
