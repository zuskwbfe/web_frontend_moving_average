import { useEffect, useState } from 'react'
import { Alert, Button } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { PeriodVideo } from '../components/PeriodMedia'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchFeedPeriod, likePeriod } from '../store/periodsThunks'
import { createPortal } from 'react-dom'
import { asset } from '../api/media'

export function FeedPage() {
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const { feed: period, isMock, error } = useAppSelector((state) => state.periods)
  const isAuth = useAppSelector((state) => state.user.isAuth)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    document.title = 'AM Forecast – Лента'
    dispatch(fetchFeedPeriod({ id: id ? Number(id) : null, next: false }))
    setExpanded(false)
  }, [dispatch, id, isAuth])

  if (!period) {
    return error ? <Alert variant="danger">{error}</Alert> : null
  }

  const handleNext = () => {
    dispatch(fetchFeedPeriod({ id: period.id, next: true }))
    setExpanded(false)
  }

  return (
    <div className="video-layout">
      {isMock &&
        createPortal(
          <div className="mock-notice">Бэкенд недоступен, показаны данные из mock</div>,
          document.body,
        )}
      <div className="tiktok-container">
        <PeriodVideo url={period.video_url} />

        {/* Параметры – справа */}
        <div className="side-fields">
          <span className="theme-field">Порядок: {period.order_number}</span>
          <span className="theme-field">Дней: {period.days_count}</span>
        </div>

      {/* Иконки – отдельно, на постоянном месте */}
      <div className="side-icons">
        <div className="like-button">
          <button
            type="button"
            className="like-button"
            disabled={!isAuth}
            title={isAuth ? '' : 'Войдите, чтобы поставить лайк'}
            onClick={() =>
              dispatch(likePeriod({ id: period.id, like: period.is_liked ? 0 : 1 }))
            }
          >
            <img
              className="like-icon"
              src={period.is_liked ? asset('img/like.png') : asset('img/unlike.png')}
              alt={period.is_liked ? 'Убрать лайк' : 'Поставить лайк'}
            />
            <span className="like-count">{period.likes_count}</span>
          </button>
        </div>
        <Button variant="link" className="next-button" onClick={handleNext}>
          <img src={asset('img/next.png')} alt="Следующий" />
        </Button>
      </div>

        {/* Название и описание – снизу поверх видео */}
        <div className="description-overlay">
          <strong>{period.title}</strong>
          <p className={expanded ? 'description-text expanded' : 'description-text'}>
            {period.description}
          </p>
          <button type="button" className="desc-toggle-label" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'меньше' : 'больше'}
          </button>
        </div>
      </div>
    </div>
  )
}
