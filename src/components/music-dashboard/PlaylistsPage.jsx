import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, List, ListItem, ListItemButton, ListItemText, TextField, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Add, Delete, Search } from "@mui/icons-material";
import { createPlaylist, deletePlaylist, removeTrackFromPlaylist, setActivePlaylist } from "../../store/playlistsSlice";
import { playTrack } from "../../store/musicPlayerSlice";
import { useState } from "react";

const PlaylistsPage = () => {
	const dispatch = useDispatch();
	const playlists = useSelector((s) => s.playlists.playlists);
	const activePlaylistId = useSelector((s) => s.playlists.activePlaylistId);
	const [createOpen, setCreateOpen] = useState(false);
	const [newName, setNewName] = useState("");
	const [searchQuery, setSearchQuery] = useState("");

	const activePlaylist = playlists.find((p) => p.id === activePlaylistId) || null;

	const handleCreate = () => {
		if (!newName.trim()) return;
		dispatch(createPlaylist(newName.trim()));
		setNewName("");
		setCreateOpen(false);
	};

	return (
		<Box sx={{ width: "1196px", margin: "0 auto", direction: "rtl", display: "flex", flexDirection: "column", gap: "24px" }}>
			<Box
				sx={{
					width: "100%",
					minHeight: "40px",
					display: "flex",
					alignItems: "center",
					gap: "16px"
				}}
			>
				<Typography
					sx={{
						fontFamily: "Vazirmatn",
						fontWeight: 700,
						fontSize: "20px",
						lineHeight: "150%",
						textAlign: "right"
					}}
				>
					پلی لیست ها
				</Typography>

				<Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
					<Box sx={{ width: "527px", height: "48px", position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
						<TextField
							placeholder="جستجو براساس نام پلی‌لیست"
							variant="outlined"
							fullWidth
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							sx={{
								"& .MuiOutlinedInput-root": {
									height: "48px",
									bgcolor: "#14161A",
									borderRadius: "8px",
									"& fieldset": {
										border: "none",
									},
									"&:hover fieldset": {
										border: "none",
									},
									"&.Mui-focused fieldset": {
										border: "none",
									},
								},
								"& .MuiInputBase-input": {
									fontFamily: "Pelak",
									fontWeight: 500,
									fontSize: "14px",
									lineHeight: "150%",
									color: "#9DA3B4",
									textAlign: "right",
									padding: "16px 40px 16px 8px",
									"&::placeholder": {
										color: "#9DA3B4",
										opacity: 1,
									},
								},
							}}
						/>
						<Box
							sx={{
								position: "absolute",
								right: "16px",
								top: "50%",
								transform: "translateY(-50%)",
								width: "17px",
								height: "17px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								color: "#9DA3B4",
							}}
						>
							<Search sx={{ fontSize: "17px" }} />
						</Box>
					</Box>
				</Box>

				<Button
					variant="contained"
					onClick={() => setCreateOpen(true)}
					sx={{ bgcolor: "#ED265D", textTransform: "none", borderRadius: "8px", px: 2, minWidth: "160px", "&:hover": { opacity: 0.9, bgcolor: "#ED265D" } }}
				>
					<Box sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
						<Typography sx={{ fontFamily: "Vazirmatn", fontWeight: 600 }}>ساخت جدید</Typography>
						<Add sx={{ fontSize: 20 }} />
					</Box>
				</Button>
			</Box>

			<Box sx={{ width: "100%", display: "flex", gap: "24px" }}>
				<Box sx={{ width: "340px", bgcolor: "#101113", borderRadius: "8px", p: "16px", height: "fit-content" }}>
					<List dense sx={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px" }}>
						{playlists.length === 0 && (
							<Typography sx={{ color: "gray", px: 1 }}>هنوز پلی‌لیستی ساخته نشده است.</Typography>
						)}
						{playlists
							.filter((p) => p.name.toLowerCase().includes(searchQuery.trim().toLowerCase()))
							.map((p) => (
							<ListItem
								key={p.id}
								disablePadding
								secondaryAction={
									<IconButton edge="end" aria-label="delete" onClick={() => dispatch(deletePlaylist(p.id))}>
										<Delete sx={{ color: "#C7CBD8" }} />
									</IconButton>
								}
							>
								<ListItemButton
									selected={activePlaylistId === p.id}
									onClick={() => dispatch(setActivePlaylist(p.id))}
									sx={{
										borderRadius: "8px",
										borderRight: activePlaylistId === p.id ? "4px solid #ED265D" : "4px solid transparent",
										background:
											activePlaylistId === p.id
												? "linear-gradient(90deg, rgba(33, 35, 40, 0) 45%, rgba(237, 38, 93, 0.35) 100%)"
												: "transparent",
										"& .MuiListItemText-primary": {
											color: activePlaylistId === p.id ? "#ED265D" : "#fff"
										},
										"&:hover": {
											background:
												activePlaylistId === p.id
													? "linear-gradient(90deg, rgba(33, 35, 40, 0) 45%, rgba(237, 38, 93, 0.45) 100%)"
													: "rgba(237, 38, 93, 0.05)"
										}
									}}
								>
									<ListItemText
										primaryTypographyProps={{ fontFamily: "Vazirmatn", fontWeight: 600 }}
										secondaryTypographyProps={{ fontFamily: "Vazirmatn" }}
										primary={p.name}
										secondary={`${p.tracks.length} ترک`}
									/>
								</ListItemButton>
							</ListItem>
						))}
					</List>
				</Box>

				<Box sx={{ flex: 1, bgcolor: "#101113", borderRadius: "8px", p: "16px" }}>
					{!activePlaylist ? (
						<Box sx={{ height: "200px", display: "flex", alignItems: "center", justifyContent: "center", color: "gray" }}>
							<Typography sx={{ fontFamily: "Vazirmatn" }}>یک پلی‌لیست انتخاب کنید یا پلی‌لیست جدید بسازید.</Typography>
						</Box>
					) : (
						<>
							<Typography sx={{ fontFamily: "Vazirmatn", fontWeight: 700, fontSize: "20px", mb: 2 }}>
								{activePlaylist.name}
							</Typography>
							<List dense sx={{ display: "flex", flexDirection: "column", gap: "10px" }}>
								{activePlaylist.tracks.length === 0 && (
									<Typography sx={{ color: "gray" }}>این پلی‌لیست خالی است.</Typography>
								)}
								{activePlaylist.tracks.map((t, idx) => (
									<ListItem
										key={`${t.audio}-${idx}`}
										secondaryAction={
											<IconButton
												edge="end"
												aria-label="remove"
												onClick={() =>
													dispatch(
														removeTrackFromPlaylist({
															playlistId: activePlaylist.id,
															audio: t.audio,
															title: t.title
														})
													)
												}
											>
												<Delete sx={{ color: "#C7CBD8" }} />
											</IconButton>
										}
										disablePadding
									>
										<ListItemButton
											onClick={() => dispatch(playTrack(t))}
											sx={{ borderRadius: "8px", display: "flex", alignItems: "center", gap: "12px" }}
										>
											<img
												src={t.image}
												alt={t.title}
												style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 8 }}
											/>
											<span style={{ fontFamily: "Vazirmatn", color: "#C7CBD8", whiteSpace: "nowrap" }}>
												{t.subtitle}
											</span>
											<span
												style={{
													flex: 1,
													display: "flex",
													justifyContent: "center",
													textAlign: "center",
													fontFamily: "Vazirmatn",
													fontWeight: 600,
													color: "#fff",
													paddingInline: 8,
													overflow: "hidden",
													textOverflow: "ellipsis",
													whiteSpace: "nowrap"
												}}
											>
												{t.title}
											</span>
										</ListItemButton>
									</ListItem>
								))}
							</List>
						</>
					)}
				</Box>
			</Box>

			<Dialog open={createOpen} onClose={() => setCreateOpen(false)}>
				<DialogTitle sx={{ fontFamily: "Vazirmatn" }}>ساخت پلی‌لیست جدید</DialogTitle>
				<DialogContent>
					<TextField
						autoFocus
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
				</DialogContent>
				<DialogActions sx={{ gap: "12px", px: 2 }}>
					<Button onClick={() => setCreateOpen(false)} variant="contained" sx={{ bgcolor: "#ED265D", textTransform: "none", borderRadius: "8px", "&:hover": { opacity: 0.9, bgcolor: "#ED265D" } }}>
						لغو
					</Button>
					<Button onClick={handleCreate} variant="contained" sx={{ bgcolor: "#ED265D", textTransform: "none", borderRadius: "8px", "&:hover": { opacity: 0.9, bgcolor: "#ED265D" } }}>
						ساخت
					</Button>
				</DialogActions>
			</Dialog>
		</Box>
	);
};

export default PlaylistsPage;
