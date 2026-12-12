import { PERIODS } from '../mock/periods'
import type { PeriodFeed, PeriodTile } from '../api/api'

export function mockTiles(minDays: number): PeriodTile[] {
  return PERIODS.filter((p) => p.days_count >= minDays).map((p) => ({
    id: p.id,
    title: p.title,
    days_count: p.days_count,
    image_url: p.image_url ?? '',
    likes_count: p.likes_count,
    is_mine: 0,
  }))
}

export function mockFeed(id: number | null, next: boolean): PeriodFeed {
  let i = id === null ? 0 : PERIODS.findIndex((p) => p.id === id)
  if (i < 0) i = 0
  if (next) i = (i + 1) % PERIODS.length
  const p = PERIODS[i]
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    order_number: p.order_number,
    days_count: p.days_count,
    video_url: p.video_url ?? '',
    likes_count: p.likes_count,
    is_liked: 0,
  }
}

// Страница mock-плитки: та же форма, что у настоящего ответа GET /api/periods
export function mockPage(minDays: number, page: number, limit: number) {
  const all = mockTiles(minDays)
  const pages = Math.max(1, Math.ceil(all.length / limit))
  const current = Math.min(page, pages)
  return {
    tiles: all.slice((current - 1) * limit, current * limit),
    page: current,
    pages,
    total: all.length,
    queryMs: null as number | null,
  }
}
