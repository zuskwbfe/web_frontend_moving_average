import { createSlice } from '@reduxjs/toolkit'
import { clearUser } from './userSlice'

type FilterState = {
  sliderValue: number // положение ползунка
  minDays: number // применённый фильтр (после «Найти»)
}

const initialState: FilterState = {
  sliderValue: 0,
  minDays: 0,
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
    },
  },
  extraReducers: (builder) => {
    // при выходе пользователя фильтр сбрасывается
    builder.addCase(clearUser, () => initialState)
  },
})

export const { setSliderValue, applyFilter } = filterSlice.actions
export default filterSlice.reducer
