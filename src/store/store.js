import { configureStore } from '@reduxjs/toolkit';
import musicPlayerReducer from './musicPlayerSlice';
import playlistsReducer from './playlistsSlice';

export const store = configureStore({
  reducer: {
    musicPlayer: musicPlayerReducer,
    playlists: playlistsReducer,
  },
});
