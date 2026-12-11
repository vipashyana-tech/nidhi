import { useGame } from '../contexts/GameContext'
import { useLanguage } from '../contexts/LanguageContext'
import { Badge } from '../components/base'

/**
 * Clasificacion general de los equipos ordenada por puntuacion.
 */
export function ClassificationPage() {
  const { t } = useLanguage()
  const { teams } = useGame()

  const sorted = [...teams].sort((a, b) => {
    if (b.final_score !== a.final_score) return b.final_score - a.final_score
    const aTime = a.finished_at ? new Date(a.finished_at).getTime() : Infinity
    const bTime = b.finished_at ? new Date(b.finished_at).getTime() : Infinity
    return aTime - bTime
  })

  const medalColor = ['text-gold-400', 'text-gray-300', 'text-amber-600']

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-extrabold text-gold-400">
        {t('classification.title')}
      </h1>

      <div className="flex flex-col gap-2">
        {sorted.map((team, index) => (
          <div
            key={team.id}
            className="flex items-center justify-between rounded-xl border border-brand-800 bg-brand-900 px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span
                className={`w-8 text-center text-lg font-extrabold ${
                  index < 3 ? medalColor[index] : 'text-brand-300'
                }`}
              >
                {index + 1}
              </span>
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: team.color }}
              />
              <span className="font-semibold text-brand-100">{team.name}</span>
            </div>
            <div className="flex items-center gap-2">
              {team.finish_order !== null && (
                <span className="text-xs text-brand-300">
                  +{team.finish_bonus}
                </span>
              )}
              <Badge variant="gold">
                {team.final_score} {t('common.points')}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ClassificationPage
