import React, { useState, useCallback } from "react";

// ─── PASTE YOUR OPENWEATHERMAP API KEY HERE ───────────────────────────────────
const API_KEY = "4a11fe6f0dc71f9d9962ca89450306d2";
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = "https://api.openweathermap.org/data/2.5";

// ── Inline SVG icon helpers (no external dep needed) ──────────────────────────
const Icon = ({ d, size = 20, color = "currentColor", strokeWidth = 1.8, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const SearchIcon = ({ size, color }) => (
  <svg width={size || 18} height={size || 18} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const MapPinIcon = ({ size, color }) => (
  <svg width={size || 16} height={size || 16} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);

const WindIcon = ({ size, color }) => (
  <svg width={size || 18} height={size || 18} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
  </svg>
);

const DropletsIcon = ({ size, color }) => (
  <svg width={size || 18} height={size || 18} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
    <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
  </svg>
);

const EyeIcon = ({ size, color }) => (
  <svg width={size || 18} height={size || 18} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
  </svg>
);

const ThermometerIcon = ({ size, color }) => (
  <svg width={size || 18} height={size || 18} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
  </svg>
);

const CalendarIcon = ({ size, color }) => (
  <svg width={size || 16} height={size || 16} viewBox="0 0 24 24" fill="none" stroke={color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

// ── Weather condition → emoji mapping ─────────────────────────────────────────
const getWeatherEmoji = (conditionId) => {
  if (conditionId >= 200 && conditionId < 300) return "⛈️";
  if (conditionId >= 300 && conditionId < 400) return "🌦️";
  if (conditionId >= 500 && conditionId < 600) return "🌧️";
  if (conditionId >= 600 && conditionId < 700) return "❄️";
  if (conditionId >= 700 && conditionId < 800) return "🌫️";
  if (conditionId === 800) return "☀️";
  if (conditionId === 801) return "🌤️";
  if (conditionId === 802) return "⛅";
  if (conditionId >= 803) return "☁️";
  return "🌡️";
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function roundTemp(t) { return Math.round(t); }

// ── Spinner ────────────────────────────────────────────────────────────────────
const Spinner = () => (
  <div style={{
    width: 42, height: 42, borderRadius: "50%",
    border: "3px solid rgba(255,255,255,0.08)",
    borderTopColor: "rgba(255,255,255,0.7)",
    animation: "weatherSpin 0.75s linear infinite",
  }} />
);

// ── Main Component ─────────────────────────────────────────────────────────────
function Weather({ setPage, theme, dm }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  // Process the 5-day / 3-hour forecast into one entry per day.
  // Skips today (partial data) and collects the next 5 full calendar days.
  const processForecast = (list) => {
    const todayKey = new Date().toDateString();
    const days = {};
    list.forEach(item => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toDateString();
      if (dayKey === todayKey) return; // skip today — partial slots only
      if (!days[dayKey]) {
        days[dayKey] = { date, temps: [], conditionId: item.weather[0].id, desc: item.weather[0].main };
      }
      days[dayKey].temps.push(item.main.temp);
      // prefer midday snapshot for the condition icon
      if (date.getHours() >= 11 && date.getHours() <= 13) {
        days[dayKey].conditionId = item.weather[0].id;
        days[dayKey].desc = item.weather[0].main;
      }
    });
    return Object.values(days).slice(0, 5).map(d => ({
      day: DAYS[d.date.getDay()],
      emoji: getWeatherEmoji(d.conditionId),
      desc: d.desc,
      high: roundTemp(Math.max(...d.temps)),
      low: roundTemp(Math.min(...d.temps)),
    }));
  };

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) return;
    if (API_KEY === "YOUR_API_KEY_HERE") {
      setError("Please paste your OpenWeatherMap API key into the API_KEY constant at the top of Weather.jsx.");
      return;
    }
    setLoading(true);
    setError(null);
    setWeather(null);
    setForecast([]);
    try {
      const [currentRes, forecastRes] = await Promise.all([
        fetch(`${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
        fetch(`${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`),
      ]);
      if (!currentRes.ok) {
        if (currentRes.status === 404) throw new Error(`City "${city}" not found. Please check the spelling.`);
        if (currentRes.status === 401) throw new Error("Invalid API key. Check the API_KEY in Weather.jsx.");
        throw new Error("Failed to fetch weather data. Please try again.");
      }
      const currentData = await currentRes.json();
      const forecastData = await forecastRes.json();
      setWeather(currentData);
      setForecast(processForecast(forecastData.list));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(query);
  };

  // ── Styles ──────────────────────────────────────────────────────────────────
  const s = {
    page: {
      minHeight: "100vh",
      padding: "80px 24px 60px",
      fontFamily: "'Outfit', 'Poppins', sans-serif",
      color: theme.navText,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    },
    inner: {
      width: "100%",
      maxWidth: "860px",
    },
    header: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "36px",
    },
    backBtn: {
      background: "transparent",
      border: "none",
      cursor: "pointer",
      color: theme.statLabel,
      fontSize: "13px",
      padding: "0",
      fontFamily: "inherit",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      transition: "color 0.2s",
    },
    title: {
      fontSize: "clamp(22px, 3vw, 32px)",
      fontWeight: 800,
      letterSpacing: "-0.8px",
      color: theme.navText,
    },
    subtitle: {
      fontSize: "13px",
      color: theme.statLabel,
      marginTop: "2px",
    },
    searchForm: {
      display: "flex",
      gap: "10px",
      marginBottom: "40px",
      width: "100%",
    },
    searchWrap: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      gap: "10px",
      background: dm ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: "9999px",
      padding: "0 18px",
      transition: "border-color 0.25s",
    },
    searchInput: {
      flex: 1,
      background: "transparent",
      border: "none",
      outline: "none",
      fontSize: "14px",
      color: theme.navText,
      padding: "14px 0",
      fontFamily: "inherit",
    },
    searchBtn: {
      background: dm ? "#ffffff" : "#111111",
      color: dm ? "#000000" : "#ffffff",
      border: "none",
      borderRadius: "9999px",
      padding: "13px 28px",
      fontSize: "13px",
      fontWeight: 600,
      cursor: "pointer",
      fontFamily: "inherit",
      transition: "opacity 0.2s, transform 0.2s",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexShrink: 0,
    },
    mainCard: {
      background: dm ? "#1a1a1a" : "#ffffff",
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: "24px",
      padding: "36px 40px",
      marginBottom: "20px",
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: "32px",
      flexWrap: "wrap",
    },
    cityName: {
      fontSize: "clamp(24px, 3.5vw, 38px)",
      fontWeight: 800,
      letterSpacing: "-1px",
      color: theme.navText,
      display: "flex",
      alignItems: "center",
      gap: "8px",
      marginBottom: "4px",
    },
    condDesc: {
      fontSize: "15px",
      color: theme.statLabel,
      textTransform: "capitalize",
      marginBottom: "24px",
    },
    tempBig: {
      fontSize: "clamp(60px, 8vw, 90px)",
      fontWeight: 800,
      letterSpacing: "-4px",
      lineHeight: 1,
      color: theme.navText,
      marginBottom: "8px",
    },
    hiloRow: {
      display: "flex",
      gap: "12px",
      marginBottom: "28px",
    },
    hiloTag: {
      fontSize: "12px",
      fontWeight: 600,
      color: theme.statLabel,
      background: dm ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
      borderRadius: "9999px",
      padding: "4px 12px",
      border: `1px solid ${theme.cardBorder}`,
    },
    statRow: {
      display: "flex",
      flexWrap: "wrap",
      gap: "14px",
    },
    statChip: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      background: dm ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: "9999px",
      padding: "8px 16px",
      fontSize: "13px",
      color: theme.statLabel,
    },
    emojiWrap: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "96px",
      lineHeight: 1,
      flexShrink: 0,
      userSelect: "none",
    },
    forecastGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "12px",
    },
    forecastCard: {
      background: dm ? "#1a1a1a" : "#ffffff",
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: "20px",
      padding: "20px 12px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "10px",
      transition: "border-color 0.25s, transform 0.25s",
      cursor: "default",
    },
    forecastDay: {
      fontSize: "11px",
      fontWeight: 700,
      letterSpacing: "1.5px",
      color: theme.statLabel,
    },
    forecastEmoji: {
      fontSize: "32px",
      lineHeight: 1,
    },
    forecastHigh: {
      fontSize: "15px",
      fontWeight: 700,
      color: theme.navText,
    },
    forecastLow: {
      fontSize: "12px",
      color: theme.statLabel,
    },
    forecastDesc: {
      fontSize: "10px",
      color: theme.statLabel,
      textAlign: "center",
    },
    sectionLabel: {
      fontSize: "11px",
      fontWeight: 700,
      letterSpacing: "2px",
      color: theme.statLabel,
      marginBottom: "14px",
    },
    centerBox: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "16px",
      minHeight: "200px",
      color: theme.statLabel,
      fontSize: "14px",
    },
    errorBox: {
      background: "rgba(239,68,68,0.08)",
      border: "1px solid rgba(239,68,68,0.25)",
      borderRadius: "20px",
      padding: "24px 32px",
      color: "#f87171",
      fontSize: "14px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      marginBottom: "20px",
    },
    emptyState: {
      background: dm ? "#1a1a1a" : "#ffffff",
      border: `1px solid ${theme.cardBorder}`,
      borderRadius: "24px",
      padding: "60px 40px",
      textAlign: "center",
      color: theme.statLabel,
    },
  };

  const countryFlag = (code) => {
    if (!code || code.length !== 2) return "";
    return String.fromCodePoint(...[...code.toUpperCase()].map(c => 127397 + c.charCodeAt()));
  };

  return (
    <div style={s.page}>
      <style>{`
        @keyframes weatherSpin { to { transform: rotate(360deg); } }
        @keyframes weatherFadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .weather-forecast-card:hover { border-color: ${theme.cardBorderHover || (dm ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)")} !important; transform: translateY(-4px) !important; }
        .weather-search-wrap:focus-within { border-color: ${dm ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)"} !important; }
        .weather-search-btn:hover { opacity: 0.85 !important; transform: translateY(-1px) !important; }
        .weather-back:hover { color: ${theme.navText} !important; }
        @media (max-width: 640px) {
          .weather-forecast-grid { grid-template-columns: repeat(3, 1fr) !important; }
          .weather-main-card { padding: 24px !important; }
          .weather-emoji-wrap { font-size: 64px !important; }
        }
        @media (max-width: 420px) {
          .weather-forecast-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      <div style={s.inner}>
        {/* ── Header ── */}
        <div style={s.header}>
          <button
            className="weather-back"
            style={s.backBtn}
            onClick={() => setPage("landing")}
          >
            ← Back
          </button>
          <span style={{ color: theme.cardBorder, fontSize: "14px" }}>|</span>
          <div>
            <div style={s.title}>Weather Dashboard</div>
            <div style={s.subtitle}>Real-time weather powered by OpenWeatherMap</div>
          </div>
        </div>

        {/* ── Search ── */}
        <form style={s.searchForm} onSubmit={handleSubmit}>
          <div className="weather-search-wrap" style={s.searchWrap}>
            <SearchIcon color={theme.statLabel} size={18} />
            <input
              style={s.searchInput}
              type="text"
              placeholder="Search for a city…  e.g. London, Tokyo, New York"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="City search"
            />
          </div>
          <button
            type="submit"
            className="weather-search-btn"
            style={s.searchBtn}
            disabled={loading}
          >
            <SearchIcon color={dm ? "#000" : "#fff"} size={15} />
            Search
          </button>
        </form>

        {/* ── Error ── */}
        {error && (
          <div style={s.errorBox}>
            <span style={{ fontSize: 22 }}>⚠️</span>
            {error}
          </div>
        )}

        {/* ── Loading ── */}
        {loading && (
          <div style={s.centerBox}>
            <Spinner />
            <span>Fetching weather data…</span>
          </div>
        )}

        {/* ── Weather Data ── */}
        {!loading && weather && (
          <div style={{ animation: "weatherFadeIn 0.45s ease both" }}>
            {/* Current weather card */}
            <div className="weather-main-card" style={s.mainCard}>
              <div style={{ flex: 1, minWidth: "220px" }}>
                <div style={s.cityName}>
                  <MapPinIcon color={theme.statLabel} size={20} />
                  {weather.name}{weather.sys?.country ? `, ${weather.sys.country}` : ""}
                  <span style={{ marginLeft: 4, fontSize: "24px" }}>
                    {countryFlag(weather.sys?.country)}
                  </span>
                </div>
                <div style={s.condDesc}>{weather.weather[0].description}</div>
                <div style={s.tempBig}>{roundTemp(weather.main.temp)}°C</div>
                <div style={s.hiloRow}>
                  <span style={s.hiloTag}>↑ {roundTemp(weather.main.temp_max)}°C</span>
                  <span style={s.hiloTag}>↓ {roundTemp(weather.main.temp_min)}°C</span>
                  <span style={s.hiloTag}>Feels {roundTemp(weather.main.feels_like)}°C</span>
                </div>
                <div style={s.statRow}>
                  <span style={s.statChip}>
                    <DropletsIcon color={theme.statLabel} size={15} />
                    {weather.main.humidity}% humidity
                  </span>
                  <span style={s.statChip}>
                    <WindIcon color={theme.statLabel} size={15} />
                    {Math.round(weather.wind.speed * 3.6)} km/h wind
                  </span>
                  {weather.visibility && (
                    <span style={s.statChip}>
                      <EyeIcon color={theme.statLabel} size={15} />
                      {(weather.visibility / 1000).toFixed(1)} km
                    </span>
                  )}
                  <span style={s.statChip}>
                    <ThermometerIcon color={theme.statLabel} size={15} />
                    {weather.main.pressure} hPa
                  </span>
                </div>
              </div>

              {/* Large weather emoji */}
              <div className="weather-emoji-wrap" style={s.emojiWrap}>
                {getWeatherEmoji(weather.weather[0].id)}
                <div style={{
                  marginTop: "12px", fontSize: "12px", fontWeight: 600,
                  letterSpacing: "1.5px", color: theme.statLabel,
                }}>
                  {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
                <div style={{ fontSize: "12px", color: theme.statLabel, marginTop: "2px" }}>
                  {new Date().toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })}
                </div>
              </div>
            </div>

            {/* 5-day forecast */}
            {forecast.length > 0 && (
              <div>
                <div style={s.sectionLabel}>5-DAY FORECAST</div>
                <div className="weather-forecast-grid" style={s.forecastGrid}>
                  {forecast.map((day, i) => (
                    <div
                      key={i}
                      className="weather-forecast-card"
                      style={s.forecastCard}
                    >
                      <div style={s.forecastDay}>{day.day.toUpperCase()}</div>
                      <div style={s.forecastEmoji}>{day.emoji}</div>
                      <div style={s.forecastDesc}>{day.desc}</div>
                      <div style={s.forecastHigh}>{day.high}°</div>
                      <div style={s.forecastLow}>{day.low}°</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Empty / Welcome state ── */}
        {!loading && !weather && !error && (
          <div style={s.emptyState}>
            <div style={{ fontSize: "56px", marginBottom: "16px" }}>🌍</div>
            <div style={{ fontSize: "18px", fontWeight: 700, color: theme.navText, marginBottom: "8px" }}>
              Search any city to get started
            </div>
            <div style={{ fontSize: "13px", color: theme.statLabel, maxWidth: "380px", margin: "0 auto" }}>
              Enter a city name above to see real-time temperature, humidity, wind speed, and a 5-day forecast.
            </div>
            <div style={{
              marginTop: "28px", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap",
            }}>
              {["London", "Tokyo", "New York", "Mumbai", "Paris"].map(city => (
                <button
                  key={city}
                  onClick={() => { setQuery(city); fetchWeather(city); }}
                  style={{
                    background: dm ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
                    border: `1px solid ${theme.cardBorder}`,
                    borderRadius: "9999px",
                    padding: "7px 18px",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: theme.statLabel,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => {
                    e.target.style.color = theme.navText;
                    e.target.style.borderColor = dm ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)";
                  }}
                  onMouseLeave={e => {
                    e.target.style.color = theme.statLabel;
                    e.target.style.borderColor = theme.cardBorder;
                  }}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
