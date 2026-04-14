import React, { useState, useEffect } from "react";

function Stopwatch({ setPage, theme, dm }) {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10);
      }, 10);
    } else if (!isRunning) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };
  const handleLap = () => {
    setLaps([...laps, time]);
  };

  const formatTime = (timeInMs) => {
    const hours = Math.floor(timeInMs / 3600000);
    const minutes = Math.floor((timeInMs % 3600000) / 60000);
    const seconds = Math.floor((timeInMs % 60000) / 1000);
    const milliseconds = Math.floor((timeInMs % 1000) / 10);

    return `${hours > 0 ? `${hours}:` : ""}${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${milliseconds
      .toString()
      .padStart(2, "0")}`;
  };

  const styles = {
    container: {
      padding: "60px 20px",
      textAlign: "center",
      color: theme.navText,
      animation: "fadeInUp 0.6s ease both",
      fontFamily: "'Outfit', sans-serif",
    },
    card: {
      maxWidth: "500px",
      margin: "40px auto",
      padding: "40px",
      borderRadius: "20px",
      background: dm ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
      border: `1px solid ${theme.cardBorder}`,
      backdropFilter: "blur(14px)",
      boxShadow: theme.cardShadow,
    },
    timeDisplay: {
      fontSize: "4rem",
      fontWeight: "800",
      letterSpacing: "2px",
      margin: "20px 0",
      fontVariantNumeric: "tabular-nums",
      color: theme.title,
    },
    buttonContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "15px",
      marginTop: "30px",
    },
    btn: {
      padding: "12px 24px",
      borderRadius: "12px",
      border: `1px solid ${theme.cardBorder}`,
      background: dm ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
      color: theme.navText,
      fontWeight: "600",
      cursor: "pointer",
      fontSize: "14px",
      textTransform: "uppercase",
      letterSpacing: "1px",
      transition: "all 0.2s ease",
    },
    lapsContainer: {
      marginTop: "30px",
      maxHeight: "200px",
      overflowY: "auto",
      textAlign: "left",
      padding: "0 20px",
    },
    lapItem: {
      display: "flex",
      justifyContent: "space-between",
      padding: "10px 0",
      borderBottom: `1px solid ${theme.cardBorder}`,
      color: theme.counterColor,
      fontSize: "14px",
    }
  };

  return (
    <div style={styles.container}>
      <div style={{...styles.card, display: "flex", flexDirection: "column", alignItems: "center"}}>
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
        <h1 style={{ letterSpacing: "2px", textTransform: "uppercase", marginBottom: "30px", fontSize: "20px", color: theme.title }}>
          Precision Stopwatch
        </h1>
        
        <div style={styles.timeDisplay}>
          {formatTime(time)}
        </div>

        <div style={styles.buttonContainer}>
          {isRunning ? (
            <button style={styles.btn} onClick={handlePause} onMouseEnter={(e) => e.target.style.background = dm ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"} onMouseLeave={(e) => e.target.style.background = styles.btn.background}>
              Pause
            </button>
          ) : (
            <button style={{...styles.btn, background: dm ? "#ffffff" : "#111111", color: dm ? "#000" : "#fff"}} onClick={handleStart} onMouseEnter={(e) => e.target.style.opacity = 0.8} onMouseLeave={(e) => e.target.style.opacity = 1}>
              Start
            </button>
          )}
          
          <button style={styles.btn} onClick={isRunning ? handleLap : handleReset} onMouseEnter={(e) => e.target.style.background = dm ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"} onMouseLeave={(e) => e.target.style.background = styles.btn.background}>
            {isRunning ? "Lap" : "Reset"}
          </button>
        </div>

        {laps.length > 0 && (
          <div style={styles.lapsContainer}>
            {laps.map((lapTime, index) => (
              <div key={index} style={styles.lapItem}>
                <span>Lap {String(laps.length - index).padStart(2, '0')}</span>
                <span style={{ fontVariantNumeric: "tabular-nums" }}>{formatTime(lapTime)}</span>
              </div>
            )).reverse()}
          </div>
        )}
      </div>
    </div>
  );
}

export default Stopwatch;
