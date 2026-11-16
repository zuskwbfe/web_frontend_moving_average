import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { loginRequest } from '../api/auth'
import { useAppDispatch } from '../store/hooks'
import { setUser } from '../store/userSlice'

export function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    document.title = 'AM Forecast – Вход'
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const user = await loginRequest(login, password)
      dispatch(setUser(user.login))
      navigate('/feed')
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError('Неверный логин или пароль')
      } else {
        setError('Не удалось выполнить вход, бэкенд недоступен')
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="draft-form-wrapper">
      <div className="draft-card">
        <div className="draft-card-title">Вход</div>
        <form onSubmit={handleSubmit}>
          <div className="draft-field">
            <label htmlFor="login">Логин:</label>
            <input
              type="text"
              id="login"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              required
            />
          </div>
          <div className="draft-field">
            <label htmlFor="password">Пароль:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && (
            <Alert variant="danger" className="py-1">
              {error}
            </Alert>
          )}
          <button type="submit" className="draft-submit-btn" disabled={submitting}>
            {submitting ? <Spinner animation="border" size="sm" /> : 'Войти'}
          </button>
        </form>
      </div>
    </main>
  )
}
