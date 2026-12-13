import { configureStore } from '@reduxjs/toolkit'
import filterReducer from './filterSlice'
import periodsReducer from './periodsSlice'
import userReducer from './userSlice'
import draftReducer from './draftSlice'
import searchReducer from './searchSlice'

export const store = configureStore({
  reducer: {
    filter: filterReducer,
    user: userReducer,
    periods: periodsReducer,
    draft: draftReducer,
    search: searchReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
