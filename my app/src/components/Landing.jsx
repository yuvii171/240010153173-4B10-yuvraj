import React, { useState } from 'react';
import { HOME_BUTTONS } from '../constants/buttons';

function Landing({ setPage, theme, dm, hoveredBtn, setHoveredBtn, setIsLoggedIn, setDarkMode, darkMode, showToast }) {

  const [activeFilter, setActiveFilter] = useState('All');

  const skills = [
    "Frontend Development", "Backend Development", "React / Next.js",
    "App Development","UI/UX Design", "API Integrations",
  ];

  const sidebarLinks = ["All", "Web Design", "Development", "Graphic Design", "Wordpress", "Copywriting"];

  /* ── filtered cards ── */
  const filteredButtons = activeFilter === 'All'
    ? HOME_BUTTONS
    : HOME_BUTTONS.filter(b => b.category === activeFilter);

  /* ── shared card border/bg colours ── */
  const cardBase = {
    background: theme.card,
    border: `1px solid ${theme.cardBorder}`,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

        .portfolio-page {
          font-family: 'Poppins', sans-serif;
          background-color: ${theme.bg};
          color: ${theme.navText};
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-bottom: 80px;
          transition: background 0.4s ease, color 0.4s ease;
        }

        .main-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 0;
          padding: 0 32px;
        }

        /* ─── HERO ─── */
        .hero-section {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 100px 0 80px;
          gap: 60px;
        }
        .hero-left { flex: 1; max-width: 560px; }
        .hero-greeting {
          font-size: 15px; font-weight: 400;
          color: ${theme.statLabel};
          margin-bottom: 14px; letter-spacing: 0.3px;
        }
        .hero-headline {
          font-size: clamp(34px, 4.5vw, 58px);
          font-weight: 800; line-height: 1.08;
          letter-spacing: -1.5px;
          color: ${theme.navText};
          margin-bottom: 22px;
        }
        .hero-sub {
          font-size: 15px; font-weight: 300;
          color: ${theme.statLabel};
          line-height: 1.75; max-width: 460px;
          margin-bottom: 36px;
        }
        .hero-actions { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }

        .btn-download {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 12px 26px;
          background: ${theme.navText};
          color: ${theme.bg};
          border-radius: 9999px;
          font-size: 13.5px; font-weight: 600;
          cursor: pointer; border: none;
          transition: opacity 0.25s, transform 0.25s;
          font-family: 'Poppins', sans-serif;
        }
        .btn-download:hover { opacity: 0.88; transform: translateY(-2px); }

        .social-icons { display: flex; gap: 10px; }
        .social-icon {
          width: 42px; height: 42px; border-radius: 50%;
          border: 1px solid ${theme.cardBorder};
          display: flex; align-items: center; justify-content: center;
          color: ${theme.statLabel}; font-size: 18px;
          text-decoration: none;
          transition: border-color 0.25s, color 0.25s, transform 0.25s;
        }
        .social-icon:hover {
          border-color: ${theme.navText};
          color: ${theme.navText};
          transform: translateY(-2px);
        }

        .hero-right { flex-shrink: 0; position: relative; }
        .hero-img-wrapper {
          width: 320px; height: 400px;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid ${theme.cardBorder};
          background: ${theme.card};
          display: flex; align-items: center; justify-content: center;
        }
        .hero-initials {
          font-size: 80px; font-weight: 800;
          color: ${theme.statLabel};
          opacity: 0.4; line-height: 1;
          font-family: 'Poppins', sans-serif;
          user-select: none;
        }
        .hero-badge {
          position: absolute; bottom: -14px; left: 50%;
          transform: translateX(-50%);
          display: flex; align-items: center; gap: 8px;
          background: ${theme.card};
          border: 1px solid ${theme.cardBorder};
          border-radius: 9999px; padding: 8px 18px;
          font-size: 12.5px; font-weight: 500;
          color: ${theme.statLabel}; white-space: nowrap;
        }
        .badge-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #4ade80;
          animation: pulseDot 2s ease-in-out infinite;
        }

        /* ─── SECTION WRAPPER ─── */
        .ks-section {
          width: 100%;
          padding: 80px 0;
          border-top: 1px solid ${theme.cardBorder};
        }
        .section-header { text-align: center; margin-bottom: 52px; }
        .section-title {
          font-size: clamp(28px, 3.5vw, 42px);
          font-weight: 800; letter-spacing: -1px;
          color: ${theme.navText}; margin-bottom: 10px;
        }
        .section-sub {
          font-size: 14px; color: ${theme.statLabel};
          font-weight: 300;
        }

        /* ─── SPECIALIZATIONS (4-col cards) ─── */
        .spec-grid {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .spec-card {
          flex: 0 1 340px;
          max-width: 340px;
          background: ${theme.card};
          border: 1px solid ${theme.cardBorder};
          border-radius: 18px; padding: 28px 22px;
          transition: border-color 0.28s, transform 0.28s, background 0.28s;
          position: relative; overflow: hidden;
        }
        .spec-card:hover {
          border-color: ${theme.cardBorderHover};
          background: ${theme.cardHover};
          transform: translateY(-4px);
        }
        .spec-icon {
          width: 44px; height: 44px; border-radius: 12px;
          background: ${theme.statBg};
          border: 1px solid ${theme.statBorder};
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; margin-bottom: 16px;
        }
        .spec-card h3 { font-size: 15px; font-weight: 700; color: ${theme.navText}; margin-bottom: 8px; }
        .spec-card p { font-size: 12.5px; color: ${theme.statLabel}; line-height: 1.65; }

        /* ─── ABOUT ─── */
        .about-desc {
          text-align: center; max-width: 780px; margin: 0 auto 50px;
          font-size: 15px; color: ${theme.statLabel}; line-height: 1.85; font-weight: 300;
        }
        .approach-row { display: flex; gap: 14px; margin-bottom: 52px; }
        .approach-card {
          flex: 1;
          background: ${theme.card};
          border: 1px solid ${theme.cardBorder};
          border-radius: 9999px;
          padding: 24px 28px;
          display: flex; flex-direction: column; gap: 4px;
          transition: border-color 0.28s, transform 0.28s;
          cursor: default;
        }
        .approach-card:hover {
          border-color: ${theme.cardBorderHover};
          transform: translateY(-2px);
        }
        .approach-num { font-size: 11px; font-weight: 600; letter-spacing: 2px; color: ${theme.statLabel}; }
        .approach-title { font-size: 15px; font-weight: 700; color: ${theme.navText}; }
        .approach-desc { font-size: 12px; color: ${theme.statLabel}; line-height: 1.6; }

        .stats-row {
          display: flex; align-items: center;
          border: 1px solid ${theme.cardBorder};
          background: ${theme.card};
          border-radius: 18px; padding: 36px 56px;
        }
        .stat-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; text-align: center; }
        .stat-num { font-size: 48px; font-weight: 800; color: ${theme.navText}; line-height: 1; letter-spacing: -2px; }
        .stat-plus { font-size: 28px; font-weight: 700; color: ${theme.statLabel}; }
        .stat-label { font-size: 12.5px; color: ${theme.statLabel}; font-weight: 400; line-height: 1.5; }
        .stat-divider { width: 1px; height: 60px; background: ${theme.cardBorder}; flex-shrink: 0; margin: 0 36px; }

        /* ─── SKILLS ─── */
        .skills-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; max-width: 100%; }
        .skill-chip {
          background: ${theme.statBg};
          border: 1px solid ${theme.statBorder};
          color: ${theme.statLabel};
          padding: 9px 16px; border-radius: 9999px;
          font-size: 12.5px; font-weight: 500;
          display: flex; align-items: center; gap: 8px;
          transition: all 0.25s ease; cursor: default;
        }
        .skill-chip:hover {
          border-color: ${theme.cardBorderHover};
          color: ${theme.navText};
          transform: translateY(-2px);
        }
        .skill-dot { width: 5px; height: 5px; border-radius: 50%; background: ${theme.navText}; opacity: 0.4; flex-shrink: 0; }

        /* ─── PORTFOLIO GRID ─── */
        .portfolio-header { display: flex; align-items: center; gap: 20px; margin-bottom: 28px; flex-wrap: wrap; }
        .filter-pills { display: flex; gap: 8px; flex-wrap: wrap; }
        .filter-pill {
          padding: 6px 16px; border-radius: 9999px;
          font-size: 12px; font-weight: 500;
          cursor: pointer; transition: all 0.22s ease; border: none;
          font-family: 'Poppins', sans-serif;
        }
        .portfolio-grid {
          display: grid; grid-template-columns: repeat(5,1fr); gap: 14px;
        }
        .portfolio-card {
          background: ${theme.card};
          border: 1px solid ${theme.cardBorder};
          border-radius: 18px; overflow: hidden;
          display: flex; flex-direction: column;
          transition: border-color 0.28s, transform 0.28s, box-shadow 0.28s;
          cursor: pointer;
        }
        .portfolio-card:hover {
          border-color: ${theme.cardBorderHover};
          transform: translateY(-5px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.4);
        }
        .card-thumb {
          height: 110px;
          background: ${dm ? '#1a1a1a' : '#f0f0f0'};
          display: flex; align-items: center; justify-content: center;
          font-size: 28px;
          border-bottom: 1px solid ${theme.cardBorder};
        }
        .card-body { padding: 14px 14px 16px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
        .card-label { font-size: 13px; font-weight: 700; color: ${theme.navText}; line-height: 1.3; }
        .card-desc { font-size: 11px; color: ${theme.statLabel}; line-height: 1.55; }
        .card-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
        .card-tag {
          padding: 3px 10px; border-radius: 9999px;
          background: ${theme.statBg};
          border: 1px solid ${theme.statBorder};
          font-size: 10px; font-weight: 500; color: ${theme.statLabel};
        }
        .view-link {
          font-size: 11px; font-weight: 600; color: ${theme.statLabel};
          display: inline-flex; align-items: center; gap: 4px;
          margin-top: auto; padding-top: 8px;
          transition: color 0.22s, gap 0.22s;
        }
        .portfolio-card:hover .view-link { color: ${theme.navText}; gap: 8px; }

        /* ─── CONTACT ─── */
        .contact-card {
          background: ${theme.card};
          border: 1px solid ${theme.cardBorder};
          border-radius: 20px; padding: 40px;
          display: grid; grid-template-columns: 1fr 1fr; gap: 40px;
        }
        .contact-left h4 { color: ${theme.navText}; font-size: 15px; font-weight: 700; margin-bottom: 18px; }
        .contact-info-row {
          display: flex; align-items: center; gap: 12px;
          color: ${theme.statLabel}; font-size: 13px; margin-bottom: 14px;
        }
        .contact-icon {
          width: 32px; height: 32px; border-radius: 8px;
          background: ${theme.statBg}; border: 1px solid ${theme.statBorder};
          display: flex; align-items: center; justify-content: center;
          font-size: 14px; flex-shrink: 0;
        }
        .contact-right form { display: flex; flex-direction: column; gap: 14px; }
        .contact-input {
          background: ${theme.inputBg};
          border: 1px solid ${theme.inputBorder};
          border-radius: 12px; padding: 12px 16px;
          color: ${theme.navText}; font-size: 13px;
          font-family: 'Poppins', sans-serif;
          outline: none; transition: border-color 0.25s;
          width: 100%;
        }
        .contact-input:focus { border-color: ${theme.cardBorderHover}; }
        textarea.contact-input { resize: none; border-radius: 12px; }
        .contact-submit {
          background: ${theme.navText};
          color: ${theme.bg};
          border: none; border-radius: 9999px;
          padding: 12px 32px; font-size: 13px; font-weight: 600;
          cursor: pointer; align-self: flex-start;
          font-family: 'Poppins', sans-serif;
          transition: opacity 0.25s, transform 0.25s;
          letter-spacing: 0.3px;
        }
        .contact-submit:hover { opacity: 0.85; transform: translateY(-2px); }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 900px) {
          .spec-grid { grid-template-columns: repeat(2,1fr); }
          .portfolio-grid { grid-template-columns: repeat(3,1fr); }
          .hero-section { flex-direction: column-reverse; text-align: center; padding: 60px 0; }
          .hero-left { max-width: 100%; }
          .hero-sub { margin-left: auto; margin-right: auto; }
          .hero-actions { justify-content: center; }
          .approach-row { flex-direction: column; }
          .stats-row { flex-direction: column; gap: 24px; padding: 32px; }
          .stat-divider { width: 60px; height: 1px; margin: 0; }
          .contact-card { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .portfolio-grid { grid-template-columns: repeat(2,1fr); }
          .skills-grid { grid-template-columns: repeat(2,1fr); }
          .main-container { padding: 0 16px; }
        }
      `}</style>

      <div className="portfolio-page">
        <div className="main-container">

          {/* ═══ HERO ═══ */}
          <div className="hero-section">
            <div className="hero-left">
              <p className="hero-greeting">I am Yuvraj Singh,</p>
              <h1 className="hero-headline">Full-Stack Developer &amp; AI Enthusiast.</h1>
              <p className="hero-sub">
                Synthesizing modern web frameworks with intelligent architectures
                to craft performant, secure, and beautifully designed applications.
              </p>
              <div className="hero-actions">
                <button className="btn-download" onClick={() => setPage('resume')}>
                  ⬇ Download Resume
                </button>
                <div className="social-icons">
                  <a className="social-icon" href="https://www.linkedin.com/in/yuvraj-singh-96391b307/" target="_blank" rel="noreferrer" title="LinkedIn">in</a>
                  <a className="social-icon" href="https://github.com/yuvii171" target="_blank" rel="noreferrer" title="GitHub">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-img-wrapper">
                <span className="hero-initials">YS</span>
              </div>
              <div className="hero-badge">
                <span className="badge-dot" />
                Available for work
              </div>
            </div>
          </div>

          {/* ═══ SPECIALIZATIONS ═══ */}
          <div className="ks-section">
            <div className="section-header">
              <h2 className="section-title">Specializations</h2>
              <p className="section-sub">What I build, architect, and deliver.</p>
            </div>
            <div className="spec-grid">
              {[
                { icon: '⚛️', title: 'Frontend Engineering', desc: 'React, Next.js, TypeScript — pixel-perfect UIs with smooth micro-animations and accessibility built-in.' },
                { icon: '🖥️', title: 'Backend Systems', desc: 'Node.js, Python, Java — scalable REST & gRPC services with event-driven, microservice patterns.' }
              ].map((s, i) => (
                <div className="spec-card" key={i}>
                  <div className="spec-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div style={{ marginTop: '14px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {[['React', 'Node.js'], ['Python', 'Java'], ['PyTorch', 'LangChain'], ['AWS', 'Kubernetes']][i].map(t => (
                      <span key={t} className="card-tag">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ═══ ABOUT ME ═══ */}
          <div className="ks-section">
            <div className="section-header">
              <h2 className="section-title">About Me</h2>
            </div>
            <p className="about-desc">
              I'm Yuvraj Singh — a passionate Full-Stack Developer and AI Enthusiast with hands-on experience
              crafting enterprise-grade web applications. I thrive at the intersection of clean engineering
              and thoughtful design, building products that are as beautiful as they are robust.
              My background in algorithms, system architecture, and modern frameworks lets me deliver
              solutions that scale from startup to enterprise.
            </p>

            <div className="approach-row">
              {[
                { num: '01', title: 'Design Systems', desc: 'Component-driven, accessible, and pixel-perfect from day one.' },
                { num: '02', title: 'Build for Scale', desc: 'Architecture that handles 10× growth without painful refactors.' },
                { num: '03', title: 'Security First', desc: 'Security-first mindset baked into every layer of the stack.' },
              ].map(a => (
                <div className="approach-card" key={a.num}>
                  <span className="approach-num">{a.num}</span>
                  <span className="approach-title">{a.title}</span>
                  <span className="approach-desc">{a.desc}</span>
                </div>
              ))}
            </div>

            <div className="stats-row">
              <div className="stat-item">
                <span className="stat-num">10<span className="stat-plus">+</span></span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num">04<span className="stat-plus">+</span></span>
                <span className="stat-label">Core Technologies</span>
              </div>
            </div>
          </div>

          {/* ═══ SKILLS ═══ */}
          <div className="ks-section">
            <div className="section-header">
              <h2 className="section-title">Skills</h2>
              <p className="section-sub">Technologies I use every day.</p>
            </div>
            <div className="skills-grid">
              {skills.map((skill, idx) => (
                <div className="skill-chip" key={idx}>
                  <span className="skill-dot" />
                  {skill}
                </div>
              ))}
            </div>
          </div>

          {/* ═══ PORTFOLIO / APPS ═══ */}
          <div className="ks-section">
            <div className="section-header">
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-sub">Interactive modules — click to explore.</p>
            </div>

            {/* Filter pills */}
            <div className="portfolio-header">
              <div className="filter-pills">
                {sidebarLinks.map(link => (
                  <button
                    key={link}
                    className="filter-pill"
                    onClick={() => setActiveFilter(link)}
                    style={{
                      background: activeFilter === link
                        ? (dm ? '#ffffff' : '#111111')
                        : (dm ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'),
                      color: activeFilter === link
                        ? (dm ? '#000000' : '#ffffff')
                        : theme.statLabel,
                      border: `1px solid ${activeFilter === link ? 'transparent' : theme.cardBorder}`,
                    }}
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            <div className="portfolio-grid">
              {HOME_BUTTONS.map((btn, index) => (
                <div
                  key={index}
                  className="portfolio-card"
                  onClick={() => {
                    if (btn.goTo) setPage(btn.goTo);
                    else showToast('Feature coming soon!');
                  }}
                >
                  <div className="card-thumb">{btn.icon}</div>
                  <div className="card-body">
                    <div className="card-label">{btn.label}</div>
                    <div className="card-desc">{btn.desc}</div>
                    <div className="card-tags">
                      <span className="card-tag">{btn.goTo || 'demo'}</span>
                    </div>
                    <span className="view-link">Open →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ═══ CONTACT ME ═══ */}
          <div className="ks-section">
            <div className="section-header">
              <h2 className="section-title">Contact Me</h2>
              <p className="section-sub">Let's build something great together.</p>
            </div>
            
            <div className="contact-card">
              <div className="contact-left">
                <h4>Contact Info</h4>
                <div className="contact-info-row">
                  <span className="contact-icon">✉</span> singhashu8960@example.com
                </div>
                <div className="contact-info-row">
                  <span className="contact-icon">📱</span> +91 8004964653
                </div>
                <h4 style={{ marginTop: '28px' }}>Social Handles</h4>
                <div className="contact-info-row">
                  <span className="contact-icon">in</span> www.linkedin.com/in/yuvraj-singh-96391b307/
                </div>
                <div className="contact-info-row">
                  <span className="contact-icon">⌥</span> github.com/yuvii171
                </div>
              </div>
              
              <div className="contact-right">
                <form onSubmit={e => e.preventDefault()}>
                  <input type="text" className="contact-input" placeholder="Your Name" />
                  <input type="email" className="contact-input" placeholder="Email Address" />
                  <textarea rows="5" className="contact-input" placeholder="Your Message" />
                  <button
                    type="submit"
                    className="contact-submit"
                    onClick={() => showToast('Message sent! ✅')}
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Landing;
