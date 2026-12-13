import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppNavbar } from './components/AppNavbar'
import { FeedPage } from './pages/FeedPage'
import { TilesPage } from './pages/TilesPage'
import { LoginPage } from './pages/LoginPage'
import LoadingOverlay from './components/LoadingOverlay'
import DraftPage from './pages/DraftPage'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { initFeed } from './store/periodsThunks'
import { useEffect } from 'react'

import { IS_TAURI } from './config'

export default function App() {
  const isMock = useAppSelector((state) => state.periods.isMock)
  const dispatch = useAppDispatch()
  const isAuth = useAppSelector((state) => state.user.isAuth)

  // лента из 100 карточек формируется при загрузке приложения (и при входе/выходе)
  useEffect(() => {
    if (!IS_TAURI) dispatch(initFeed())
  }, [dispatch, isAuth])

  return (
    <HashRouter>
      <div className="app">
        <header className="catalog-header">
          <span className="home-link">AM Forecast</span>
        </header>
        <main className="app-main">
          {isMock && <div className="mock-notice">Бэкенд недоступен, показаны данные из mock</div>}
          <Routes>
            <Route path="/" element={<Navigate to={IS_TAURI ? '/tiles' : '/feed'} replace  />} />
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
