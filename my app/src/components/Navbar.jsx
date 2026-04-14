import React, { useState } from 'react';

function Navbar({
  page, setPage,
  darkMode, setDarkMode,
  hoveredBtn, setHoveredBtn,
  setIsLoggedIn,
  setIsPaletteOpen,
  theme, dm
}) {
  const [searchHov, setSearchHov] = useState(false);
  const [logoutHov, setLogoutHov] = useState(false);
  const [talkHov, setTalkHov] = useState(false);

  /* ── styles ── */
  const navbar = {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '14px 32px',
    background: 'transparent',
    pointerEvents: 'none',
  };

  const inner = {
    width: 'min(98%, 1160px)',
    height: '64px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    background: theme.navbar,
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: '9999px',
    padding: '0 28px',
    boxShadow: theme.navShadow,
    pointerEvents: 'auto',
    transition: 'background 0.4s ease',
    animation: 'fadeInDown 0.5s ease both',
  };

  const logo = {
    width: '38px', height: '38px', borderRadius: '50%',
    background: theme.navText,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', flexShrink: 0,
    fontFamily: "'Poppins', sans-serif", fontWeight: 800,
    fontSize: '12px', letterSpacing: '0.5px',
    color: theme.bg,
    transition: 'transform 0.2s',
  };

  const getNavPill = (key) => ({
    background: (hoveredBtn === key || page === key)
      ? (dm ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)')
      : 'transparent',
    border: 'none',
    color: page === key ? theme.navText : theme.statLabel,
    fontSize: '13.5px',
    cursor: 'pointer',
    padding: '7px 14px',
    borderRadius: '9999px',
    transition: 'all 0.22s ease',
    fontFamily: "'Poppins', sans-serif",
    fontWeight: page === key ? 600 : 500,
    letterSpacing: '0.2px',
    transform: hoveredBtn === key ? 'translateY(-1px)' : 'none',
  });

  const searchBtn = {
    display: 'flex', alignItems: 'center', gap: '8px',
    background: searchHov
      ? (dm ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.06)')
      : (dm ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)'),
    border: `1px solid ${theme.cardBorder}`,
    borderRadius: '9999px',
    padding: '6px 14px',
    color: searchHov ? theme.navText : theme.statLabel,
    fontSize: '13px',
    fontFamily: "'Poppins', sans-serif",
    cursor: 'pointer',
    transition: 'all 0.22s ease',
    transform: searchHov ? 'translateY(-1px)' : 'none',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  };

  const kbdStyle = {
    fontSize: '10px', padding: '2px 7px', borderRadius: '5px',
    background: theme.statBg,
    border: `1px solid ${theme.statBorder}`,
    color: theme.statLabel, fontFamily: 'inherit',
  };

  const toggleTrack = {
    width: '46px', height: '24px', borderRadius: '9999px',
    background: darkMode ? 'linear-gradient(90deg,#444,#666)' : '#cbd5e1',
    position: 'relative', cursor: 'pointer', flexShrink: 0,
    transition: 'background 0.3s',
    boxShadow: darkMode ? '0 0 8px rgba(255,255,255,0.08)' : 'none',
  };

  const toggleThumb = {
    position: 'absolute', top: '3px',
    left: darkMode ? '25px' : '3px',
    width: '18px', height: '18px', borderRadius: '50%',
    background: '#ffffff',
    transition: 'left 0.28s ease',
    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
  };

  const talkBtnStyle = {
    background: talkHov ? (dm ? '#e5e5e5' : '#222') : theme.navText,
    color: talkHov ? (dm ? '#000' : '#fff') : theme.bg,
    border: 'none',
    borderRadius: '9999px',
    padding: '8px 18px',
    fontSize: '13px',
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.22s ease',
    transform: talkHov ? 'translateY(-1px)' : 'none',
    whiteSpace: 'nowrap',
    flexShrink: 0,
    letterSpacing: '0.2px',
  };

  const logoutStyle = {
    background: logoutHov ? 'rgba(239,68,68,0.1)' : 'transparent',
    border: logoutHov ? '1px solid rgba(239,68,68,0.4)' : `1px solid ${theme.cardBorder}`,
    color: logoutHov ? '#ef4444' : theme.statLabel,
    borderRadius: '9999px',
    padding: '6px 16px',
    fontSize: '13px',
    fontFamily: "'Poppins', sans-serif",
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.22s ease',
    transform: logoutHov ? 'translateY(-1px)' : 'none',
  };

  const navPages = [
    { key: 'landing', label: 'Home' },
    { key: 'about',   label: 'About' },
    
  ];

  return (
    <nav style={navbar}>
      <div style={inner}>

        {/* ── LOGO ── */}
        <div
          style={logo}
          onClick={() => setPage('landing')}
          title="Go Home"
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          YS
        </div>

        {/* ── NAV LINKS ── */}
        <div style={{ display: 'flex', gap: '4px', flex: 1, justifyContent: 'flex-end', marginRight: '8px' }}>
          {navPages.map(({ key, label }) => (
            <button
              key={key}
              style={getNavPill(key)}
              onMouseEnter={() => setHoveredBtn(key)}
              onMouseLeave={() => setHoveredBtn(null)}
              onClick={() => setPage(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ── RIGHT CONTROLS ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>

          {/* Search / Command Palette */}
          <button
            style={searchBtn}
            onMouseEnter={() => setSearchHov(true)}
            onMouseLeave={() => setSearchHov(false)}
            onClick={() => setIsPaletteOpen(true)}
            title="Open search (Ctrl+K)"
          >
            <span style={{ fontSize: '13px' }}>🔍</span>
            <span>Search</span>
            <kbd style={kbdStyle}>⌘K</kbd>
          </button>

          {/* Dark / Light toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '13px', lineHeight: 1 }}>{darkMode ? '🌙' : '☀️'}</span>
            <div
              style={toggleTrack}
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <div style={toggleThumb} />
            </div>
          </div>

          {/* Let's Talk */}
          <button
            style={talkBtnStyle}
            onMouseEnter={() => setTalkHov(true)}
            onMouseLeave={() => setTalkHov(false)}
            onClick={() => setPage('contact')}
          >
            Let's Talk
          </button>

          {/* Logout */}
          <button
            style={logoutStyle}
            onMouseEnter={() => setLogoutHov(true)}
            onMouseLeave={() => setLogoutHov(false)}
            onClick={() => { setIsLoggedIn(false); setPage('landing'); }}
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
