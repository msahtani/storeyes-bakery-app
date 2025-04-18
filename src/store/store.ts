import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';
import reportReducer from './slices/reportSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    reports: reportReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 