import { useEffect, useMemo } from 'react'
import { Pagination } from 'react-bootstrap'
import { DaysFilter } from '../components/DaysFilter'
import { PeriodCard } from '../components/PeriodCard'
import { applyFilter, setPage, setSliderValue } from '../store/filterSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchPeriods } from '../store/periodsThunks'
import { createPortal } from 'react-dom'
import { ImageSearchPanel } from '../components/ImageSearchPanel'

export function TilesPage() {
  const dispatch = useAppDispatch()
  const { sliderValue, minDays, page } = useAppSelector((state) => state.filter)
  const { tiles, loading, isMock, pages, total, queryMs } = useAppSelector((state) => state.periods)
  const isAuth = useAppSelector((state) => state.user.isAuth)
  const { scores, threshold, topK } = useAppSelector((state) => state.search)

  useEffect(() => {
    document.title = 'AM Forecast – Плитка'
  }, [])

  useEffect(() => {
    dispatch(fetchPeriods({ minDays, page }))
  }, [dispatch, minDays, page, isAuth])

  // после поиска по картинке: карточки страницы выше порога, лучшие TopK по убыванию схожести
  const visibleTiles = useMemo(() => {
    if (!scores) return tiles
    return tiles
      .filter((t) => (scores[t.id] ?? -1) >= threshold)
      .sort((a, b) => scores[b.id] - scores[a.id])
      .slice(0, topK)
  }, [tiles, scores, threshold, topK])

  // окно номеров страниц вокруг текущей (страниц может быть тысячи)
  const from = Math.max(1, page - 2)
  const to = Math.min(pages, page + 2)
  const numbers: number[] = []
  for (let n = from; n <= to; n++) numbers.push(n)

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
      <div className="filter-current-value">
        Найдено: {total}
        {queryMs !== null && <> · Время запроса: {queryMs} мс</>}
      </div>

      <ImageSearchPanel />

      <div className="tile-grid">
        {visibleTiles.map((p) => (
          <PeriodCard key={p.id} period={p} score={scores ? scores[p.id] : undefined} />
        ))}
      </div>
      {pages > 1 && (
        <Pagination className="justify-content-center mt-3">
          <Pagination.First disabled={page === 1} onClick={() => dispatch(setPage(1))} />
          <Pagination.Prev disabled={page === 1} onClick={() => dispatch(setPage(page - 1))} />
          {from > 1 && <Pagination.Ellipsis disabled />}
          {numbers.map((n) => (
            <Pagination.Item key={n} active={n === page} onClick={() => dispatch(setPage(n))}>
              {n}
            </Pagination.Item>
          ))}
          {to < pages && <Pagination.Ellipsis disabled />}
          <Pagination.Next disabled={page === pages} onClick={() => dispatch(setPage(page + 1))} />
          <Pagination.Last disabled={page === pages} onClick={() => dispatch(setPage(pages))} />
        </Pagination>
      )}
      {!loading && visibleTiles.length === 0 && (
        <p className="empty-message">
          {scores ? 'Ни одна карточка страницы не прошла порог схожести' : 'Периодов не найдено'}
        </p>
      )}
    </>
  )
}
