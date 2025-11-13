import { configureStore, combineReducers } from '@reduxjs/toolkit'
import authReducer, { logout } from './authSlice'
import walletReducer from './walletSlice'
import wishlistReducer from './wishlistSlice'
import storage from 'redux-persist/lib/storage'
import { persistStore, persistReducer } from 'redux-persist'



const appReducer = combineReducers({
  auth: authReducer,
  wallet: walletReducer,
  wishlist: wishlistReducer,
});


const rootReducer = (state, action) => {
  if (action.type === logout.type) {
    storage.removeItem('persist:root')
    return appReducer(undefined, action)
  }
  return appReducer(state, action)
}

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth']
};
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  // reducer: {
  //   auth: authReducer
  // }
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  })
});

export const persistor = persistStore(store);
