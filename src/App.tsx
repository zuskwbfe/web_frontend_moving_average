import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppNavbar } from './components/AppNavbar'
import { FeedPage } from './pages/FeedPage'
import { TilesPage } from './pages/TilesPage'
import { LoginPage } from './pages/LoginPage'
import LoadingOverlay from './components/LoadingOverlay'
import DraftPage from './pages/DraftPage'
import { useAppSelector } from './store/hooks'

export default function App() {
  const isMock = useAppSelector((state) => state.periods.isMock)

  return (
    <HashRouter>
      <div className="app">
        <header className="catalog-header">
          <span className="home-link">AM Forecast</span>
        </header>
        <main className="app-main">
          {isMock && <div className="mock-notice">Бэкенд недоступен, показаны данные из mock</div>}
          <Routes>
            <Route path="/" element={<Navigate to="/feed" replace />} />
            <Route path="/feed" element={<FeedPage />} />
            <Route path="/feed/:id" element={<FeedPage />} />
            <Route path="/tiles" element={<TilesPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/draft" element={<DraftPage />} />
          </Routes>
        </main>
        <AppNavbar />
        <LoadingOverlay />
      </div>
    </HashRouter>
  )
}
