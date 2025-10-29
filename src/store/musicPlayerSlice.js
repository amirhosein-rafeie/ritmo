import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentTrack: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 50,
  isVisible: false,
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
        state.isVisible = true;
      } else {
      
        state.currentTrack = newTrack;
        state.isPlaying = true;
        state.currentTime = 0;
        state.isVisible = true;
      }
    },
    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    stopTrack: (state) => {
      state.isPlaying = false;
      state.currentTrack = null;
      state.currentTime = 0;
      state.isVisible = false;
    },
    hidePlayer: (state) => {
      state.isVisible = false;
    },
    showPlayer: (state) => {
      state.isVisible = true;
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
  hidePlayer,
  showPlayer,
  setCurrentTime,
  setDuration,
  setVolume,
} = musicPlayerSlice.actions;

export default musicPlayerSlice.reducer;
