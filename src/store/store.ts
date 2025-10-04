import { configureStore } from '@reduxjs/toolkit';
import productReducer from './productSlice';
import reportReducer from './reportSlice';
import lostReducer from './lostSlice';
import recycleReducer from './recycleSlice';
import resteReducer from './resteSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
    report: reportReducer,
    lost: lostReducer,
    recycle: recycleReducer,
    reste: resteReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 