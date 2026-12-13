import { createSlice } from '@reduxjs/toolkit'
import { fetchPeriods } from './periodsThunks'

export type SearchStatus = 'idle' | 'loading' | 'searching' | 'done' | 'error'

type SearchState = {
  embeddings: Record<number, number[]> // кэш эмбеддингов текстов: id карточки -> вектор
  scores: Record<number, number> | null // схожесть картинки с каждой карточкой страницы
  preview: string | null // картинка запроса (object URL)
  threshold: number // порог схожести
  topK: number // максимум результатов
  status: SearchStatus
  progress: number // загрузка нейросети, %
  error: string | null
}

const initialState: SearchState = {
  embeddings: {},
  scores: null,
  preview: null,
  threshold: 0.05,
  topK: 3,
  status: 'idle',
  progress: 0,
  error: null,
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setThreshold(state, action: { payload: number }) {
      state.threshold = action.payload
    },
    setTopK(state, action: { payload: number }) {
      state.topK = action.payload
    },
    setProgress(state, action: { payload: number }) {
      state.progress = action.payload
    },
    searchStarted(state, action: { payload: string }) {
      state.preview = action.payload
      state.scores = null
      state.status = 'loading'
      state.error = null
    },
    searchStage(state, action: { payload: SearchStatus }) {
      state.status = action.payload
    },
    addEmbeddings(state, action: { payload: Record<number, number[]> }) {
      Object.assign(state.embeddings, action.payload)
    },
    searchDone(state, action: { payload: Record<number, number> }) {
      state.scores = action.payload
      state.status = 'done'
    },
    searchFailed(state, action: { payload: string }) {
      state.status = 'error'
      state.error = action.payload
    },
    resetSearch(state) {
      state.scores = null
      state.preview = null
      state.status = 'idle'
      state.error = null
    },
  },
  extraReducers: (builder) => {
    // поиск работает только по карточкам текущей страницы:
    // при смене страницы или фильтра результат сбрасывается (кэш эмбеддингов остаётся)
    builder.addCase(fetchPeriods.pending, (state) => {
      state.scores = null
      state.preview = null
      state.status = 'idle'
      state.error = null
    })
  },
})

export const {
  setThreshold,
  setTopK,
  setProgress,
  searchStarted,
  searchStage,
  addEmbeddings,
  searchDone,
  searchFailed,
  resetSearch,
} = searchSlice.actions
export default searchSlice.reducer
