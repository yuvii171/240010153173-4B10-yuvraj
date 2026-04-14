import React, { useState } from 'react';

function PrimeNumber({ setPage, theme, dm }) {
  const [primeInput, setPrimeInput] = useState("");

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
      <h2 style={styles.title}>Prime Number</h2>
      <p style={{ color: theme.counterColor, opacity: 0.55, fontSize: "13px", marginBottom: "20px" }}>Check if a number is prime</p>
      <input 
        type="number"
        value={primeInput} 
        onChange={(e) => setPrimeInput(e.target.value)} 
        placeholder="Enter a number"
        style={{ width: "100%", padding: "12px", borderRadius: "10px", border: `1px solid ${theme.cardBorder}`, background: dm ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)", color: theme.navText, outline: "none", marginBottom: "15px", textAlign: "center", fontSize: "16px" }} 
      />
      {primeInput && !isNaN(parseInt(primeInput)) && (
        <div style={{
          padding: "16px", borderRadius: "12px", width: "100%", textAlign: "center", fontWeight: "bold",
          background: (() => {
            const n = parseInt(primeInput);
            if (n <= 1) return dm ? "rgba(255, 80, 80, 0.15)" : "rgba(255, 80, 80, 0.2)";
            for(let i = 2; i <= Math.sqrt(n); i++) if(n % i === 0) return dm ? "rgba(255, 80, 80, 0.15)" : "rgba(255, 80, 80, 0.2)";
            return dm ? "rgba(250, 112, 154, 0.15)" : "rgba(250, 112, 154, 0.3)";
          })(),
          color: (() => {
            const n = parseInt(primeInput);
            if (n <= 1) return "#ff5050";
            for(let i = 2; i <= Math.sqrt(n); i++) if(n % i === 0) return "#ff5050";
            return "#fa709a";
          })()
        }}>
          {(() => {
            const n = parseInt(primeInput);
            if (n <= 1) return "❌ Not Prime";
            for(let i = 2; i <= Math.sqrt(n); i++) if(n % i === 0) return "❌ Not Prime";
            return "✅ Prime Number!";
          })()}
        </div>
      )}
    </div>
  );
}

export default PrimeNumber;
