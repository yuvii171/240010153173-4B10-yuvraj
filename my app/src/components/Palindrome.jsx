import React, { useState } from 'react';

function Palindrome({ setPage, theme, dm }) {
  const [palInput, setPalInput] = useState("");

  const styles = {
    card: {
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      margin: "50px auto", padding: "44px 48px", width: "min(420px, 92vw)",
      borderRadius: "24px", background: theme.card, border: `1px solid ${theme.cardBorder}`,
      boxShadow: theme.cardShadow, display: "flex", flexDirection: "column",
      alignItems: "center", transition: "background 0.4s ease, border 0.4s ease",
      animation: "fadeInUp 0.55s ease both",
    },
    title: {
      color: theme.title, marginBottom: "6px", transition: "color 0.3s",
      fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: "26px", letterSpacing: "-0.5px",
    }
  };

  return (
    <div style={styles.card}>
      <button onClick={() => setPage("landing")} style={{ alignSelf: "flex-start", background: "transparent", border: "none", color: theme.statLabel, cursor: "pointer", fontSize: "12px", fontFamily: "'DM Sans', sans-serif", padding: "0 0 12px" }}>← Back to Home</button>
      <h2 style={styles.title}>Palindrome</h2>
      <p style={{ color: theme.counterColor, opacity: 0.55, fontSize: "13px", marginBottom: "20px" }}>Check words or numbers</p>
      <input 
        value={palInput} 
        onChange={(e) => setPalInput(e.target.value)} 
        placeholder="e.g. racecar or 121"
        style={{ width: "100%", padding: "12px", borderRadius: "10px", border: `1px solid ${theme.cardBorder}`, background: dm ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)", color: theme.navText, outline: "none", marginBottom: "15px", textAlign: "center", fontSize: "16px" }} 
      />
      {palInput && (
        <div style={{
          padding: "16px", borderRadius: "12px", width: "100%", textAlign: "center", fontWeight: "bold",
          background: palInput.toLowerCase().replace(/[^a-z0-9]/g, '') === palInput.toLowerCase().replace(/[^a-z0-9]/g, '').split('').reverse().join('') 
             ? (dm ? "rgba(67, 233, 123, 0.15)" : "rgba(67, 233, 123, 0.3)") 
             : (dm ? "rgba(255, 80, 80, 0.15)" : "rgba(255, 80, 80, 0.2)"),
          color: palInput.toLowerCase().replace(/[^a-z0-9]/g, '') === palInput.toLowerCase().replace(/[^a-z0-9]/g, '').split('').reverse().join('') ? "#43e97b" : "#ff5050"
        }}>
          {palInput.toLowerCase().replace(/[^a-z0-9]/g, '') === palInput.toLowerCase().replace(/[^a-z0-9]/g, '').split('').reverse().join('') ? "✅ It is a Palindrome!" : "❌ Not a Palindrome"}
        </div>
      )}
    </div>
  );
}

export default Palindrome;
