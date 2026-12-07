import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import useTheme from "./hooks/useTheme";
import Header from "./components/layout/Header";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SettingsModal from "./components/ui/SettingsModal";
import Landing from "./pages/Landing";
import Photos from "./pages/Photos";
import LeaderboardPage from "./pages/Leaderboard";
import About from "./pages/About";
import Donation from "./pages/Donation";
import Request from "./pages/Request";

export default function App() {
  const [theme, setTheme] = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);


  useEffect(() => {
    const block = (e) => e.preventDefault();
    window.addEventListener("contextmenu", block);
    return () => window.removeEventListener("contextmenu", block);
  }, []);

  return (
    <div className="flex min-h-svh flex-col">
      <Header onMenu={() => setMenuOpen(true)} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/donation" element={<Donation />} />
        <Route path="/request" element={<Request />} />
      </Routes>
      <Footer />
      <Navbar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSettings={() => {
          setMenuOpen(false);
          setSettingsOpen(true);
        }}
      />
      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} theme={theme} onChange={setTheme} />
    </div>
  );
}