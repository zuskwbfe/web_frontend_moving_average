import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Alert } from 'react-bootstrap'
import { Navigate, useNavigate } from 'react-router-dom'
import { DEFAULT_IMAGE, DEFAULT_VIDEO, imageSrc, videoSrc } from '../api/media'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { createPeriod, fetchDraft, publishPeriod } from '../store/draftThunks'

// Адрес для предпросмотра выбранного файла (освобождается при смене файла)
function useObjectUrl(file: File | null) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!file) {
      setUrl(null)
      return
    }
    const u = URL.createObjectURL(file)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [file])
  return url
}

export default function DraftPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const isAuth = useAppSelector((s) => s.user.isAuth)
  const { draft, loading, error } = useAppSelector((s) => s.draft)

  // шаг 1
  const [title, setTitle] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [video, setVideo] = useState<File | null>(null)
  const imagePreview = useObjectUrl(image)
  const videoPreview = useObjectUrl(video)
  // шаг 2
  const [description, setDescription] = useState('')
  const [orderNumber, setOrderNumber] = useState('1')
  const [daysCount, setDaysCount] = useState('30')

  useEffect(() => {
    document.title = 'AM Forecast – Добавление'
    if (isAuth) dispatch(fetchDraft())
  }, [dispatch, isAuth])

  if (!isAuth) return <Navigate to="/login" replace />

  const handleCreate = (e: FormEvent) => {
    e.preventDefault()
    dispatch(createPeriod({ title: title.trim(), image, video }))
  }

  const handlePublish = async (e: FormEvent) => {
    e.preventDefault()
    if (!draft) return
    const result = await dispatch(
      publishPeriod({
        id: draft.id,
        data: {
          description: description.trim(),
          order_number: Number(orderNumber),
          days_count: Number(daysCount),
        },
      }),
    )
    if (publishPeriod.fulfilled.match(result)) navigate('/tiles')
  }

  return (
    <div className="draft-form-wrapper">
      <div className="draft-card">
        <h1 className="draft-card-title">{draft ? 'Публикация периода' : 'Новый период'}</h1>
        {error && <Alert variant="danger">{error}</Alert>}

        {!draft ? (
          <form onSubmit={handleCreate}>
            <div className="draft-media-row">
              <div className="draft-media-block">
                <label>Картинка</label>
                <label className="draft-media-dropzone draft-media-preview">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                  />
                  <img src={imagePreview ?? DEFAULT_IMAGE} alt="Картинка" />
                </label>
              </div>
              <div className="draft-media-block">
                <label>Видео</label>
                <label className="draft-media-dropzone draft-media-preview">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setVideo(e.target.files?.[0] ?? null)}
                  />
                  <video src={videoPreview ?? DEFAULT_VIDEO} muted playsInline preload="metadata" />
                </label>
              </div>
            </div>

            <div className="draft-field">
              <label htmlFor="title">Название</label>
              <input
                id="title"
                type="text"
                maxLength={100}
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <button type="submit" className="draft-submit-btn" disabled={loading || !title.trim()}>
              Далее
            </button>
          </form>
        ) : (
          <form onSubmit={handlePublish}>
            <div className="draft-media-row">
              <div className="draft-media-block">
                <label>Картинка</label>
                <div className="draft-media-dropzone draft-media-preview" style={{ cursor: 'default' }}>
                  <img src={imageSrc(draft.image_url)} alt={draft.title} />
                </div>
              </div>
              <div className="draft-media-block">
                <label>Видео</label>
                <div className="draft-media-dropzone draft-media-preview" style={{ cursor: 'default' }}>
                  <video src={videoSrc(draft.video_url)} controls preload="metadata" />
                </div>
              </div>
            </div>

            <div className="draft-field">
              <label htmlFor="description">Описание</label>
              <textarea
                id="description"
                maxLength={500}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="draft-field">
              <label htmlFor="order">Порядковый номер</label>
              <input
                id="order"
                type="number"
                min={1}
                required
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
              />
            </div>
            <div className="draft-field">
              <label htmlFor="days">Количество дней (1–366)</label>
              <input
                id="days"
                type="number"
                min={1}
                max={366}
                required
                value={daysCount}
                onChange={(e) => setDaysCount(e.target.value)}
              />
            </div>

            <button type="submit" className="draft-submit-btn" disabled={loading}>
              Опубликовать
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
