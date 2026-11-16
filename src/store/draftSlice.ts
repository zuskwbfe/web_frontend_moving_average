import { createSlice, isAnyOf } from '@reduxjs/toolkit'
import type { PeriodDetail } from '../api/api'
import { createPeriod, fetchDraft, publishPeriod } from './draftThunks'
import { clearUser } from './userSlice'

interface DraftState {
  draft: PeriodDetail | null
  loading: boolean
  error: string | null
}

const initialState: DraftState = { draft: null, loading: false, error: null }

const draftSlice = createSlice({
  name: 'draft',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDraft.fulfilled, (s, a) => { s.draft = a.payload })
      .addCase(createPeriod.fulfilled, (s, a) => { s.draft = a.payload })
      .addCase(publishPeriod.fulfilled, (s) => { s.draft = null })
      .addCase(clearUser, () => initialState)
      .addMatcher(
        isAnyOf(fetchDraft.pending, createPeriod.pending, publishPeriod.pending),
        (s) => { s.loading = true; s.error = null },
      )
      .addMatcher(
        isAnyOf(fetchDraft.fulfilled, createPeriod.fulfilled, publishPeriod.fulfilled),
        (s) => { s.loading = false },
      )
      .addMatcher(
        isAnyOf(fetchDraft.rejected, createPeriod.rejected, publishPeriod.rejected),
        (s, a) => { s.loading = false; s.error = (a.payload as string) ?? 'Ошибка' },
      )
  },
})

export default draftSlice.reducer
