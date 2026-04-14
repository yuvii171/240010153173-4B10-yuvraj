export const injectFonts = () => {
  if (!document.getElementById("app-fonts")) {
    const link = document.createElement("link");
    link.id = "app-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  }
};

export const injectStyles = () => {
  if (!document.getElementById("app-keyframes")) {
    const style = document.createElement("style");
    style.id = "app-keyframes";
    style.innerHTML = `
      @keyframes fadeInDown {
        from { opacity: 0; transform: translateY(-18px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50%       { transform: scale(1.06); }
      }
      @keyframes floatOrb {
        0%, 100% { transform: translateY(0px) translateX(0px); }
        33%       { transform: translateY(-30px) translateX(20px); }
        66%       { transform: translateY(20px) translateX(-15px); }
      }
      @keyframes countPop {
        0%   { transform: scale(1); }
        40%  { transform: scale(1.18); }
        100% { transform: scale(1); }
      }
      @keyframes toastIn {
        from { opacity: 0; transform: translateY(30px) scale(0.92); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes toastOut {
        from { opacity: 1; transform: translateY(0) scale(1); }
        to   { opacity: 0; transform: translateY(30px) scale(0.92); }
      }
      @keyframes cardPop {
        from { opacity: 0; transform: scale(0.93) translateY(30px); }
        to   { opacity: 1; transform: scale(1) translateY(0); }
      }
      @keyframes pulseDot {
        0%,100% { box-shadow: 0 0 0 0 rgba(74,222,128,0.4); }
        50%      { box-shadow: 0 0 0 6px rgba(74,222,128,0); }
      }
      @keyframes scrollLine {
        0%   { opacity:0; transform:scaleY(0); transform-origin:top; }
        50%  { opacity:1; transform:scaleY(1); }
        100% { opacity:0; transform:scaleY(1); transform-origin:bottom; }
      }
      * { box-sizing: border-box; }
      body { margin: 0; font-family: 'Poppins', 'Inter', sans-serif; }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }

      /* ── PILL BUTTONS ── */
      .pill-btn {
        display: inline-flex; align-items: center; gap: 8px;
        padding: 10px 24px; border-radius: 9999px;
        font-family: 'Poppins', sans-serif; font-size: 13px; font-weight: 600;
        cursor: pointer; transition: all 0.25s ease;
        border: none; letter-spacing: 0.3px;
      }
      .pill-btn:hover { transform: translateY(-2px); }

      /* ── PILL TAG (for skill chips) ── */
      .pill-tag {
        display: inline-flex; align-items: center;
        padding: 5px 14px; border-radius: 9999px;
        font-size: 12px; font-weight: 500;
        transition: all 0.22s ease;
        cursor: default;
      }
      .pill-tag:hover {
        transform: translateY(-1px);
      }

      /* ── NAVBAR PILL LINKS ── */
      .nav-pill {
        padding: 7px 16px; border-radius: 9999px;
        font-family: 'Poppins', sans-serif; font-size: 13.5px; font-weight: 500;
        cursor: pointer; transition: all 0.22s ease;
        border: none; background: transparent;
        letter-spacing: 0.2px;
      }
      .nav-pill:hover { transform: translateY(-1px); }

      /* ── PORTFOLIO CARD HOVER ── */
      .portfolio-card:hover {
        transform: translateY(-5px) !important;
      }

      /* ── TOGGLE ANIMATION ── */
      .dark-toggle {
        transition: background 0.3s, box-shadow 0.3s;
      }
      .dark-toggle-thumb {
        transition: left 0.3s ease;
      }

      /* ── SIDEBAR LINK ACTIVE ── */
      .sidebar-link.active {
        font-weight: 600;
      }
    `;
    document.head.appendChild(style);
  }
};
