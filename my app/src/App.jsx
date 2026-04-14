import React, { useState } from "react";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Counter from "./components/Counter";
import About from "./components/About";
import Register from "./components/Register";
import Stopwatch from "./components/Stopwatch";
import Palindrome from "./components/Palindrome";
import PrimeNumber from "./components/PrimeNumber";
import GreetingPopup from "./components/GreetingPopup";
import CommandPalette from "./components/CommandPalette";
import BackgroundEffects from "./components/BackgroundEffects";
import Contact from "./components/Contact";
import MapTool from "./components/MapTool";
import Calculator from "./components/Calculator";
import Weather from "./components/Weather";
import Resume from "./components/Resume";

import { injectFonts, injectStyles } from "./utils/injectStyles";
import { getTheme } from "./utils/theme";

injectFonts();
injectStyles();

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [page, setPage] = useState("landing");
  const [darkMode, setDarkMode] = useState(true);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  const [toast, setToast] = useState(null);
  const [toastExit, setToastExit] = useState(false);

  const showToast = (msg) => {
    setToastExit(false);
    setToast(msg);
    setTimeout(() => {
      setToastExit(true);
      setTimeout(() => setToast(null), 350);
    }, 2200);
  };

  const dm = darkMode;
  const theme = getTheme(dm);

  const styles = {
    container: {
      minHeight: "100vh",
      background: theme.bg,
      transition: "background 0.5s ease",
      fontFamily: "'Poppins', sans-serif",
      position: "relative",
      overflowX: "hidden",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
    },
  };

  const renderPage = () => {
    switch (page) {
      case "landing":
        return <Landing
          setPage={setPage} theme={theme} dm={dm}
          hoveredBtn={hoveredBtn} setHoveredBtn={setHoveredBtn}
          setIsLoggedIn={setIsLoggedIn} setDarkMode={setDarkMode}
          darkMode={darkMode} showToast={showToast}
        />;

      case "home":
        return <Counter
          setPage={setPage} theme={theme} dm={dm}
          hoveredBtn={hoveredBtn} setHoveredBtn={setHoveredBtn}
          showToast={showToast} darkMode={darkMode}
        />;

      case "about":
        return <About setPage={setPage} theme={theme} hoveredBtn={hoveredBtn} setHoveredBtn={setHoveredBtn} />;

      case "login":
        return <Login
          onLogin={() => { showToast("Signed in successfully! ✅"); setPage("landing"); }}
          onGoRegister={() => setPage("register")}
          onBack={() => setPage("landing")}
        />;

      case "register":
        return <Register setPage={(p) => {
          if (p === "login") setPage("login");
          else setPage(p);
        }} theme={theme} dm={dm} showToast={showToast} />;

      case "stopwatch":
        return <Stopwatch setPage={setPage} theme={theme} dm={dm} />;

      case "palindrome":
        return <Palindrome setPage={setPage} theme={theme} dm={dm} />;

      case "prime":
        return <PrimeNumber setPage={setPage} theme={theme} dm={dm} />;

      case "contact":
        return <Contact setPage={setPage} theme={theme} dm={dm} />;

      case "Map":
        return <MapTool setPage={setPage} theme={theme} dm={dm} />;

      case "calculator":
        return <Calculator setPage={setPage} theme={theme} dm={dm} />;

      case "weather":
        return <Weather setPage={setPage} theme={theme} dm={dm} />;

      case "resume":
        return <Resume setPage={setPage} theme={theme} dm={dm} />;

      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <BackgroundEffects theme={theme} dm={dm} />

      <div style={{
        position: "fixed", top: "10%", left: "8%",
        width: "340px", height: "340px", borderRadius: "50%",
        background: theme.orbA, filter: "blur(70px)",
        animation: "floatOrb 9s ease-in-out infinite",
        pointerEvents: "none", zIndex: 0, opacity: 0.6,
      }} />
      <div style={{
        position: "fixed", bottom: "12%", right: "6%",
        width: "280px", height: "280px", borderRadius: "50%",
        background: theme.orbB, filter: "blur(60px)",
        animation: "floatOrb 12s ease-in-out infinite reverse",
        pointerEvents: "none", zIndex: 0, opacity: 0.6,
      }} />

      <Navbar
        page={page} setPage={setPage}
        darkMode={darkMode} setDarkMode={setDarkMode}
        hoveredBtn={hoveredBtn} setHoveredBtn={setHoveredBtn}
        setIsLoggedIn={setIsLoggedIn}
        setIsPaletteOpen={setIsPaletteOpen}
        theme={theme} dm={dm}
      />

      <div style={{ flex: 1, position: "relative", zIndex: 1 }}>
        {renderPage()}
      </div>

      <footer style={{
        textAlign: "center", padding: "20px", fontSize: "12px",
        color: theme.footerText, letterSpacing: "0.3px",
        zIndex: 1, position: "relative",
        borderTop: `1px solid ${theme.cardBorder}`,
        fontFamily: "'Poppins', sans-serif",
      }}>
        Built with React · yuvii · {new Date().getFullYear()}
      </footer>

      {toast && (
        <div style={{
          position: "fixed", bottom: "30px", left: "50%",
          transform: "translateX(-50%)",
          background: dm ? "rgba(26,26,28,0.95)" : "rgba(255,255,255,0.95)",
          border: `1px solid ${theme.cardBorder}`,
          color: theme.navText, padding: "12px 24px",
          borderRadius: "14px", fontSize: "13px", fontWeight: 500,
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          backdropFilter: "blur(12px)", zIndex: 999,
          animation: toastExit
            ? "toastOut 0.35s ease forwards"
            : "toastIn 0.35s ease forwards",
          fontFamily: "'Outfit', sans-serif", letterSpacing: "0.5px", whiteSpace: "nowrap",
        }}>
          {toast}
        </div>
      )}

      <GreetingPopup theme={theme} dm={dm} page={page} />

      <CommandPalette
        isOpen={isPaletteOpen} setIsOpen={setIsPaletteOpen}
        setPage={setPage} darkMode={darkMode} setDarkMode={setDarkMode}
        setIsLoggedIn={setIsLoggedIn} theme={theme} dm={dm}
      />
    </div>
  );
}

export default App;