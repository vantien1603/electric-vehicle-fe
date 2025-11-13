import { createSlice } from '@reduxjs/toolkit'
import { jwtDecode } from 'jwt-decode'

const initialState = {
  user: null,
  token: null,
  refresh: null,
  isAuthenticated: false
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { token, refresh } = action.payload
      state.token = token
      state.refresh = refresh

      try {
        const decoded = jwtDecode(token)
        state.user = {
          userId: decoded.userId,
          fullName: decoded.fullName,
          email: decoded.sub,
          roleName: decoded.roleName,
          avatarUrl: decoded.avatarUrl
        }
      } catch (err) {
        console.error('Invalid token', err)
        state.user = null
      }

      state.isAuthenticated = !!state.user
    },

    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload }
    },

    logout: (state) => {
      state.user = null
      state.token = null
      state.refresh = null
      state.isAuthenticated = false
    }
  }
})

export const { setCredentials, updateUser, logout } = authSlice.actions
export default authSlice.reducer
