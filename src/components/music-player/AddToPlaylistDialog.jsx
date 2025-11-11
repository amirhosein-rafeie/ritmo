import { Button, Dialog, DialogActions, DialogContent, DialogTitle, List, ListItemButton, ListItemText, TextField, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addTrackToPlaylist, createPlaylist } from "../../store/playlistsSlice";
import { useState } from "react";

const AddToPlaylistDialog = ({ open, onClose, track }) => {
	const dispatch = useDispatch();
	const playlists = useSelector((s) => s.playlists.playlists);
	const [creating, setCreating] = useState(false);
	const [newName, setNewName] = useState("");

	const handleAddTo = (playlistId) => {
		if (!track) return;
		dispatch(addTrackToPlaylist({ playlistId, track }));
		onClose();
	};

	const handleCreate = () => {
		if (!newName.trim()) return;
		const action = createPlaylist(newName.trim());
		dispatch(action);
		setNewName("");
		setCreating(false);
		dispatch(addTrackToPlaylist({ playlistId: action.payload.id, track }));
		onClose();
	};

	return (
		<Dialog open={open} onClose={onClose} fullWidth maxWidth="xs" PaperProps={{ sx: { bgcolor: "background.paper", direction: "rtl" } }}>
			<DialogTitle sx={{ fontFamily: "Vazirmatn" }}>افزودن به پلی‌لیست</DialogTitle>
			<DialogContent dividers sx={{ pt: 2 }}>
				{!creating ? (
					<>
						<Button
							variant="contained"
							onClick={() => setCreating(true)}
							sx={{ mb: 3, bgcolor: "#ED265D", textTransform: "none", borderRadius: "8px", "&:hover": { opacity: 0.9, bgcolor: "#ED265D" } }}
						>
							ساخت پلی‌لیست جدید
						</Button>
						{playlists.length === 0 ? (
							<Typography sx={{ color: "gray", fontFamily: "Vazirmatn" }}>
								هیچ پلی‌لیستی وجود ندارد.
							</Typography>
						) : (
							<List dense sx={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%" }}>
								{playlists.map((p) => (
									<ListItemButton
										key={p.id}
										onClick={() => handleAddTo(p.id)}
										sx={{
											borderRadius: "8px",
											background: "linear-gradient(90deg, rgba(33, 35, 40, 0) 45%, rgba(237, 38, 93, 0.35) 100%)",
											borderRight: "4px solid #ED265D",
											height: "56px",
											pr: "23px",
											pl: "23px",
											justifyContent: "flex-start",
											"& .MuiListItemText-primary": { color: "#ED265D" },
											"&:hover": {
												background:
													"linear-gradient(90deg, rgba(33, 35, 40, 0) 45%, rgba(237, 38, 93, 0.45) 100%)"
											}
										}}
									>
										<span
											style={{
												display: "flex",
												alignItems: "center",
												justifyContent: "space-between",
												width: "100%",
												gap: 12
											}}
										>
											<span style={{ display: "flex", alignItems: "center", gap: 8 }}>
												<span style={{ fontFamily: "Vazirmatn", fontWeight: 600 }}>{p.name}</span>
											</span>
											<span style={{ fontFamily: "Vazirmatn", color: "#C7CBD8" }}>{`${p.tracks.length} ترک`}</span>
										</span>
									</ListItemButton>
								))}
							</List>
						)}
					</>
				) : (
					<>
						<TextField
							fullWidth
							placeholder="نام پلی‌لیست"
							variant="outlined"
							value={newName}
							onChange={(e) => setNewName(e.target.value)}
							size="small"
							InputLabelProps={{ shrink: false }}
							sx={{
								"& .MuiInputLabel-root": { display: "none" },
								"& .MuiOutlinedInput-root": {
									borderRadius: "8px",
									background: "rgba(255,255,255,0.08)",
									color: "white",
									"& fieldset": { borderColor: "rgba(255,255,255,0.15)" },
									"&:hover fieldset": { borderColor: "rgba(255,255,255,0.35)" },
									"&.Mui-focused fieldset": { borderColor: "rgba(255,255,255,0.45)" }
								},
								"& .MuiInputBase-input": { color: "white", direction: "rtl", "::placeholder": { color: "rgba(255,255,255,0.7)" } }
							}}
						/>
					</>
				)}
			</DialogContent>
			<DialogActions sx={{ gap: "12px", px: 2 }}>
				<Button onClick={onClose} variant="contained" sx={{ bgcolor: "#ED265D", textTransform: "none", borderRadius: "8px", "&:hover": { opacity: 0.9, bgcolor: "#ED265D" } }}>
					بستن
				</Button>
				{creating ? (
					<Button onClick={handleCreate} variant="contained" sx={{ bgcolor: "#ED265D", textTransform: "none", borderRadius: "8px", "&:hover": { opacity: 0.9, bgcolor: "#ED265D" } }}>
						ساخت و افزودن
					</Button>
				) : null}
			</DialogActions>
		</Dialog>
	);
};

export default AddToPlaylistDialog;
