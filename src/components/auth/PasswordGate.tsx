import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { checkAccess } from '../../services/nidhi'
import { getStoredRole, storeRole } from '../../services/auth'
import { useLanguage } from '../../contexts/LanguageContext'
import { Button, Icon } from '../base'

interface PasswordGateProps {
  roles: string[];
  title: string;
  onAuthenticated?: (role: string) => void;
  children: ReactNode;
}

/**
 * Puerta de acceso protegida por contrasena.
 *
 * Si el rol ya esta autenticado (sessionStorage), muestra el contenido;
 * en caso contrario pide la contrasena y la valida contra el backend.
 */
export function PasswordGate({
  roles,
  title,
  onAuthenticated,
  children,
}: PasswordGateProps) {
  const { t } = useLanguage()
  const [role, setRole] = useState<string | null>(() => getStoredRole())
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [working, setWorking] = useState(false)

  useEffect(() => {
    if (role) onAuthenticated?.(role)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (role !== null) {
    return <>{children}</>
  }

  async function submit() {
    if (!password) return
    setWorking(true)
    setError(false)
    for (const candidate of roles) {
      if (await checkAccess(candidate, password)) {
        storeRole(candidate)
        setRole(candidate)
        onAuthenticated?.(candidate)
        setWorking(false)
        return
      }
    }
    setError(true)
    setWorking(false)
  }

  return (
    <div className="flex flex-col items-center gap-4 pt-10 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500 text-brand-950 shadow-glow">
        <Icon name="lock" size={28} />
      </div>
      <h1 className="text-xl font-bold text-brand-100">{title}</h1>
      <input
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') void submit()
        }}
        placeholder={t('auth.password')}
        className="w-full max-w-xs rounded-xl border border-brand-700 bg-brand-800 px-4 py-3 text-center text-lg text-brand-100"
        autoFocus
      />
      {error && <p className="text-sm text-red-300">{t('auth.wrong')}</p>}
      <Button
        size="lg"
        loading={working}
        className="w-full max-w-xs"
        onClick={() => void submit()}
      >
        {t('auth.enter')}
      </Button>
    </div>
  )
}

export default PasswordGate
