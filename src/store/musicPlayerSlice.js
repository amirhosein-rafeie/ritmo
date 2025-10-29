import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 50,
};

const musicPlayerSlice = createSlice({
  name: 'musicPlayer',
  initialState,
  reducers: {
    playTrack: (state, action) => {
      const newTrack = action.payload;
     
      if (state.currentTrack && 
          state.currentTrack.audio === newTrack.audio && 
          state.currentTrack.title === newTrack.title) {
        state.isPlaying = true;
      } else {
      
        state.currentTrack = newTrack;
        state.isPlaying = true;
        state.currentTime = 0;
      }
    },
    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    stopTrack: (state) => {
      state.isPlaying = false;
      state.currentTrack = null;
      state.currentTime = 0;
    },
    setCurrentTime: (state, action) => {
      state.currentTime = action.payload;
    },
    setDuration: (state, action) => {
      state.duration = action.payload;
    },
    setVolume: (state, action) => {
      state.volume = action.payload;
    },
  },
});

export const {
  playTrack,
  togglePlayPause,
  stopTrack,
  setCurrentTime,
  setDuration,
  setVolume,
} = musicPlayerSlice.actions;

export default musicPlayerSlice.reducer;
