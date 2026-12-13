// Сборка нативного приложения Tauri (vite build --mode tauri, см. .env.tauri)
export const IS_TAURI = import.meta.env.VITE_TAURI === 'true'

// Адрес бэкенда. В браузере пустой: запросы идут через прокси Vite (/api).
// В Tauri нет прокси, поэтому здесь IP сервера в локальной сети.
export const API_URL: string = import.meta.env.VITE_API_URL ?? ''
