import React, { useState } from "react";

function Calculator({ setPage, theme, dm }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [hoveredBtn, setHoveredBtn] = useState(null);

  const styles = {
    container: {
      padding: "60px 20px",
      textAlign: "center",
      color: theme.navText,
      animation: "fadeInUp 0.6s ease both",
      fontFamily: "'Outfit', sans-serif",
    },
    card: {
      maxWidth: "340px",
      margin: "40px auto",
      padding: "30px 24px",
      borderRadius: "30px",
      background: dm ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
      border: `1px solid ${theme.cardBorder}`,
      backdropFilter: "blur(14px)",
      boxShadow: theme.cardShadow,
    },
    screen: {
      background: dm ? "rgba(0,0,0,0.15)" : "rgba(0,0,0,0.02)",
      borderRadius: "16px",
      padding: "16px 16px 24px 16px",
      textAlign: "right",
      marginBottom: "20px",
      minHeight: "90px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      boxShadow: dm ? "inset 0 4px 16px rgba(0,0,0,0.4)" : "inset 0 4px 16px rgba(0,0,0,0.06)",
      border: `1px solid ${theme.cardBorder}`,
    },
    inputLine: {
      fontSize: "18px",
      color: theme.counterColor,
      minHeight: "24px",
      letterSpacing: "2px",
      wordWrap: "break-word",
      opacity: 0.7,
    },
    resultLine: {
      fontSize: "48px",
      fontWeight: "400",
      color: theme.title,
      wordWrap: "break-word",
      fontFamily: "'DM Sans', sans-serif",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "14px",
    },
    btn: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      aspectRatio: "1",
      fontSize: "20px",
      fontWeight: "500",
      borderRadius: "50%",
      border: `1px solid ${dm ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.05)"}`,
      cursor: "pointer",
      background: dm ? "rgba(255,255,255,0.05)" : "#ffffff",
      color: theme.navText,
      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
      fontFamily: "'Outfit', sans-serif",
      boxShadow: dm ? "inset 0 2px 4px rgba(255,255,255,0.02), 0 4px 10px rgba(0,0,0,0.2)" : "0 4px 12px rgba(0,0,0,0.06)",
    },
    btnOperator: {
      background: dm ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.03)",
      color: theme.title,
      fontWeight: "700",
    },
    btnEquals: {
      background: dm ? "#ffffff" : "#111111",
      color: dm ? "#000000" : "#ffffff",
      gridColumn: "span 2",
      aspectRatio: "auto",
      borderRadius: "40px",
      fontWeight: "700",
    },
    btnClear: {
      color: dm ? "#aaaaaa" : "#666666",
      fontWeight: "400",
      fontSize: "16px",
    }
  };

  const handlePress = (val) => {
    if (val === "clr") {
      setInput("");
      setResult("");
    } else if (val === "DEL") {
      setInput(input.slice(0, -1));
    } else if (val === "=") {
      try {
        let expression = input
          .replace(/%/g, "/100");
        // eslint-disable-next-line
        const evalResult = eval(expression);
        setResult(Number.isInteger(evalResult) ? evalResult : evalResult.toFixed(5));
      } catch (err) {
        setResult("Error");
      }
    } else {
      setInput((prev) => prev + val);
    }
  };

  const buttons = [
    { label: "clr", type: "clear" }, { label: "DEL", type: "clear" }, { label: "%", type: "operator" }, { label: "/", type: "operator" },
    { label: "7", type: "num" }, { label: "8", type: "num" }, { label: "9", type: "num" }, { label: "*", type: "operator" },
    { label: "4", type: "num" }, { label: "5", type: "num" }, { label: "6", type: "num" }, { label: "-", type: "operator" },
    { label: "1", type: "num" }, { label: "2", type: "num" }, { label: "3", type: "num" }, { label: "+", type: "operator" },
    { label: ".", type: "num" }, { label: "0", type: "num" }, { label: "=", type: "equals" }
  ];

  return (
    <div style={styles.container}>
      <div style={{...styles.card, display: "flex", flexDirection: "column", alignItems: "stretch"}}>
        <button
          onClick={() => setPage("landing")}
          onMouseEnter={() => setHoveredBtn("backBtn")}
          onMouseLeave={() => setHoveredBtn(null)}
          style={{
            alignSelf: "flex-start", background: "transparent", border: "none",
            color: theme.statLabel, cursor: "pointer", fontSize: "14px",
            fontFamily: "'DM Sans', sans-serif", padding: "0 0 12px",
            letterSpacing: "0.3px", opacity: hoveredBtn === "backBtn" ? 1 : 0.7,
            transition: "opacity 0.2s", marginLeft: "10px"
          }}
        >
          {`<`}
        </button>
        <div style={{...styles.screen}}>
          <div style={styles.inputLine}>{input}</div>
          <div style={styles.resultLine}>{result || "0"}</div>
        </div>
        <div style={styles.grid}>
          {buttons.map((b, i) => {
            let btnStyle = { ...styles.btn };
            if (b.type === "operator") btnStyle = { ...btnStyle, ...styles.btnOperator };
            if (b.type === "clear") btnStyle = { ...btnStyle, ...styles.btnClear };
            if (b.type === "equals") btnStyle = { ...btnStyle, ...styles.btnEquals };

            return (
              <button
                key={i}
                style={btnStyle}
                onClick={() => handlePress(b.label)}
                onMouseEnter={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  if (b.type !== "equals") {
                     e.target.style.background = dm ? "rgba(255,255,255,0.1)" : "#f0f0f0";
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.background = btnStyle.background;
                }}
              >
                {b.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Calculator;
