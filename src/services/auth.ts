/** Clave de sessionStorage para el rol autenticado en los paneles protegidos. */
const AUTH_KEY = 'nidhi-auth-role'

/** Devuelve el rol autenticado almacenado (o null). */
export function getStoredRole(): string | null {
  return sessionStorage.getItem(AUTH_KEY)
}

/** Almacena el rol autenticado. */
export function storeRole(role: string): void {
  sessionStorage.setItem(AUTH_KEY, role)
}

/** Elimina el rol autenticado (cierre de sesion). */
export function clearStoredRole(): void {
  sessionStorage.removeItem(AUTH_KEY)
}
