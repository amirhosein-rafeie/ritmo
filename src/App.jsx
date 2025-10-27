import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "./index.css";
import RitmoPlus from "./Pages/RitmoPlus";
import BackLog from "./components/LoginPages/BackLog";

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
    fontFamily: "Vazirmatn, Tahoma, Arial, sans-serif",
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ritmo-plus" element={<RitmoPlus />} />
          <Route path="/Loginpage" element={<BackLog />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
