import { Link, Outlet } from 'react-router-dom'
import { Icon } from '../base'
import { useLanguage } from '../../contexts/LanguageContext'
import Timer from './Timer'

/**
 * Layout principal con cabecera de marca NIDHI y area de contenido.
 */
export function Layout() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-full flex-col">
      <header className="sticky top-0 z-20 border-b border-brand-800 bg-brand-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-500 text-brand-950 shadow-glow">
              <Icon name="compass" size={20} />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-extrabold tracking-wide text-gold-400">
                {t('app.name')}
              </span>
              <span className="block text-[11px] uppercase tracking-widest text-brand-300">
                {t('app.subtitle')}
              </span>
            </span>
          </Link>
          <Timer />
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
