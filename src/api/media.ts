const MINIO = 'http://localhost:9000'
const BASE = import.meta.env.BASE_URL

// путь к файлу из public с учётом base (на Pages это /web_frontend_moving_average/)
export function asset(path: string): string {
  return BASE + path.replace(/^\/?(public\/)?/, '')
}

export const DEFAULT_IMAGE = asset('img/default.png')
export const DEFAULT_VIDEO = asset('video/default.mp4')

function resolve(url: string): string {
  if (url.startsWith(MINIO)) return '/s3' + url.slice(MINIO.length)
  if (/^https?:\/\//.test(url) || url.startsWith('/s3/')) return url
  return asset(url) // локальный путь: img/..., /img/..., public/img/...
}

export function imageSrc(url?: string | null): string {
  if (!url || url.startsWith('/static/')) return DEFAULT_IMAGE
  return resolve(url)
}

export function videoSrc(url?: string | null): string {
  if (!url || url.startsWith('/static/')) return DEFAULT_VIDEO
  return resolve(url)
}
