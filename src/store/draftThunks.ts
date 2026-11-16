import { createAsyncThunk } from '@reduxjs/toolkit'
import { isAxiosError } from 'axios'
import { api } from '../api/client'
import type { BodyCreatePeriodApiPeriodsPost, PeriodPublish } from '../api/api'
import { DEFAULT_IMAGE, DEFAULT_VIDEO } from '../api/media'

const errorText = (e: unknown): string => {
  if (isAxiosError(e)) {
    const detail = e.response?.data?.detail
    if (typeof detail === 'string') return detail
    if (e.response?.status === 401) return 'Войдите, чтобы добавлять периоды'
    if (!e.response || e.response.status >= 500) return 'Сервер недоступен'
  }
  return 'Не удалось выполнить запрос'
}

// Получить текущий черновик пользователя
export const fetchDraft = createAsyncThunk(
  'draft/fetchDraft',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.api.getDraftApiPeriodsDraftGet()
      return res.data ?? null
    } catch (e) {
      if (isAxiosError(e) && e.response?.status === 404) return null
      return rejectWithValue(errorText(e))
    }
  },
)

const defaultFile = async (url: string, name: string): Promise<File> => {
  const blob = await (await fetch(url)).blob()
  return new File([blob], name, { type: blob.type })
}

export const createPeriod = createAsyncThunk(
  'draft/createPeriod',
  async (
    p: { title: string; image: File | null; video: File | null },
    { rejectWithValue },
  ) => {
    try {
      const image = p.image ?? (await defaultFile(DEFAULT_IMAGE, 'default.png'))
      const video = p.video ?? (await defaultFile(DEFAULT_VIDEO, 'default.mp4'))
      const body: BodyCreatePeriodApiPeriodsPost = {
        title: p.title,
        image,
        video,
      }
      const res = await api.api.createPeriodApiPeriodsPost(body)
      return res.data
    } catch (e) {
      return rejectWithValue(errorText(e))
    }
  },
)

export const publishPeriod = createAsyncThunk(
  'draft/publishPeriod',
  async (p: { id: number; data: PeriodPublish }, { rejectWithValue }) => {
    try {
      const res = await api.api.publishPeriodApiPeriodsPeriodIdPut(p.id, p.data)
      return res.data
    } catch (e) {
      return rejectWithValue(errorText(e))
    }
  },
)
