const MINIO = 'http://localhost:9000'

export const DEFAULT_IMAGE = '/img/default.png'
export const DEFAULT_VIDEO = '/video/default.mp4'

function toProxy(url: string): string {
  return url.startsWith(MINIO) ? '/s3' + url.slice(MINIO.length) : url
}

export function imageSrc(url?: string | null): string {
  if (!url || url.startsWith('/static/')) return DEFAULT_IMAGE
  return toProxy(url)
}

export function videoSrc(url?: string | null): string {
  if (!url || url.startsWith('/static/')) return DEFAULT_VIDEO
  return toProxy(url)
}
