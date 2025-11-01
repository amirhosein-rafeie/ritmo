import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import Home from "./pages/Home";
import RitmoPlus from "./pages/RitmoPlus";
import MusicDashboard from "./pages/MusicDashboard";
import MusicPlayer from "./components/music-player/MusicPlayer";
import BackLog from "./components/LoginPages/BackLog";
import "./index.css";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#1976d2",
    },
    background: {
      default: "#0a0a0a",
      paper: "#1a1a1a",
    },
  },
  typography: {
    fontFamily: "Vazirmatn, sans-serif",
  },
});

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ritmo-plus" element={<RitmoPlus />} />
            <Route path="/music-dashboard" element={<MusicDashboard />} />
            <Route path="/Loginpage" element={<BackLog />} />
          </Routes>
        </Router>
        <MusicPlayer />
      </ThemeProvider>
    </Provider>
  );
}

export default App;
