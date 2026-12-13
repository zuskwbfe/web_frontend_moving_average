import { Api } from './api'
import { API_URL, IS_TAURI } from '../config'

export const api = new Api({
  baseURL: API_URL,
  withCredentials: !IS_TAURI, // гость в Tauri без кук
})
