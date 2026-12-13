import { useRef } from 'react'
import { Button, Form, ProgressBar } from 'react-bootstrap'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { resetSearch, setThreshold, setTopK } from '../store/searchSlice'
import { searchByImage } from '../store/searchThunks'

// Поиск карточек текущей страницы по загруженной картинке (SigLIP, transformers.js)
export function ImageSearchPanel() {
  const dispatch = useAppDispatch()
  const fileRef = useRef<HTMLInputElement>(null)
  const { preview, status, progress, error, threshold, topK, scores } = useAppSelector((s) => s.search)
  const busy = status === 'loading' || status === 'searching'

  const handleReset = () => {
    dispatch(resetSearch())
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="image-search">
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) dispatch(searchByImage(file))
        }}
      />

      <div className="image-search-top">
        {preview ? (
          <img src={preview} alt="Запрос" className="image-search-preview" />
        ) : (
          <div className="image-search-preview image-search-empty">Нет фото</div>
        )}
        <div className="image-search-buttons">
          <Button size="sm" disabled={busy} onClick={() => fileRef.current?.click()}>
            Найти по картинке
          </Button>
          <Button size="sm" variant="outline-danger" disabled={!preview || busy} onClick={handleReset}>
            Сбросить
          </Button>
        </div>
      </div>

      {status === 'loading' && (
        <>
          <div className="image-search-note">Загрузка нейросети (первый раз дольше)…</div>
          <ProgressBar now={progress} label={`${Math.round(progress)}%`} animated />
        </>
      )}
      {status === 'searching' && <div className="image-search-note">Считаем эмбеддинги…</div>}
      {status === 'error' && <div className="image-search-error">{error}</div>}

      <div className="image-search-param">
        <span>Порог схожести</span>
        <b>{threshold.toFixed(3)}</b>
      </div>
      <Form.Range
        min={0}
        max={0.9}
        step={0.005}
        value={threshold}
        onChange={(e) => dispatch(setThreshold(Number(e.target.value)))}
      />

      <div className="image-search-param">
        <span>TopK (максимум результатов)</span>
        <Form.Control
          type="number"
          size="sm"
          min={1}
          max={10}
          value={topK}
          className="image-search-topk"
          onChange={(e) => dispatch(setTopK(Math.max(1, Number(e.target.value) || 1)))}
        />
      </div>

      {scores && <div className="image-search-note">Поиск только по карточкам этой страницы</div>}
    </div>
  )
}
