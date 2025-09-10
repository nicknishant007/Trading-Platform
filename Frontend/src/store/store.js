import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../slices/authSlice.js';
import marketReducer from '../slices/marketSlice.js';
import transactionReducer from '../slices/transactionSlice.js';
import userReducer from '../slices/userSlice.js';
import uiReducer from '../slices/uiSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    market: marketReducer,
    transactions: transactionReducer,
    user: userReducer,
    ui: uiReducer,
  },
  devTools: import.meta.env.MODE !== 'production',
});
