import React, { useState } from "react";
import { registerUser } from "../utils/authStore";

function Register({ setPage, theme, dm, showToast }) {
  const [name, setName]           = useState("");
  const [email, setEmail]         = useState("");
  const [username, setUsername]   = useState("");
  const [password, setPassword]   = useState("");
  const [confirm, setConfirm]     = useState("");
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);
  const [showPass, setShowPass]   = useState(false);

  // Reuse the app's theme tokens
  const border   = theme.cardBorder;
  const textMain = theme.navText;
  const textMuted = theme.statLabel;
  const inputBg  = dm ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)";
  const cardBg   = dm ? "#1a1a1a" : "#ffffff";

  const validate = () => {
    if (!name.trim())                    return "Full name is required.";
    if (!email.includes("@"))            return "Please enter a valid email address.";
    if (username.trim().length < 3)      return "Username must be at least 3 characters.";
    if (/\s/.test(username))             return "Username cannot contain spaces.";
    if (password.length < 6)             return "Password must be at least 6 characters.";
    if (password !== confirm)            return "Passwords do not match.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const result = registerUser({ name: name.trim(), email: email.trim(), username: username.trim(), password });
    setLoading(false);

    if (result.ok) {
      showToast("Account created! Please sign in. ✅");
      setPage("login");
    } else {
      setError(result.error);
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 14px", borderRadius: "12px",
    border: `1px solid ${border}`, background: inputBg,
    color: textMain, outline: "none", fontSize: "14px",
    fontFamily: "'Outfit', 'Poppins', sans-serif",
    boxSizing: "border-box", transition: "border-color 0.2s",
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "60px 24px", fontFamily: "'Outfit', 'Poppins', sans-serif",
    }}>
      <style>{`
        @keyframes regFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .reg-input:focus { border-color: ${dm ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)"} !important; }
        .reg-btn:hover:not(:disabled) { opacity: 0.88 !important; transform: translateY(-1px) !important; }
        .reg-link:hover { color: ${textMain} !important; }
        .reg-pass-toggle:hover { color: ${textMain} !important; }
      `}</style>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "min(440px, 92vw)", background: cardBg,
          border: `1px solid ${border}`, borderRadius: "24px",
          padding: "44px 40px", display: "flex", flexDirection: "column",
          animation: "regFadeUp 0.5s ease both",
          boxShadow: dm ? "0 40px 80px rgba(0,0,0,0.6)" : "0 20px 60px rgba(0,0,0,0.1)",
        }}
      >
        {/* Back */}
        <button
          type="button"
          onClick={() => setPage("landing")}
          style={{
            alignSelf: "flex-start", background: "none", border: "none",
            color: textMuted, cursor: "pointer", fontSize: "13px",
            fontFamily: "inherit", padding: "0 0 20px", transition: "color 0.2s",
          }}
          onMouseEnter={e => e.target.style.color = textMain}
          onMouseLeave={e => e.target.style.color = textMuted}
        >
          ← Back
        </button>

        {/* Logo */}
        <div style={{
          width: 44, height: 44, borderRadius: "50%", background: textMain,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: "14px",
          color: dm ? "#000" : "#fff", marginBottom: "24px",
        }}>YS</div>

        <h2 style={{ color: textMain, fontSize: "24px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "6px" }}>
          Create an account
        </h2>
        <p style={{ color: textMuted, fontSize: "13px", marginBottom: "28px" }}>
          Join the portfolio — it only takes a moment.
        </p>

        {/* Error banner */}
        {error && (
          <div style={{
            background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: "12px", padding: "11px 14px", color: "#f87171",
            fontSize: "13px", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px",
          }}>
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <label style={{ color: textMuted, fontSize: "11px", fontWeight: 600, letterSpacing: "0.5px", display: "block", marginBottom: "5px" }}>FULL NAME</label>
            <input className="reg-input" style={inputStyle} type="text" placeholder="Yuvraj Singh"
              value={name} onChange={e => { setName(e.target.value); setError(""); }} />
          </div>

          <div>
            <label style={{ color: textMuted, fontSize: "11px", fontWeight: 600, letterSpacing: "0.5px", display: "block", marginBottom: "5px" }}>EMAIL</label>
            <input className="reg-input" style={inputStyle} type="email" placeholder="you@example.com"
              value={email} onChange={e => { setEmail(e.target.value); setError(""); }} />
          </div>

          <div>
            <label style={{ color: textMuted, fontSize: "11px", fontWeight: 600, letterSpacing: "0.5px", display: "block", marginBottom: "5px" }}>USERNAME</label>
            <input className="reg-input" style={inputStyle} type="text" placeholder="yuvraj_123"
              value={username} onChange={e => { setUsername(e.target.value); setError(""); }} />
          </div>

          <div>
            <label style={{ color: textMuted, fontSize: "11px", fontWeight: 600, letterSpacing: "0.5px", display: "block", marginBottom: "5px" }}>PASSWORD</label>
            <div style={{ position: "relative" }}>
              <input className="reg-input" style={{ ...inputStyle, paddingRight: "44px" }}
                type={showPass ? "text" : "password"} placeholder="Min. 6 characters"
                value={password} onChange={e => { setPassword(e.target.value); setError(""); }} />
              <button type="button" className="reg-pass-toggle"
                onClick={() => setShowPass(v => !v)}
                style={{ position: "absolute", right: "13px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: textMuted, fontSize: "15px", padding: 0, transition: "color 0.2s" }}>
                {showPass ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          <div>
            <label style={{ color: textMuted, fontSize: "11px", fontWeight: 600, letterSpacing: "0.5px", display: "block", marginBottom: "5px" }}>CONFIRM PASSWORD</label>
            <input className="reg-input"
              style={{ ...inputStyle, borderColor: confirm && confirm !== password ? "rgba(239,68,68,0.4)" : border }}
              type="password" placeholder="Re-enter password"
              value={confirm} onChange={e => { setConfirm(e.target.value); setError(""); }} />
          </div>

          <button
            type="submit"
            className="reg-btn"
            disabled={loading}
            style={{
              width: "100%", padding: "13px", borderRadius: "12px",
              background: textMain, color: dm ? "#000" : "#fff",
              fontWeight: 700, fontSize: "14px", border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "opacity 0.2s, transform 0.2s",
              opacity: loading ? 0.6 : 1, marginTop: "8px",
              fontFamily: "inherit", letterSpacing: "0.3px",
            }}
          >
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </div>

        {/* Login link */}
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "13px", color: textMuted }}>
          Already have an account?{" "}
          <button type="button" className="reg-link"
            onClick={() => setPage("login")}
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.55)", fontWeight: 600, fontSize: "13px", fontFamily: "inherit", padding: 0, transition: "color 0.2s" }}>
            Sign in →
          </button>
        </p>
      </form>
    </div>
  );
}

export default Register;
