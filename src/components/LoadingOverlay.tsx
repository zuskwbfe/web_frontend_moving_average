import { Spinner } from 'react-bootstrap'
import { useAppSelector } from '../store/hooks'

function LoadingOverlay() {
  const loading = useAppSelector((s) => s.periods.loading || s.draft.loading)
  if (!loading) return null
  return (
    <div className="loading-overlay">
      <Spinner animation="border" />
    </div>
  )
}

export default LoadingOverlay
