import React, { useState } from "react";

function Contact({ theme, dm }) {
  const [hoveredBtn, setHoveredBtn] = useState(false);

  const styles = {
    container: {
      padding: "80px 20px",
      display: "flex",
      justifyContent: "center",
      color: theme.navText,
      animation: "fadeInUp 0.6s ease both",
      fontFamily: "'Outfit', sans-serif",
    },
    card: {
      width: "100%",
      maxWidth: "900px",
      padding: "60px 50px",
      borderRadius: "0px", // Sharp architectural edges
      background: dm ? "#161616" : "#ffffff",
      border: `1px solid ${theme.cardBorder}`,
      boxShadow: theme.cardShadow,
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "60px",
      alignItems: "stretch",
    },
    heading: {
      fontSize: "18px",
      fontWeight: "700",
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: theme.title,
      marginBottom: "24px",
    },
    desc: {
      fontSize: "13px",
      lineHeight: "1.8",
      color: theme.statLabel,
      marginBottom: "40px",
      fontWeight: "400",
      letterSpacing: "0.5px",
    },
    infoBlock: {
      marginBottom: "20px",
    },
    infoLabel: {
      fontSize: "10px",
      color: theme.statLabel,
      textTransform: "uppercase",
      letterSpacing: "2px",
      marginBottom: "4px",
    },
    infoValue: {
      fontSize: "14px",
      color: theme.navText,
      fontWeight: "500",
      letterSpacing: "0.5px",
    },
    formBlock: {
      background: dm ? "#1b1c1d" : "#f7f7f7",
      padding: "40px",
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: "16px",
      boxShadow: "inset 0 4px 10px rgba(0,0,0,0.2)",
    },
    inputLine: {
      width: "100%",
      background: "transparent",
      border: "none",
      borderBottom: `1px solid ${theme.cardBorder}`,
      color: theme.navText,
      padding: "12px 0",
      fontSize: "13px",
      fontFamily: "'Outfit', sans-serif",
      marginBottom: "24px",
      outline: "none",
      transition: "border-color 0.3s",
    },
    buttonRow: {
      display: "flex",
      justifyContent: "flex-end",
      marginTop: "10px",
    },
    button: {
      padding: "14px 32px",
      background: hoveredBtn ? theme.title : "transparent",
      color: hoveredBtn ? (dm ? "#000" : "#fff") : theme.navText,
      border: `1px solid ${theme.title}`,
      borderRadius: "0", // Sharp architectural edges
      fontSize: "12px",
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: "2px",
      cursor: "pointer",
      transition: "all 0.3s ease",
    }
  };

  return (
    <div style={styles.container}>
      <div style={{...styles.card, position: "relative"}}>
        
        {/* LEFT COLUMN: INFO */}
        <div>
          <h2 style={styles.heading}>Contact</h2>
          <p style={styles.desc}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
          </p>

          <div style={styles.infoBlock}>
            <div style={styles.infoLabel}>Address</div>
            <div style={styles.infoValue}>Prayagraj, India</div>
          </div>

          <div style={styles.infoBlock}>
            <div style={styles.infoLabel}>Phone</div>
            <div style={styles.infoValue}>+91 8004964653</div>
          </div>

          <div style={styles.infoBlock}>
            <div style={styles.infoLabel}>E-mail</div>
            <div style={styles.infoValue}>singhashu@gmail.com</div>
          </div>
        </div>

        {/* RIGHT COLUMN: FORM */}
        <div style={styles.formBlock}>
          <h2 style={styles.heading}>Contact Form</h2>
          
          <input 
            type="text" 
            placeholder="Your name *" 
            style={styles.inputLine} 
            onFocus={(e) => e.target.style.borderBottom = `1px solid ${theme.title}`}
            onBlur={(e) => e.target.style.borderBottom = `1px solid ${theme.cardBorder}`}
          />
          <input 
            type="email" 
            placeholder="Your email *" 
            style={styles.inputLine}
            onFocus={(e) => e.target.style.borderBottom = `1px solid ${theme.title}`}
            onBlur={(e) => e.target.style.borderBottom = `1px solid ${theme.cardBorder}`}
          />
          <textarea 
            placeholder="Message *" 
            rows={2}
            style={{...styles.inputLine, resize: "none", borderBottom: `1px solid ${theme.cardBorder}`}}
            onFocus={(e) => e.target.style.borderBottom = `1px solid ${theme.title}`}
            onBlur={(e) => e.target.style.borderBottom = `1px solid ${theme.cardBorder}`}
          />

          <div style={styles.buttonRow}>
            <button 
              style={styles.button}
              onMouseEnter={() => setHoveredBtn(true)}
              onMouseLeave={() => setHoveredBtn(false)}
            >
              Send Message ›
            </button>
          </div>
        </div>

      </div>

      {/* MOBILE RESPONSIVE CSS injection for the grid */}
      <style>
        {`
          @media (max-width: 768px) {
            div[style*="grid-template-columns: 1fr 1fr"] {
              grid-template-columns: 1fr !important;
              padding: 40px 20px !important;
              gap: 40px !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default Contact;
