import axios from 'axios'

export interface AuthUser {
  id: number
  login: string
}

export async function loginRequest(login: string, password: string): Promise<AuthUser> {
  const { data } = await axios.post<AuthUser>(
    '/api/users/login',
    { login, password },
    { withCredentials: true },
  )
  return data
}

export async function logoutRequest(): Promise<void> {
  await axios.post('/api/users/logout', null, { withCredentials: true })
}
