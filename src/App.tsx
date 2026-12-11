import { Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import { GameProvider } from './contexts/GameContext'
import { Layout } from './components/layout/Layout'
import HomePage from './pages/HomePage'
import TeamRegistrationPage from './pages/TeamRegistrationPage'
import DashboardPage from './pages/DashboardPage'
import PruebaPage from './pages/PruebaPage'
import ClassificationPage from './pages/ClassificationPage'
import AdminPage from './pages/AdminPage'
import JudgePage from './pages/JudgePage'
import FinalChallengePage from './pages/FinalChallengePage'
import MissionCompletedPage from './pages/MissionCompletedPage'

/**
 * Contenido de la aplicacion con las rutas de Nidhi.
 */
function AppContent() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<TeamRegistrationPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/prueba/:pruebaId" element={<PruebaPage />} />
        <Route path="/classification" element={<ClassificationPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/judge" element={<JudgePage />} />
        <Route path="/final" element={<FinalChallengePage />} />
        <Route path="/mission" element={<MissionCompletedPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

/**
 * Raiz de la aplicacion: proveedores de idioma y juego (sin autenticacion).
 */
export default function App() {
  return (
    <LanguageProvider>
      <GameProvider>
        <AppContent />
      </GameProvider>
    </LanguageProvider>
  )
}
