import { createSlice, isFulfilled, isPending, isRejected } from '@reduxjs/toolkit'
import type { PeriodFeed, PeriodTile } from '../api/api'
import { deletePeriod, fetchFeedPeriod, fetchPeriods, likePeriod } from './periodsThunks'

type PeriodsState = {
  tiles: PeriodTile[]
  feed: PeriodFeed | null
  loading: boolean
  error: string | null
  isMock: boolean
}

const initialState: PeriodsState = {
  tiles: [],
  feed: null,
  loading: false,
  error: null,
  isMock: false,
}

const actions = [fetchPeriods, fetchFeedPeriod, likePeriod, deletePeriod] as const

const periodsSlice = createSlice({
  name: 'periods',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPeriods.fulfilled, (state, action) => {
        state.tiles = action.payload.tiles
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
