import { Nav, Navbar } from 'react-bootstrap'
import { NavLink, useNavigate } from 'react-router-dom'
import { logoutRequest } from '../api/auth'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { clearUser } from '../store/userSlice'

import { IS_TAURI } from '../config'

export function AppNavbar() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isAuth = useAppSelector((state) => state.user.isAuth)

  const handleLogout = async () => {
    try {
      await logoutRequest()
    } finally {
      dispatch(clearUser())
      navigate('/feed')
    }
  }

  if (IS_TAURI) {
    return (
      <Navbar className="tab-bar">
        <Nav className="tab-nav">
          <Nav.Link as={NavLink} to="/tiles" className="tab-item">Список услуг</Nav.Link>
        </Nav>
      </Navbar>
    )
  }

  return (
    <Navbar className="tab-bar">
      <Nav className="tab-nav">
        <Nav.Link as={NavLink} to="/feed" className="tab-item">Лента</Nav.Link>
        {isAuth ? (
          <Nav.Link as={NavLink} to="/draft" className="tab-item">Добавление</Nav.Link>
        ) : (
          <Nav.Link disabled className="tab-item">Добавление</Nav.Link>
        )}
        <Nav.Link as={NavLink} to="/tiles" className="tab-item">Плитка</Nav.Link>
        {isAuth ? (
          <Nav.Link
            href="#"
            className="tab-item"
            onClick={(e) => {
              e.preventDefault()
              handleLogout()
            }}
          >
            Выход
          </Nav.Link>
        ) : (
          <Nav.Link as={NavLink} to="/login" className="tab-item">Вход</Nav.Link>
        )}
      </Nav>
    </Navbar>
  )
}
