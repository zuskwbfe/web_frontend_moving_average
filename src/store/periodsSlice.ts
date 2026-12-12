import { createSlice, isAnyOf, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit'
import type { PeriodTile } from '../api/api'
import {
  deletePeriod,
  fetchCurrentFeed,
  fetchFeedPeriod,
  fetchNextFeed,
  fetchPeriods,
  initFeed,
  likePeriod,
  type FeedView,
} from './periodsThunks'

type PeriodsState = {
  tiles: PeriodTile[]
  page: number
  pages: number
  total: number
  queryMs: number | null
  feed: FeedView | null
  loading: boolean
  error: string | null
  isMock: boolean
  feedReady: boolean // initFeed завершился: лента сформирована и кука выставлена
}

const initialState: PeriodsState = {
  tiles: [],
  page: 1,
  pages: 1,
  total: 0,
  queryMs: null,
  feed: null,
  loading: false,
  error: null,
  isMock: false,
  feedReady: false,
}

const actions = [
  fetchPeriods,
  fetchFeedPeriod,
  initFeed,
  fetchCurrentFeed,
  fetchNextFeed,
  likePeriod,
  deletePeriod,
] as const

const periodsSlice = createSlice({
  name: 'periods',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPeriods.fulfilled, (state, action) => {
        state.tiles = action.payload.tiles
        state.page = action.payload.page
        state.pages = action.payload.pages
        state.total = action.payload.total
        state.queryMs = action.payload.queryMs
        state.isMock = action.payload.isMock
      })
      .addCase(fetchFeedPeriod.fulfilled, (state, action) => {
        state.feed = action.payload.feed
        state.isMock = action.payload.isMock
      })
      .addCase(likePeriod.fulfilled, (state, action) => {
        const { id, like, likes_count } = action.payload
        if (state.feed && state.feed.id === id) {
          state.feed.likes_count = likes_count
          state.feed.is_liked = like
        }
        const tile = state.tiles.find((t) => t.id === id)
        if (tile) tile.likes_count = likes_count
      })
      .addCase(deletePeriod.fulfilled, (state, action) => {
        state.tiles = state.tiles.filter((t) => t.id !== action.payload)
      })
      .addMatcher(isFulfilled(initFeed, fetchCurrentFeed, fetchNextFeed), (state, action) => {
        state.feed = action.payload.feed
        state.isMock = action.payload.isMock
      })
      .addMatcher(isAnyOf(initFeed.fulfilled, initFeed.rejected), (state) => {
        state.feedReady = true
      })
      .addMatcher(isPending(...actions), (state) => {
        state.loading = true
        state.error = null
      })
      .addMatcher(isFulfilled(...actions), (state) => {
        state.loading = false
      })
      .addMatcher(isRejected(...actions), (state, action) => {
        state.loading = false
        state.error = action.error.message ?? 'Ошибка запроса'
      })
  },
})

export default periodsSlice.reducer
