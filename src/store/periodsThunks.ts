import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import { api } from '../api/client'
import type { FeedCard, PeriodFeed } from '../api/api'
import { mockFeed, mockPage } from './mockData'

export const PAGE_LIMIT = 10 // карточек на странице плитки

// Карточка ленты: период + (если лента из Redis) номер в сотне
export type FeedView = PeriodFeed & { number?: number; size?: number; batch?: number }

function isBackendDown(e: unknown): boolean {
  return axios.isAxiosError(e) && (!e.response || e.response.status >= 500)
}

function isGuest(getState: () => unknown): boolean {
  return !(getState() as { user: { isAuth: boolean } }).user.isAuth
}

const MOCK_ONLY = import.meta.env.VITE_MOCK_ONLY === 'true'

export const fetchPeriods = createAsyncThunk(
  'periods/fetchPeriods',
  async ({ minDays, page }: { minDays: number; page: number }, { getState }) => {
    if (MOCK_ONLY) return { ...mockPage(minDays, page, PAGE_LIMIT), isMock: true }
    try {
      const { data } = await api.api.listPeriodsApiPeriodsGet({
        min_days: minDays,
        page,
        limit: PAGE_LIMIT,
      })
      return {
        tiles: data.items,
        page: data.page,
        pages: data.pages,
        total: data.total,
        queryMs: data.query_ms as number | null,
        isMock: false,
      }
    } catch (e) {
      if (isBackendDown(e) && isGuest(getState)) {
        return { ...mockPage(minDays, page, PAGE_LIMIT), isMock: true }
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

// ---- Лента из Redis: 100 случайных карточек для сессии ----

function cardToFeed(c: FeedCard): FeedView {
  return {
    id: c.id,
    title: c.title,
    description: c.description ?? '',
    order_number: c.order_number ?? 0,
    days_count: c.days_count ?? 0,
    video_url: c.video_url,
    likes_count: c.likes_count,
    is_liked: c.is_liked,
    number: c.number,
    size: c.size,
    batch: c.batch,
  }
}

function feedThunk(name: string, call: () => Promise<{ data: FeedCard }>, next: boolean) {
  return createAsyncThunk(`periods/${name}`, async (_: void, { getState }) => {
    const prevId = (getState() as { periods: { feed: { id: number } | null } }).periods.feed?.id ?? null
    if (MOCK_ONLY) return { feed: mockFeed(prevId, next) as FeedView, isMock: true }
    try {
      const { data } = await call()
      return { feed: cardToFeed(data), isMock: false }
    } catch (e) {
      if (isBackendDown(e) && isGuest(getState)) {
        return { feed: mockFeed(prevId, next) as FeedView, isMock: true }
      }
      throw e
    }
  })
}

// при загрузке приложения: формирует ленту в Redis (если её ещё нет)
export const initFeed = feedThunk('initFeed', () => api.api.buildFeedApiFeedPost(), false)
// текущая карточка ленты
export const fetchCurrentFeed = feedThunk('fetchCurrentFeed', () => api.api.currentCardApiFeedCurrentGet(), false)
// следующая карточка; после сотой бэкенд формирует новую сотню
export const fetchNextFeed = feedThunk('fetchNextFeed', () => api.api.nextCardApiFeedNextPost(), true)
