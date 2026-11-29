import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { api } from '../api/client'
import { mockFeed, mockTiles } from './mockData'

function isBackendDown(e: unknown): boolean {
  return axios.isAxiosError(e) && (!e.response || e.response.status >= 500)
}

function isGuest(getState: () => unknown): boolean {
  return !(getState() as { user: { isAuth: boolean } }).user.isAuth
}

const MOCK_ONLY = import.meta.env.VITE_MOCK_ONLY === 'true'

export const fetchPeriods = createAsyncThunk(
  'periods/fetchPeriods',
  async (minDays: number, { getState }) => {
    if (MOCK_ONLY) return { tiles: mockTiles(minDays), isMock: true }
    try {
      const { data } = await api.api.listPeriodsApiPeriodsGet({ min_days: minDays })
      return { tiles: data, isMock: false }
    } catch (e) {
      if (isBackendDown(e) && isGuest(getState)) {
        return { tiles: mockTiles(minDays), isMock: true }
      }
      throw e
    }
  },
)

export const fetchFeedPeriod = createAsyncThunk(
  'periods/fetchFeedPeriod',
  async ({ id, next }: { id: number | null; next: boolean }, { getState }) => {
    if (MOCK_ONLY) return { feed: mockFeed(id, next), isMock: true }
    try {
      const { data } =
        id === null
          ? await api.api.getFeedApiPeriodsFeedGet({ next })
          : await api.api.getFeedApiPeriodsFeedPeriodIdGet(id, { next })
      return { feed: data, isMock: false }
    } catch (e) {
      if (isBackendDown(e) && isGuest(getState)) {
        return { feed: mockFeed(id, next), isMock: true }
      }
      throw e
    }
  },
)

export const likePeriod = createAsyncThunk(
  'periods/likePeriod',
  async ({ id, like }: { id: number; like: 0 | 1 }) => {
    const { data } = await api.api.setLikeApiPeriodsPeriodIdLikePost(id, { like })
    return { id, like, likes_count: data.likes_count }
  },
)

export const deletePeriod = createAsyncThunk(
  'periods/deletePeriod',
  async (id: number) => {
    await api.api.deletePeriodApiPeriodsPeriodIdDelete(id)
    return id
  },
)
