import React, { useState } from "react";

function MapTool({ setPage, theme, dm }) {
  const [location, setLocation] = useState("Prayagraj, India");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [hoveredBtn, setHoveredBtn] = useState(null);
  const [zoom, setZoom] = useState(14);
  const [mapType, setMapType] = useState("m"); // m: map, k: satellite
  const [coords, setCoords] = useState(null);

  const styles = {
    container: {
      padding: "60px 20px",
      textAlign: "center",
      color: theme.navText,
      animation: "fadeInUp 0.6s ease both",
      fontFamily: "'Outfit', sans-serif",
    },
    card: {
      maxWidth: "800px",
      margin: "40px auto",
      padding: "30px",
      borderRadius: "20px",
      background: dm ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
      border: `1px solid ${theme.cardBorder}`,
      backdropFilter: "blur(14px)",
      boxShadow: theme.cardShadow,
    },
    searchBox: {
      display: "flex",
      gap: "10px",
      marginTop: "20px",
      justifyContent: "center",
      flexWrap: "wrap"
    },
    input: {
      padding: "10px 16px",
      borderRadius: "12px",
      border: `1px solid ${theme.cardBorder}`,
      background: dm ? "rgba(255,255,255,0.05)" : "#fff",
      color: theme.navText,
      width: "50%",
      minWidth: "200px",
      outline: "none",
      fontSize: "14px",
      fontFamily: "'Outfit', sans-serif",
    },
    button: {
      padding: "10px 20px",
      borderRadius: "12px",
      border: `1px solid ${theme.cardBorder}`,
      cursor: "pointer",
      background: dm ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.05)",
      color: theme.navText,
      fontWeight: "600",
      transition: "0.2s",
      fontFamily: "'Outfit', sans-serif",
    },
    controlsBox: {
      display: "flex",
      gap: "15px",
      marginTop: "15px",
      justifyContent: "center",
      flexWrap: "wrap",
      alignItems: "center"
    },
    map: {
      width: "100%",
      height: "450px",
      border: "none",
      borderRadius: "16px",
      marginTop: "20px",
    },
    coordsDisplay: {
      marginTop: "15px",
      fontSize: "13px",
      color: theme.counterColor,
      letterSpacing: "1px",
    }
  };

  // 🔍 Search manually
  const handleSearch = () => {
    if (query.trim() !== "") {
      setLocation(query);
      setCoords(null);
      setQuery("");
    }
  };

  // 📍 Auto Detect Location
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        setCoords({ lat: lat.toFixed(4), lon: lon.toFixed(4) });
        setLocation(`${lat},${lon}`);
        setLoading(false);
      },
      () => {
        alert("Unable to fetch location");
        setLoading(false);
      }
    );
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
        <h1 style={{ letterSpacing: "2px", textTransform: "uppercase", fontSize: "24px", color: theme.title }}>
          Advanced Map Tool
        </h1>

        {/* 🔍 SEARCH + 📍 AUTO DETECT */}
        <div style={styles.searchBox}>
          
          <input
            type="text"
            placeholder="Search location..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={styles.input}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />

          <button style={styles.button} onClick={handleSearch} onMouseEnter={(e) => e.target.style.background = dm ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"} onMouseLeave={(e) => e.target.style.background = styles.button.background}>
            Search
          </button>

          <button style={styles.button} onClick={detectLocation} onMouseEnter={(e) => e.target.style.background = dm ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"} onMouseLeave={(e) => e.target.style.background = styles.button.background}>
            📍 {loading ? "Detecting..." : "My Location"}
          </button>
        </div>

        {/* ⚙️ CONTROLS */}
        <div style={styles.controlsBox}>
          <button style={styles.button} onClick={() => setZoom(z => Math.max(1, z - 1))}>
            Zoom Out -
          </button>
          <span style={{ fontSize: "14px", fontWeight: "600", width: "40px" }}>{zoom}x</span>
          <button style={styles.button} onClick={() => setZoom(z => Math.min(20, z + 1))}>
            Zoom In +
          </button>
          
          <div style={{ marginLeft: "10px", display: "flex", border: `1px solid ${theme.cardBorder}`, borderRadius: "12px", overflow: "hidden" }}>
             <button style={{...styles.button, border: "none", borderRadius: "0", background: mapType === "m" ? (dm ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)") : "transparent"}} onClick={() => setMapType("m")}>Map</button>
             <button style={{...styles.button, border: "none", borderRadius: "0", borderLeft: `1px solid ${theme.cardBorder}`, background: mapType === "k" ? (dm ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)") : "transparent"}} onClick={() => setMapType("k")}>Satellite</button>
          </div>
        </div>

        {coords && (
          <div style={styles.coordsDisplay}>
            LAT: {coords.lat} | LON: {coords.lon}
          </div>
        )}

        {/* 🗺️ MAP */}
        <iframe
          title="map"
          src={`https://www.google.com/maps?q=${location}&t=${mapType}&z=${zoom}&output=embed`}
          style={styles.map}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default MapTool;
