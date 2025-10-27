import { createSlice } from '@reduxjs/toolkit'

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
      const { user, token, refresh } = action.payload
      state.user = user
      state.token = token
      state.refresh = refresh
      state.isAuthenticated = true
    },
    updateUser: (state, action) => {
      state.user = action.payload;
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
