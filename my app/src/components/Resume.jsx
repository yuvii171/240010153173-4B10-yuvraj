import React from "react";

// ─── RESUME DATA ─────────────────────────────────────────────────────────────
// Fill in any field marked with  // TODO  after reviewing
const RESUME = {
  name: "Yuvraj Singh",
  title: "Full-Stack Developer & AI Enthusiast",
  email: "singhashu8960@gmail.com",          // TODO: confirm correct email
  phone: "+91 8004964653",
  location: "India",                          // TODO: add city if desired e.g. "Lucknow, India"
  linkedin: "linkedin.com/in/yuvraj-singh-96391b307",
  github: "github.com/yuvii171",
  portfolio: "",                              // TODO: add deployed portfolio URL if any

  summary:
    "Passionate Full-Stack Developer and AI Enthusiast   " +
    "crafting enterprise-grade web applications. Skilled at the intersection of clean engineering " +
    "and thoughtful design — building products that are as beautiful as they are robust. " +
    "Strong background in algorithms, system architecture, and modern frameworks.",

  education: [
    {
      degree: "B.Tech — Computer Science & Engineering", // TODO: confirm exact degree name
      institution: "United College Of Engineering And Research, Prayagraj ",      // TODO: fill institution name
      year: "2024 – 2028",                                // TODO: confirm years
                               
    },
  ],

  experience: [
    // TODO: Add internships / jobs below. Example structure:
    // {
    //   role: "Frontend Developer Intern",
    //   company: "Company Name",
    //   duration: "Jun 2024 – Aug 2024",
    //   points: [
    //     "Built X feature using React and reduced load time by Y%",
    //     "Collaborated with a team of Z engineers to deliver ...",
    //   ],
    // },
  ],

  skills: {
    "Languages":        ["JavaScript", "Python", "Java", "C"],
    "Frontend":         ["React", "Next.js",  "HTML5", "CSS3", , "CSS"],
    "Backend":          ["Node.js", "Express.js", "REST APIs", "gRPC"],
    "AI / ML":          ["PyTorch", "LangChain"],                  // TODO: add more if applicable
    //"DevOps / Cloud":   ["AWS", "Kubernetes", "Docker"],           // TODO: confirm familiarity level
    "Tools":            ["Git", "GitHub", "VS Code", "Figma"],
    "Databases":        ["MongoDB"],                       // TODO: confirm databases used
  },

  projects: [
    {
      name: "OmniKit Portfolio Dashboard",
      tech: "React, Vite, CSS-in-JS",
      desc: "A premium dark-theme portfolio with a Bento-grid of interactive tools — Calculator, Weather API, Maps, Auth system, and more.",
      link: "github.com/yuvii171",                                  // TODO: add specific repo link
    },
    {
      name: "Weather Dashboard",
      tech: "React, OpenWeatherMap API",
      desc: "Real-time weather app with 5-day forecast, metric units, city search, and responsive UI.",
      link: "",
    },
    {
      name: "Login & Registration System",
      tech: "React, localStorage",
      desc: "Secure auth demo with hashed passwords, inline validation, and persistent user storage.",
      link: "",
    },
    {
      name: "Interactive Map Tool",
      tech: "React, Leaflet.js",
      desc: "Location explorer with marker pinning and geocoding integration.",
      link: "",
    },
    // TODO: add your remaining 6+ projects from your portfolio
  ],

  certifications: [
    // TODO: Add certifications. Example:
    // { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", year: "2024" },
  ],

  languages: ["English (Professional)", "Hindi (Native)"],  // TODO: adjust if needed
};
// ─────────────────────────────────────────────────────────────────────────────


function Resume({ setPage, theme, dm }) {
  const handlePrint = () => window.print();

  const c = {
    page:   "#ffffff",
    text:   "#111111",
    muted:  "#555555",
    border: "#e2e2e2",
    accent: "#111111",
    tag:    "#f3f4f6",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: dm ? "#0d0d0d" : "#f4f4f4",
      padding: "40px 20px 80px",
      fontFamily: "'Outfit', 'Poppins', sans-serif",
    }}>
      <style>{`
        @media print {
          .resume-toolbar { display: none !important; }
          body { background: #fff !important; }
          .resume-sheet {
            box-shadow: none !important;
            border-radius: 0 !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 32px 40px !important;
          }
        }
        .resume-section-title {
          font-size: 11px; font-weight: 700; letter-spacing: 2px;
          color: ${c.muted}; text-transform: uppercase;
          border-bottom: 1px solid ${c.border}; padding-bottom: 6px;
          margin-bottom: 14px; margin-top: 28px;
        }
        .resume-skill-tag {
          display: inline-block;
          background: ${c.tag}; color: ${c.muted};
          border-radius: 6px; padding: 3px 10px; font-size: 12px;
          margin: 3px 4px 3px 0;
        }
      `}</style>

      {/* ── Toolbar ── */}
      <div className="resume-toolbar" style={{
        maxWidth: 820, margin: "0 auto 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
      }}>
        <button
          onClick={() => setPage("landing")}
          style={{
            background: "transparent", border: `1px solid ${theme.cardBorder}`,
            borderRadius: "9999px", padding: "8px 18px", color: theme.statLabel,
            fontSize: "13px", cursor: "pointer", fontFamily: "inherit",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.target.style.color = theme.navText; e.target.style.borderColor = theme.navText; }}
          onMouseLeave={e => { e.target.style.color = theme.statLabel; e.target.style.borderColor = theme.cardBorder; }}
        >← Back</button>

        <button
          onClick={handlePrint}
          style={{
            background: "#ffffff", color: "#000000", border: "none",
            borderRadius: "9999px", padding: "9px 24px", fontSize: "13px",
            fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
            display: "flex", alignItems: "center", gap: 8,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
        >
          <span>⬇</span> Download / Print
        </button>
      </div>

      {/* ── Resume Sheet ── */}
      <div className="resume-sheet" style={{
        maxWidth: 820, margin: "0 auto",
        background: c.page, color: c.text,
        borderRadius: 16, boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
        padding: "48px 56px",
        fontFamily: "'Outfit', 'Poppins', sans-serif",
      }}>

        {/* HEADER */}
        <div style={{ marginBottom: 4 }}>
          <h1 style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-1px", margin: 0, color: c.accent }}>
            {RESUME.name}
          </h1>
          <p style={{ fontSize: 15, color: c.muted, margin: "4px 0 16px", fontWeight: 400 }}>
            {RESUME.title}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 24px", fontSize: 13, color: c.muted }}>
            {RESUME.email    && <span>✉ {RESUME.email}</span>}
            {RESUME.phone    && <span>📱 {RESUME.phone}</span>}
            {RESUME.location && <span>📍 {RESUME.location}</span>}
            {RESUME.linkedin && <span>in {RESUME.linkedin}</span>}
            {RESUME.github   && <span>⌥ {RESUME.github}</span>}
            {RESUME.portfolio && <span>🌐 {RESUME.portfolio}</span>}
          </div>
        </div>

        {/* SUMMARY */}
        <div className="resume-section-title">Summary</div>
        <p style={{ fontSize: 13.5, color: c.muted, lineHeight: 1.75, margin: 0 }}>
          {RESUME.summary}
        </p>

        {/* SKILLS */}
        <div className="resume-section-title">Technical Skills</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {Object.entries(RESUME.skills).map(([category, items]) => (
            <div key={category} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: c.text, minWidth: 110, paddingTop: 4 }}>
                {category}
              </span>
              <div>
                {items.map(skill => (
                  <span key={skill} className="resume-skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>



        {/* PROJECTS */}
        <div className="resume-section-title">Projects</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {RESUME.projects.map((p, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 700, fontSize: 14, color: c.text }}>{p.name}</span>
                <span style={{ fontSize: 11, color: c.muted, fontStyle: "italic" }}>{p.tech}</span>
              </div>
              <p style={{ fontSize: 13, color: c.muted, lineHeight: 1.65, margin: "3px 0 0" }}>{p.desc}</p>
              {p.link && (
                <a href={`https://${p.link}`} target="_blank" rel="noreferrer"
                  style={{ fontSize: 12, color: "#2563eb", textDecoration: "none" }}>
                  {p.link}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* EDUCATION */}
        <div className="resume-section-title">Education</div>
        {RESUME.education.map((edu, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: c.text }}>{edu.degree}</div>
              <div style={{ fontSize: 13, color: c.muted }}>{edu.institution}</div>
              <div style={{ fontSize: 12, color: c.muted }}>{edu.grade}</div>
            </div>
            <div style={{ fontSize: 12, color: c.muted, whiteSpace: "nowrap", marginLeft: 12 }}>{edu.year}</div>
          </div>
        ))}

        {/* CERTIFICATIONS */}
        {RESUME.certifications.length > 0 && (
          <>
            <div className="resume-section-title">Certifications</div>
            {RESUME.certifications.map((cert, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: c.muted, marginBottom: 6 }}>
                <span><strong style={{ color: c.text }}>{cert.name}</strong> — {cert.issuer}</span>
                <span>{cert.year}</span>
              </div>
            ))}
          </>
        )}

        {/* LANGUAGES */}
        <div className="resume-section-title">Languages</div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {RESUME.languages.map(lang => (
            <span key={lang} className="resume-skill-tag">{lang}</span>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Resume;
