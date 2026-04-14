import React from 'react';

function About({ setPage, theme, hoveredBtn, setHoveredBtn }) {
  const styles = {
    wrapper: {
      animation: "fadeInUp 0.6s ease both",
      width: "100%",
      display: "flex",
      justifyContent: "center",
      padding: "20px"
    },
    card: {
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      margin: "40px auto", padding: "50px 56px", width: "min(600px, 95vw)",
      borderRadius: "32px", background: theme.card, border: `1px solid ${theme.cardBorder}`,
      boxShadow: theme.cardShadow, display: "flex", flexDirection: "column",
      transition: "background 0.4s ease, border 0.4s ease",
      position: "relative", overflow: "hidden"
    },
    title: {
      marginBottom: "8px",
      fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "42px", letterSpacing: "-1.5px",
      background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      display: "inline-block"
    }
  };

  const featureTags = [
    { text: "React Hooks", icon: "⚛️" },
    { text: "Dark Mode", icon: "🌙" },
    { text: "Keyboard Shortcuts", icon: "⌨️" },
    { text: "Stats Panel", icon: "📊" },
    { text: "Dynamic Animations", icon: "✨" },
    { text: "Glassmorphism UI", icon: "🪞" },
    { text: "Component Based", icon: "🧩" }
  ];

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        {/* Subtle decorative blob */}
        <div style={{
          position: "absolute", top: "-50px", right: "-50px", width: "150px", height: "150px",
          background: "linear-gradient(135deg, #3b82f6, #ec4899)", filter: "blur(50px)", opacity: 0.15, zIndex: 0,
          borderRadius: "50%"
        }}/>

        <div style={{ position: "relative", zIndex: 1 }}>
          <button
            onClick={() => setPage("landing")}
            onMouseEnter={() => setHoveredBtn("backBtn2")}
            onMouseLeave={() => setHoveredBtn(null)}
            style={{
              background: "transparent", border: "none", color: theme.statLabel, cursor: "pointer",
              fontSize: "13px", fontFamily: "'DM Sans', sans-serif", padding: "0 0 16px",
              letterSpacing: "0.5px", fontWeight: 600,
              opacity: hoveredBtn === "backBtn2" ? 1 : 0.7,
              transform: hoveredBtn === "backBtn2" ? "translateX(-4px)" : "none",
              transition: "all 0.2s ease",
            }}
          >
            ← Back to Toolkit
          </button>

          <h2 style={styles.title}>About Me.</h2>
          
          <div style={{
            width: "60px", height: "4px", borderRadius: "2px",
            background: "linear-gradient(90deg, #3b82f6, transparent)",
            marginBottom: "30px",
          }} />

          <p style={{
            color: theme.counterColor, textAlign: "left",
            lineHeight: "1.8", fontSize: "16px",
            opacity: 0.85, fontWeight: 400, letterSpacing: "0.2px"
          }}>
            Hi, I'm <strong style={{color: theme.navText}}>Yuvraj Singh</strong> — a passionate Full Stack Developer focused on creating 
            cutting-edge interactive experiences and high-tier aesthetic applications. 
            <br /><br />
            This portfolio acts as an interactive hub, dynamically serving independent highly-optimized modules including React Counters, 
            Algorithms, Authentication layouts, and intricate Dark/Light mode thematic shifting.
            <br /><br />
            Built from the ground up to showcase clean <b>React component architecture</b>, responsive <b>Glassmorphic interfaces</b>, 
            and <b>state management</b> logic.
          </p>

          <h4 style={{ 
            color: theme.navText, fontFamily: "'Outfit', sans-serif", 
            fontSize: "18px", marginTop: "36px", marginBottom: "16px" 
          }}>
            Powered By
          </h4>

          <div style={{
            display: "flex", flexWrap: "wrap", gap: "10px",
          }}>
            {featureTags.map((tag, idx) => {
              const btnKey = `featTag${idx}`;
              return (
                <span 
                  key={tag.text} 
                  onMouseEnter={() => setHoveredBtn(btnKey)}
                  onMouseLeave={() => setHoveredBtn(null)}
                  style={{
                    background: hoveredBtn === btnKey ? theme.cardBorder : theme.statBg, 
                    border: `1px solid ${theme.statBorder}`,
                    color: theme.counterColor, borderRadius: "10px", 
                    padding: "8px 16px", fontSize: "13px",
                    fontWeight: 600, fontFamily: "'DM Sans', sans-serif", 
                    letterSpacing: "0.3px", display: "flex", alignItems: "center", gap: "6px",
                    transform: hoveredBtn === btnKey ? "translateY(-2px)" : "none",
                    boxShadow: hoveredBtn === btnKey ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
                    transition: "all 0.2s ease", cursor: "default"
                  }}
                >
                  <span style={{ fontSize: "16px" }}>{tag.icon}</span> {tag.text}
                </span>
            )})}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
