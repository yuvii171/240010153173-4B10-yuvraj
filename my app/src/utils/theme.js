export const getTheme = (dm) => {
  if (dm) {
    // ── DARK MODE (Karthik Portfolio Theme) ──
    return {
      bg:            "#000000",
      surface:       "#111111",
      navbar:        "rgba(18,18,18,0.88)",
      navShadow:     "0 4px 30px rgba(0,0,0,0.6)",
      navText:       "#ffffff",
      card:          "#141414",
      cardHover:     "#1c1c1c",
      cardBorder:    "rgba(255,255,255,0.07)",
      cardBorderHover: "rgba(255,255,255,0.18)",
      cardShadow:    "0 20px 40px rgba(0,0,0,0.5)",
      title:         "#ffffff",
      counterColor:  "#ffffff",   // was gold, now crisp white
      pillBg:        "rgba(255,255,255,0.06)",
      pillBorder:    "rgba(255,255,255,0.12)",
      logoutDefault: "#9ca3af",
      statBg:        "rgba(255,255,255,0.05)",
      statBorder:    "rgba(255,255,255,0.1)",
      statLabel:     "#9ca3af",
      orbA:          "rgba(255,255,255,0.025)",
      orbB:          "rgba(255,255,255,0.012)",
      footerText:    "#6b7280",
      inputBg:       "rgba(255,255,255,0.04)",
      inputBorder:   "rgba(255,255,255,0.12)",
      toggleTrack:   "linear-gradient(90deg,#333,#555)",
      toggleThumb:   "#ffffff",
      badgeGreen:    "#4ade80",
    };
  } else {
    // ── LIGHT MODE ──
    return {
      bg:            "#f8f8f8",
      surface:       "#ffffff",
      navbar:        "rgba(255,255,255,0.92)",
      navShadow:     "0 4px 20px rgba(0,0,0,0.08)",
      navText:       "#111111",
      card:          "#ffffff",
      cardHover:     "#f3f4f6",
      cardBorder:    "rgba(0,0,0,0.08)",
      cardBorderHover: "rgba(0,0,0,0.2)",
      cardShadow:    "0 4px 20px rgba(0,0,0,0.08)",
      title:         "#111111",
      counterColor:  "#111111",
      pillBg:        "rgba(0,0,0,0.04)",
      pillBorder:    "rgba(0,0,0,0.12)",
      logoutDefault: "#6b7280",
      statBg:        "rgba(0,0,0,0.04)",
      statBorder:    "rgba(0,0,0,0.1)",
      statLabel:     "#6b7280",
      orbA:          "rgba(0,0,0,0.02)",
      orbB:          "rgba(0,0,0,0.01)",
      footerText:    "#9ca3af",
      inputBg:       "rgba(0,0,0,0.03)",
      inputBorder:   "rgba(0,0,0,0.12)",
      toggleTrack:   "#cbd5e1",
      toggleThumb:   "#111111",
      badgeGreen:    "#16a34a",
    };
  }
};
