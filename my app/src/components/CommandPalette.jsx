import React, { useState, useEffect, useRef } from 'react';

const CommandPalette = ({ isOpen, setIsOpen, setPage, darkMode, setDarkMode, setIsLoggedIn, theme, dm }) => {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  // Storage states for Smart Features
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("omnikit_favorites") || '["home"]');
  });
  const [recents, setRecents] = useState(() => {
    return JSON.parse(localStorage.getItem("omnikit_recents") || '[]');
  });

  // Base Commands Library
  const COMMANDS = [
    { id: "landing", type: "App", title: "Navigate: Toolkit Hub", icon: "🚀", action: () => setPage("landing") },
    { id: "home", type: "App", title: "Navigate: Counter App", icon: "◈", action: () => setPage("home") },
    { id: "toggle", type: "App", title: "Navigate: Toggle Switch Demo", icon: "⏯", action: () => setPage("toggle") },
    { id: "palindrome", type: "App", title: "Navigate: Palindrome Checker", icon: "⚖️", action: () => setPage("palindrome") },
    { id: "calculator", type: "Route", title: "Navigate: Calculator", icon: "🧮", action: () => setPage("calculator") },
    { id: "about", type: "Route", title: "Navigate: About Me", icon: "💡", action: () => setPage("about") },
    { id: "contact", type: "Route", title: "Navigate: Contact Me", icon: "📬", action: () => setPage("contact") },
    { id: "theme", type: "System", title: `Theme: Switch to ${dm ? "Light" : "Dark"} Mode`, icon: "🌗", action: () => setDarkMode(prev => !prev) },
    { id: "logout", type: "Account", title: "Account: Log Out secure session", icon: "🔑", action: () => { setIsLoggedIn(false); setPage("landing"); } },
  ];

  const handleExecute = (cmd) => {
    // Add to recents (bringing to top if already there, and capping at 3 limit)
    const updatedRecents = [cmd.id, ...recents.filter(id => id !== cmd.id)].slice(0, 3);
    setRecents(updatedRecents);
    localStorage.setItem("omnikit_recents", JSON.stringify(updatedRecents));
    
    // Execute
    cmd.action();
    setIsOpen(false);
  };

  const toggleFavorite = (e, cmdId) => {
    e.stopPropagation();
    let updatedFavs;
    if (favorites.includes(cmdId)) {
      updatedFavs = favorites.filter(id => id !== cmdId);
    } else {
      updatedFavs = [...favorites, cmdId];
    }
    setFavorites(updatedFavs);
    localStorage.setItem("omnikit_favorites", JSON.stringify(updatedFavs));
  };

  // Compile the display list into sections
  let displaySections = [];
  
  if (search) {
    // Searching mode: Show flat results
    const matching = COMMANDS.filter(cmd => cmd.title.toLowerCase().includes(search.toLowerCase()));
    if (matching.length > 0) {
      displaySections.push({ title: "Search Results", commands: matching });
    }
  } else {
    // Smart mode: Favorites -> Recents -> All
    const favCmds = COMMANDS.filter(cmd => favorites.includes(cmd.id));
    const recentCmds = COMMANDS.filter(cmd => recents.includes(cmd.id) && !favorites.includes(cmd.id));
    const otherCmds = COMMANDS.filter(cmd => !favorites.includes(cmd.id) && !recents.includes(cmd.id));

    if (favCmds.length > 0) displaySections.push({ title: "Favorites ⭐", commands: favCmds });
    if (recentCmds.length > 0) displaySections.push({ title: "Recently Used 🕒", commands: recentCmds });
    if (otherCmds.length > 0) displaySections.push({ title: "All Actions ⚡", commands: otherCmds });
  }

  // Flatten for keyboard navigation mapping
  const flatCommands = displaySections.flatMap(section => section.commands);

  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  // Global keydown listener for Command Palette
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle palette on Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      
      // Navigation inside the palette
      if (isOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setIsOpen(false);
        }
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % flatCommands.length);
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + flatCommands.length) % flatCommands.length);
        }
        if (e.key === 'Enter' && flatCommands.length > 0) {
          e.preventDefault();
          handleExecute(flatCommands[selectedIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, flatCommands, selectedIndex, setIsOpen]);

  if (!isOpen) return null;

  let globalIndexCounter = 0; // Tracks consecutive index for keyboard highlights

  return (
    <div 
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
        zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
        paddingTop: '12vh', animation: 'fadeIn 0.2s ease both'
      }}
      onMouseDown={() => setIsOpen(false)}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes paletteSlide { 
          from { opacity: 0; transform: scale(0.97) translateY(-10px); } 
          to { opacity: 1; transform: scale(1) translateY(0); } 
        }
      `}</style>
      
      <div 
        style={{
          width: 'min(620px, 92vw)', background: dm ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.98)',
          borderRadius: '16px', border: `1px solid ${theme.cardBorder}`,
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(59, 130, 246, 0.15)', overflow: 'hidden',
          display: 'flex', flexDirection: 'column',
          animation: 'paletteSlide 0.2s cubic-bezier(0.16, 1, 0.3, 1) both'
        }}
        onMouseDown={(e) => e.stopPropagation()} 
      >
        <div style={{ padding: '16px 20px', borderBottom: `1px solid ${theme.cardBorder}`, display: 'flex', alignItems: 'center' }}>
          <span style={{ fontSize: '18px', marginRight: '14px', opacity: 0.8 }}>🔍</span>
          <input
            ref={inputRef}
            placeholder="Type a command or app search..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setSelectedIndex(0); }}
            style={{
              flex: 1, background: 'transparent', border: 'none', color: theme.title,
              fontSize: '18px', outline: 'none', fontFamily: "'DM Sans', sans-serif"
            }}
          />
          <span style={{ fontSize: '10px', background: theme.statBg, padding: '4px 8px', borderRadius: '4px', border: `1px solid ${theme.statBorder}`, color: theme.statLabel }}>ESC</span>
        </div>
        
        <div style={{ maxHeight: '420px', overflowY: 'auto', padding: '10px 0' }}>
          {flatCommands.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: theme.statLabel, fontSize: '14px', fontFamily: "'DM Sans', sans-serif" }}>
              No apps or commands found for "{search}"
            </div>
          ) : (
            displaySections.map((section) => (
              <div key={section.title} style={{ marginBottom: "10px" }}>
                {/* Section Header */}
                <div style={{ 
                  padding: '4px 20px 8px', fontSize: '11px', fontWeight: 700, 
                  textTransform: 'uppercase', letterSpacing: '0.8px', 
                  color: theme.statLabel, fontFamily: "'Outfit', sans-serif" 
                }}>
                  {section.title}
                </div>
                
                {/* Section Commands */}
                {section.commands.map((cmd) => {
                  const currentIndex = globalIndexCounter++;
                  const isSelected = currentIndex === selectedIndex;
                  const isFav = favorites.includes(cmd.id);
                  
                  return (
                    <div
                      key={cmd.id}
                      onMouseEnter={() => setSelectedIndex(currentIndex)}
                      onClick={() => handleExecute(cmd)}
                      style={{
                        padding: '12px 20px', display: 'flex', alignItems: 'center', cursor: 'pointer',
                        background: isSelected ? theme.statBg : 'transparent',
                        borderLeft: isSelected ? `3px solid #3b82f6` : `3px solid transparent`,
                        color: isSelected ? theme.navText : theme.statLabel,
                        transition: 'all 0.1s ease', margin: '2px 10px', borderRadius: '8px'
                      }}
                    >
                      <span style={{ fontSize: '18px', marginRight: '14px', filter: isSelected ? "drop-shadow(0 0 6px rgba(59,130,246,0.3))" : "none" }}>{cmd.icon}</span>
                      
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontFamily: "'Inter', 'DM Sans', sans-serif", fontWeight: isSelected ? 600 : 500, fontSize: '14px', color: isSelected ? theme.navText : theme.counterColor }}>
                          {cmd.title}
                        </span>
                        <span style={{ fontSize: '10px', opacity: 0.6, marginTop: '2px' }}>{cmd.type}</span>
                      </div>

                      {/* Favorite Toggle Button */}
                      <div 
                        onMouseDown={(e) => toggleFavorite(e, cmd.id)}
                        style={{
                          marginLeft: 'auto', fontSize: '16px', opacity: isSelected || isFav ? 1 : 0.2,
                          cursor: 'pointer', transition: 'all 0.2s',
                          color: isFav ? "#f59e0b" : theme.statLabel,
                          marginRight: isSelected ? '12px' : '0'
                        }}
                        title={isFav ? "Remove from Favorites" : "Add to Favorites"}
                      >
                        {isFav ? "★" : "☆"}
                      </div>
                      
                      {isSelected && <span style={{ fontSize: '11px', opacity: 0.5, color: theme.title }}>⤶</span>}
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
