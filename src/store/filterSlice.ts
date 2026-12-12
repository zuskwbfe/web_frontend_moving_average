import { createSlice } from '@reduxjs/toolkit'
import { clearUser } from './userSlice'

type FilterState = {
  sliderValue: number // положение ползунка
  minDays: number // применённый фильтр (после «Найти»)
  page: number // текущая страница плитки, с 1
}

const initialState: FilterState = {
  sliderValue: 0,
  minDays: 0,
  page: 1,
}

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setSliderValue(state, action: { payload: number }) {
      state.sliderValue = action.payload
    },
    applyFilter(state) {
      state.minDays = state.sliderValue
      state.page = 1 // после нового фильтра начинаем с первой страницы
    },
    setPage(state, action: { payload: number }) {
      state.page = action.payload
    },
  },
  extraReducers: (builder) => {
    // при выходе пользователя фильтр сбрасывается
    builder.addCase(clearUser, () => initialState)
  },
})

export const { setSliderValue, applyFilter, setPage } = filterSlice.actions
export default filterSlice.reducer
