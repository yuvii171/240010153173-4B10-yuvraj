/* ===================================================
   KARTHIK S — Portfolio JavaScript
   Navbar scroll, mobile menu, scroll-reveal, active links
   =================================================== */

(function () {
  'use strict';

  /* ── NAVBAR SCROLL SHADOW ── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    highlightNav();
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── HAMBURGER / MOBILE MENU ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // close on link click
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  /* ── ACTIVE NAV HIGHLIGHT ── */
  const sections = ['hero', 'specializations', 'about', 'skills', 'projects'];
  const navLinkMap = {
    hero:             document.getElementById('nav-home'),
    specializations:  document.getElementById('nav-spec'),
    about:            document.getElementById('nav-about'),
    skills:           document.getElementById('nav-skills'),
    projects:         document.getElementById('nav-projects'),
  };

  function highlightNav() {
    const scrollY = window.scrollY + 100;
    let current = 'hero';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) current = id;
    });
    Object.values(navLinkMap).forEach(l => l && l.classList.remove('active'));
    if (navLinkMap[current]) navLinkMap[current].classList.add('active');
  }

  /* ── SCROLL REVEAL ── */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach(el => observer.observe(el));

  /* ── PROJECT CARD TILT (subtle 3-D on hover) ── */
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `translateY(-6px) perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ── SPEC CARD ICON hover color cycle ── */
  const ACCENT_COLORS = ['#a78bfa','#60a5fa','#34d399','#fb923c','#f472b6'];
  document.querySelectorAll('.spec-card').forEach((card, i) => {
    const icon = card.querySelector('.spec-icon');
    card.addEventListener('mouseenter', () => {
      icon.style.color = ACCENT_COLORS[i % ACCENT_COLORS.length];
      icon.style.borderColor = ACCENT_COLORS[i % ACCENT_COLORS.length] + '44';
    });
    card.addEventListener('mouseleave', () => {
      icon.style.color = '';
      icon.style.borderColor = '';
    });
  });

  /* ── PILL TAG hover ripple ── */
  document.querySelectorAll('.pill-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      tag.style.transform = 'scale(0.93)';
      setTimeout(() => { tag.style.transform = ''; }, 150);
    });
  });

  /* ── STATS COUNTER ANIMATION ── */
  const statNums = document.querySelectorAll('.stat-num');
  const statsSection = document.getElementById('about');

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNums.forEach(el => animateCounter(el));
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  if (statsSection) statsObserver.observe(statsSection);

  function animateCounter(el) {
    // extract leading digits only
    const full = el.textContent;
    const match = full.match(/^(\d+)/);
    if (!match) return;
    const target = parseInt(match[1]);
    const plus   = el.querySelector('.stat-plus');
    const plusText = plus ? plus.outerHTML : '';
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.innerHTML = (current < 10 ? '0' + current : String(current)) + plusText;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ── SMOOTH SCROLL for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();
