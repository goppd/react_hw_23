import { createSlice } from '@reduxjs/toolkit'

const tokenFromStorage = localStorage.getItem('token')

const initialState = {
  user: tokenFromStorage ? { email: 'test@test.com' } : null,
  token: tokenFromStorage,
  isAuth: !!tokenFromStorage,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state) {
      const fakeToken = 'fake-jwt-token'

      state.token = fakeToken
      state.user = { email: 'test@test.com' }
      state.isAuth = true

      localStorage.setItem('token', fakeToken)
    },

    logout(state) {
      state.user = null
      state.token = null
      state.isAuth = false

      localStorage.removeItem('token')
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
