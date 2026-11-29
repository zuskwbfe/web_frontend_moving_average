import { useEffect } from 'react'
import { DaysFilter } from '../components/DaysFilter'
import { PeriodCard } from '../components/PeriodCard'
import { applyFilter, setSliderValue } from '../store/filterSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchPeriods } from '../store/periodsThunks'
import { createPortal } from 'react-dom'

export function TilesPage() {
  const dispatch = useAppDispatch()
  const { sliderValue, minDays } = useAppSelector((state) => state.filter)
  const { tiles, loading, isMock } = useAppSelector((state) => state.periods)
  const isAuth = useAppSelector((state) => state.user.isAuth)

  useEffect(() => {
    document.title = 'AM Forecast – Плитка'
  }, [])

  useEffect(() => {
    dispatch(fetchPeriods(minDays))
  }, [dispatch, minDays, isAuth])

  return (
    <>
    {isMock &&
      createPortal(
        <div className="mock-notice">Бэкенд недоступен, показаны данные из mock</div>,
        document.body,
      )}
      <DaysFilter
        value={sliderValue}
        onChange={(value) => dispatch(setSliderValue(value))}
        onApply={() => dispatch(applyFilter())}
      />
      <div className="filter-current-value">Минимальное количество дней: {minDays}</div>

      <div className="tile-grid">
        {tiles.map((p) => (
          <PeriodCard key={p.id} period={p} />
        ))}
      </div>
      {!loading && tiles.length === 0 && <p className="empty-message">Периодов не найдено</p>}
    </>
  )
}
