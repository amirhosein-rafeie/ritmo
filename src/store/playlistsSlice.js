import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
	playlists: [],
	activePlaylistId: null
};

const playlistsSlice = createSlice({
	name: 'playlists',
	initialState,
	reducers: {
		createPlaylist: {
			reducer(state, action) {
				const { id, name } = action.payload;
				state.playlists.push({ id, name, tracks: [] });
				state.activePlaylistId = id;
			},
			prepare(name) {
				return { payload: { id: nanoid(), name } };
			}
		},
		deletePlaylist(state, action) {
			const id = action.payload;
			state.playlists = state.playlists.filter((p) => p.id !== id);
			if (state.activePlaylistId === id) {
				state.activePlaylistId = null;
			}
		},
		renamePlaylist(state, action) {
			const { id, name } = action.payload;
			const playlist = state.playlists.find((p) => p.id === id);
			if (playlist) {
				playlist.name = name;
			}
		},
		setActivePlaylist(state, action) {
			state.activePlaylistId = action.payload;
		},
		addTrackToPlaylist(state, action) {
			const { playlistId, track } = action.payload;
			const playlist = state.playlists.find((p) => p.id === playlistId);
			if (!playlist) return;
			const exists = playlist.tracks.some(
				(t) => t.audio === track.audio && t.title === track.title
			);
			if (!exists) {
				playlist.tracks.push(track);
			}
		},
		removeTrackFromPlaylist(state, action) {
			const { playlistId, audio, title } = action.payload;
			const playlist = state.playlists.find((p) => p.id === playlistId);
			if (!playlist) return;
			playlist.tracks = playlist.tracks.filter(
				(t) => !(t.audio === audio && t.title === title)
			);
		}
	}
});

export const {
	createPlaylist,
	deletePlaylist,
	renamePlaylist,
	setActivePlaylist,
	addTrackToPlaylist,
	removeTrackFromPlaylist
} = playlistsSlice.actions;

export default playlistsSlice.reducer;
