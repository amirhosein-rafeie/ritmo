import { configureStore } from '@reduxjs/toolkit';
import musicPlayerReducer from './musicPlayerSlice';

export const store = configureStore({
  reducer: {
    musicPlayer: musicPlayerReducer,
  },
});
