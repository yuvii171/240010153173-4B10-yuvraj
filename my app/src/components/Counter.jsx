import React, { useState, useEffect, useCallback } from 'react';

function Counter({ setPage, theme, dm, hoveredBtn, setHoveredBtn, showToast, darkMode }) {
  const [count, setCount] = useState(0);
  const [countAnim, setCountAnim] = useState(false);
  const [totalClicks, setTotalClicks] = useState(0);
  const [maxCount, setMaxCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
    triggerCountAnim();
    setTotalClicks((c) => c + 1);
    setMaxCount((m) => Math.max(m, count + 1));
  };

  const changeCount = (amount) => {
    const newCount = count + amount;
    if (newCount >= 0) {
      setCount(newCount);
      triggerCountAnim();
      setTotalClicks((c) => c + 1);
      setMaxCount((m) => Math.max(m, newCount));
    } else if (count > 0) {
      setCount(0);
      triggerCountAnim();
      setTotalClicks((c) => c + 1);
    }
  };

  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
      triggerCountAnim();
      setTotalClicks((c) => c + 1);
    }
  };

  const reset = () => {
    setCount(0);
    triggerCountAnim();
    setTotalClicks((c) => c + 1);
    showToast("Counter reset to zero");
  };

  const triggerCountAnim = () => {
    setCountAnim(false);
    setTimeout(() => setCountAnim(true), 10);
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "ArrowUp" || e.key === "+") increase();
      if (e.key === "ArrowDown" || e.key === "-") decrease();
      if (e.key === "r" || e.key === "R") reset();
    },
    [count]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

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
    },
    counter: {
      fontSize: "80px", color: theme.counterColor, marginBottom: "6px",
      transition: "color 0.3s", fontFamily: "'Outfit', sans-serif",
      fontWeight: 800, lineHeight: 1, letterSpacing: "-3px",
      animation: countAnim ? "countPop 0.3s ease" : "none",
    },
    buttonGroup: { display: "flex", gap: "12px", marginTop: "8px" },
  };

  const getCounterBtnStyle = (key) => ({
    padding: "13px 22px", borderRadius: "14px", border: "none", cursor: "pointer",
    fontWeight: "700", color: "white",
    background: hoveredBtn === key ? "linear-gradient(45deg, #00a8d6, #6fdc8c)" : "linear-gradient(45deg, #00c9ff, #92fe9d)",
    boxShadow: hoveredBtn === key ? "0 2px 0 rgba(0,0,0,0.45)" : "0 6px 0 rgba(0,0,0,0.4), 0 0 20px rgba(0,201,255,0.2)",
    transform: hoveredBtn === key ? "translateY(4px)" : "translateY(0)",
    transition: "all 0.16s ease", fontFamily: "'Outfit', sans-serif", fontSize: "13px", letterSpacing: "0.5px",
  });

  const getCustomBtnStyle = (key) => ({
    padding: "10px 16px", borderRadius: "10px", border: `1px solid ${theme.cardBorder}`,
    cursor: "pointer", fontWeight: "600", color: theme.navText,
    background: hoveredBtn === key ? theme.statBg : "transparent",
    transform: hoveredBtn === key ? "translateY(-3px) scale(1.02)" : "translateY(0) scale(1)",
    boxShadow: hoveredBtn === key ? theme.navShadow : "none", transition: "all 0.2s ease",
    fontFamily: "'Outfit', sans-serif", fontSize: "12px", letterSpacing: "0.5px",
  });

  return (
    <div style={styles.card}>
      <button
        onClick={() => setPage("landing")}
        onMouseEnter={() => setHoveredBtn("backBtn")}
        onMouseLeave={() => setHoveredBtn(null)}
        style={{
          alignSelf: "flex-start", background: "transparent", border: "none",
          color: theme.statLabel, cursor: "pointer", fontSize: "12px",
          fontFamily: "'DM Sans', sans-serif", padding: "0 0 12px",
          letterSpacing: "0.3px", opacity: hoveredBtn === "backBtn" ? 1 : 0.7,
          transition: "opacity 0.2s",
        }}
      >
        ← Back to Home
      </button>

      <h2 style={styles.title}>Counter App</h2>
      <p style={{
        color: theme.counterColor, fontSize: "13px", opacity: 0.55,
        marginBottom: "24px", textAlign: "center", letterSpacing: "0.5px", fontWeight: 400,
      }}>
        Simple · Interactive · Built with React
      </p>

      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "8px" }}>
        <h1 style={{
          ...styles.counter,
          textShadow: dm ? "0 0 40px rgba(0,245,255,0.3)" : "0 4px 16px rgba(26,111,168,0.15)",
        }}>
          {count}
        </h1>
      </div>

      <div style={styles.buttonGroup}>
        {["increase", "decrease", "reset"].map((key) => (
          <button
            key={key} style={getCounterBtnStyle(key)}
            onMouseEnter={() => setHoveredBtn(key)} onMouseLeave={() => setHoveredBtn(null)}
            onClick={key === "increase" ? increase : key === "decrease" ? decrease : reset}
          >
            {key === "increase" ? "▲ Inc" : key === "decrease" ? "▼ Dec" : "↺ Reset"}
          </button>
        ))}
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px", marginTop: "30px", width: "100%",
      }}>
        {[
          { label: "Clicks", value: totalClicks },
          { label: "Peak", value: maxCount },
          { label: "Now", value: count },
        ].map(({ label, value }) => (
          <div key={label} style={{
            background: theme.statBg, border: `1px solid ${theme.statBorder}`,
            borderRadius: "12px", padding: "12px 8px", textAlign: "center",
          }}>
            <div style={{ fontSize: "22px", fontWeight: 800, color: theme.navText, fontFamily: "'Outfit', sans-serif", lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: "11px", color: theme.statLabel, marginTop: "4px", letterSpacing: "0.5px", textTransform: "uppercase" }}>{label}</div>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "18px", marginBottom: "20px", fontSize: "11px", color: theme.statLabel, letterSpacing: "0.3px", textAlign: "center" }}>
        ⌨️ Shortcuts: ↑ increase · ↓ decrease · R reset · D toggle theme
      </p>

      <div style={{
        display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center",
        marginTop: "10px", width: "100%", paddingTop: "15px", borderTop: `1px dashed ${theme.statBorder}`,
      }}>
        {[
          { label: "+5 Jump", amount: 5 },
          { label: "-5 Drop", amount: -5 },
          { label: "+10 Boost", amount: 10 },
          { label: "-10 Fall", amount: -10 }
        ].map((btn) => {
          const btnKey = `customBtn${btn.amount}`;
          return (
            <button
              key={btnKey} style={getCustomBtnStyle(btnKey)}
              onMouseEnter={() => setHoveredBtn(btnKey)} 
              onMouseLeave={() => setHoveredBtn(null)}
              onClick={() => {
                changeCount(btn.amount);
                showToast(`${btn.amount > 0 ? '+' : ''}${btn.amount} Applied!`);
              }}
            >
              {btn.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Counter;
