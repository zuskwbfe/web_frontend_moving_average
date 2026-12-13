import { Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import type { PeriodTile } from '../api/api'
import { PeriodImage } from './PeriodMedia'
import { useAppDispatch } from '../store/hooks'
import { deletePeriod } from '../store/periodsThunks'
import { useAppSelector } from '../store/hooks'
import { asset } from '../api/media'

interface PeriodCardProps {
  period: PeriodTile
  score?: number
}

export function PeriodCard({ period, score }: PeriodCardProps) {
  const dispatch = useAppDispatch()
  const isAuth = useAppSelector((s) => s.user.isAuth)

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (window.confirm(`Удалить период «${period.title}»?`)) {
      dispatch(deletePeriod(period.id))
    }
  }

  return (
    <Card as={Link} to={`/feed/${period.id}`} className="tile-card">
      <PeriodImage url={period.image_url} alt={period.title} className="tile-image" />
      <div className="tile-info">
        <div className="tile-title">{period.title}</div>
        <div className="tile-revenue">Дней: {period.days_count}</div>
          {score !== undefined && <div className="tile-score">Схожесть: {score.toFixed(3)}</div>}
        <div className="tile-likes">
          <img src={asset('img/like.png')} alt="Лайк" />
          <span>{period.likes_count}</span>
        </div>
        {isAuth && period.is_mine === 1 && (
          <div className="tile-delete-form">
            <button type="button" className="tile-delete-btn" onClick={handleDelete}>
              Удалить
            </button>
          </div>
        )}
      </div>
    </Card>
  )
}
