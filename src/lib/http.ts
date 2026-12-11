import axios from 'axios'

/**
 * Instancia de Axios con base URL `/api`.
 *
 * La app Nidhi es publica (los participantes se identifican por QR de equipo,
 * no por usuario del ERP), por lo que este cliente no inyecta tokens JWT.
 * La base se puede sobrescribir con la variable de entorno `VITE_API_BASE_URL`.
 */
const BASE = import.meta.env.VITE_API_BASE_URL || '/api'

const http = axios.create({ baseURL: BASE })

export default http
