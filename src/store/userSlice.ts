import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

type UserState = {
  isAuth: boolean
  login: string | null
}

const initialState: UserState = {
  isAuth: false,
  login: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<string>) {
      state.isAuth = true
      state.login = action.payload
    },
    clearUser(state) {
      state.isAuth = false
      state.login = null
    },
  },
})

export const { setUser, clearUser } = userSlice.actions
export default userSlice.reducer
