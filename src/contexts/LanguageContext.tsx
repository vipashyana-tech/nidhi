/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

/** Idiomas soportados por la aplicacion. */
export type Language = 'es'

/** Mapa de traducciones cargado dinamicamente desde JSON. */
type Translations = Record<string, unknown>

/** Forma del contexto de idioma. */
interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  availableLanguages: { code: Language; name: string }[];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

/** Devuelve el contexto de idioma. */
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage debe usarse dentro de LanguageProvider')
  }
  return context
}

/** Carga las traducciones del idioma indicado con fallback a espanol. */
async function loadTranslations(lang: Language): Promise<Translations> {
  const module = await import(`../i18n/translations/${lang}.json`)
  return module.default as Translations
}

/** Obtiene un valor anidado de un objeto a partir de una ruta con puntos. */
function getNestedValue(obj: Translations, path: string): unknown {
  return path.split('.').reduce<unknown>((current, key) => {
    if (current && typeof current === 'object' && key in current) {
      return (current as Record<string, unknown>)[key]
    }
    return undefined
  }, obj)
}

/** Sustituye los parametros `{{clave}}` de un texto por su valor. */
function replaceParams(
  text: string,
  params?: Record<string, string | number>,
): string {
  if (!params) return text
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => {
    const value = params[key]
    return value !== undefined ? String(value) : match
  })
}

/** Props del proveedor de idioma. */
interface LanguageProviderProps {
  children: ReactNode;
}

/**
 * Proveedor de idioma con carga dinamica de traducciones JSON.
 */
export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>('es')
  const [translations, setTranslations] = useState<Translations>({})

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language | null
    if (saved === 'es') {
      setLanguageState(saved)
    }
  }, [])

  useEffect(() => {
    let active = true
    loadTranslations(language)
      .then((loaded) => {
        if (active) setTranslations(loaded)
      })
      .catch(() => {
        if (active && language !== 'es') {
          loadTranslations('es').then((es) => {
            if (active) setTranslations(es)
          })
        }
      })
    return () => {
      active = false
    }
  }, [language])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
  }, [])

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const value = getNestedValue(translations, key)
      if (typeof value === 'string') {
        return replaceParams(value, params)
      }
      return key
    },
    [translations],
  )

  const availableLanguages: { code: Language; name: string }[] = [
    { code: 'es', name: 'Español' },
  ]

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t, availableLanguages }}
    >
      {children}
    </LanguageContext.Provider>
  )
}
