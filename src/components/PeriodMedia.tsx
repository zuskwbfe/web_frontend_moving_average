import { imageSrc, videoSrc } from '../api/media'

interface ImageProps {
  url?: string | null
  alt: string
  className?: string
}

export function PeriodImage({ url, alt, className }: ImageProps) {
  return <img src={imageSrc(url)} alt={alt} className={className} />
}

interface VideoProps {
  url?: string | null
  className?: string
}

export function PeriodVideo({ url, className }: VideoProps) {
  const src = videoSrc(url)
  return (
    <video
      key={src}
      className={className}
      src={src}
      poster={imageSrc(null)}
      autoPlay
      loop
      muted
      playsInline
    />
  )
}
