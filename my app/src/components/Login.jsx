import React, { useState } from "react";
import { loginUser } from "../utils/authStore";

function Login({ onLogin, onGoRegister, onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [showPass, setShowPass] = useState(false);

  // ── dark theme (matches app's existing dark palette) ──────────────────────
  const bg        = "#000000";
  const card      = "#1a1a1a";
  const border    = "rgba(255,255,255,0.08)";
  const textMain  = "#ffffff";
  const textMuted = "#9ca3af";
  const inputBg   = "rgba(255,255,255,0.04)";
  const accent    = "#ffffff";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!username.trim()) { setError("Please enter your username."); return ; }
    if (!password)        { setError("Please enter your password."); return  }

    setLoading(true);
    // simulate slight async delay for feel
    await new Promise(r => setTimeout(r, 400));
    const result = loginUser({ username: username.trim(), password });
    setLoading(false);

    if (result.ok) {
      onLogin(result.user);
    } else {
      setError(result.error);
    }
  };

  const inputStyle = {
    width: "100%", padding: "13px 14px", borderRadius: "12px",
    border: `1px solid ${error ? "rgba(239,68,68,0.4)" : border}`,
    background: inputBg, color: textMain, outline: "none",
    fontSize: "14px", fontFamily: "'Outfit', 'Poppins', sans-serif",
    boxSizing: "border-box", transition: "border-color 0.2s",
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: bg, fontFamily: "'Outfit', 'Poppins', sans-serif",
    }}>
      <style>{`
        @keyframes loginFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .login-input:focus { border-color: rgba(255,255,255,0.3) !important; }
        .login-btn:hover:not(:disabled) { opacity: 0.88 !important; transform: translateY(-1px) !important; }
        .login-link:hover { color: #ffffff !important; }
        .pass-toggle:hover { color: #ffffff !important; }
      `}</style>

      <form
        onSubmit={handleSubmit}
        style={{
          width: "min(420px, 92vw)", background: card,
          border: `1px solid ${border}`, borderRadius: "24px",
          padding: "44px 40px", display: "flex", flexDirection: "column",
          gap: "0", animation: "loginFadeUp 0.5s ease both",
          boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Back button — only shown when accessed as a project page */}
        {onBack && (
          <button type="button" onClick={onBack}
            style={{ alignSelf: "flex-start", background: "none", border: "none", cursor: "pointer", color: textMuted, fontSize: "13px", fontFamily: "inherit", padding: "0 0 16px", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = textMain}
            onMouseLeave={e => e.target.style.color = textMuted}
          >← Back</button>
        )}

        {/* Logo */}
        <div style={{
          width: 44, height: 44, borderRadius: "50%", background: textMain,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 800, fontSize: "14px", color: bg, marginBottom: "28px",
        }}>YS</div>

        <h2 style={{ color: textMain, fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "6px" }}>
          Welcome back
        </h2>
        <p style={{ color: textMuted, fontSize: "13px", marginBottom: "32px" }}>
          Sign in to your account to continue.
        </p>

        {/* Error banner */}
        {error && (
          <div style={{
            background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)",
            borderRadius: "12px", padding: "11px 14px", color: "#f87171",
            fontSize: "13px", marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px",
          }}>
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Username */}
        <label style={{ color: textMuted, fontSize: "12px", fontWeight: 600, letterSpacing: "0.5px", marginBottom: "6px" }}>
          USERNAME
        </label>
        <input
          className="login-input"
          style={{ ...inputStyle, marginBottom: "16px" }}
          type="text"
          placeholder="your_username"
          value={username}
          onChange={e => { setUsername(e.target.value); setError(""); }}
          autoComplete="username"
        />

        {/* Password */}
        <label style={{ color: textMuted, fontSize: "12px", fontWeight: 600, letterSpacing: "0.5px", marginBottom: "6px" }}>
          PASSWORD
        </label>
        <div style={{ position: "relative", marginBottom: "28px" }}>
          <input
            className="login-input"
            style={{ ...inputStyle, paddingRight: "44px" }}
            type={showPass ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={e => { setPassword(e.target.value); setError(""); }}
            autoComplete="current-password"
          />
          <button
            type="button"
            className="pass-toggle"
            onClick={() => setShowPass(v => !v)}
            style={{
              position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer",
              color: textMuted, fontSize: "16px", padding: 0, transition: "color 0.2s",
            }}
          >
            {showPass ? "🙈" : "👁"}
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="login-btn"
          disabled={loading}
          style={{
            width: "100%", padding: "13px", borderRadius: "12px",
            background: accent, color: bg, fontWeight: 700,
            fontSize: "14px", border: "none", cursor: loading ? "not-allowed" : "pointer",
            transition: "opacity 0.2s, transform 0.2s",
            opacity: loading ? 0.6 : 1, letterSpacing: "0.3px",
            fontFamily: "inherit",
          }}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>

        {/* Register link */}
        <p style={{ textAlign: "center", marginTop: "22px", fontSize: "13px", color: textMuted }}>
          Don't have an account?{" "}
          <button
            type="button"
            className="login-link"
            onClick={onGoRegister}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "rgba(255,255,255,0.6)", fontWeight: 600, fontSize: "13px",
              fontFamily: "inherit", padding: 0, transition: "color 0.2s",
            }}
          >
            Create one →
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
