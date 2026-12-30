/* ==========================================================================
   Umar Hayat | Lodhi Developer — Portfolio Engine & Firebase Google Auth
   ========================================================================== */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';

(function () {
  const STORAGE_KEY = 'lodhi_portfolio_cfg_v1';

  const DEFAULT_PROJECTS = [
    {
      title: 'Luxury Fashion Store',
      stack: 'HTML · CSS · JavaScript · Three.js',
      cat: 'ecommerce 3d',
      tag: 'E-Commerce',
      url: '',
      desc: 'Interactive 3D product showcase and responsive e-commerce storefront with smooth cart flow and dark-luxury styling.'
    },
    {
      title: 'Studio Interior Showcase',
      stack: 'HTML · CSS · JavaScript · GSAP',
      cat: '3d',
      tag: 'Architecture',
      url: '',
      desc: 'Editorial interior design portfolio featuring scroll-triggered GSAP animations and full-bleed project galleries.'
    },
    {
      title: 'Prime Properties Portal',
      stack: 'React · Tailwind CSS · GSAP',
      cat: 'fullstack 3d',
      tag: 'Real Estate',
      url: '',
      desc: 'Modern property listing platform with instant filtering, virtual tour previews, and WhatsApp agent inquiry.'
    },
    {
      title: 'Campus Management App',
      stack: 'React · Node.js · MongoDB',
      cat: 'fullstack',
      tag: 'SaaS / System',
      url: '',
      desc: 'Full-stack student attendance, fee tracking, and academic dashboard built with role-based access control.'
    },
    {
      title: 'Chronos Watch Boutique',
      stack: 'HTML · CSS · Three.js · GSAP',
      cat: 'ecommerce 3d',
      tag: 'Luxury Brand',
      url: '',
      desc: 'Bespoke timepiece landing page with interactive lighting, micro-animations, and concierge booking.'
    },
    {
      title: 'Aesthetic Clinic Platform',
      stack: 'HTML · CSS · JavaScript · GSAP',
      cat: '3d',
      tag: 'Healthcare',
      url: '',
      desc: 'Clean appointment booking and treatment catalog website optimized for local SEO and mobile speed.'
    },
    {
      title: 'Signature Apparel Store',
      stack: 'Next.js · Tailwind · Stripe',
      cat: 'ecommerce fullstack',
      tag: 'Retail',
      url: '',
      desc: 'Fast server-rendered clothing storefront with size guides, wishlist, and seamless checkout.'
    },
    {
      title: 'Creative Agency Hub',
      stack: 'HTML · CSS · JavaScript',
      cat: '3d',
      tag: 'Portfolio',
      url: '',
      desc: 'Minimalist agency showcase with smooth section transitions, service breakdown, and instant lead capture.'
    }
  ];

  const DEFAULT_CONFIG = {
    firstName: 'Umar',
    lastName: 'Hayat',
    brand: 'Lodhi Developer',
    bio: 'I build responsive, user-focused websites with clean code and thoughtful design, from high-converting online stores to interactive web experiences.',
    statYears: '2+',
    statProjects: '10+',
    statSat: '100%',
    photoDataUrl: '',
    whatsapp: '923000000000',
    phone: '+92 300 0000000',
    email: 'hello@lodhideveloper.com',
    insta: '@lodhideveloper',
    instaUrl: 'https://instagram.com',
    features: {
      particles: true,
      typing: true,
      tilt: true,
      avail: true,
      reviews: true
    },
    theme: {
      accent: '#f0c384',
      glow: '#f0a84c'
    },
    projects: DEFAULT_PROJECTS
  };

  function loadConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_CONFIG);
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_CONFIG,
        ...parsed,
        features: { ...DEFAULT_CONFIG.features, ...(parsed.features || {}) },
        theme: { ...DEFAULT_CONFIG.theme, ...(parsed.theme || {}) },
        projects: Array.isArray(parsed.projects) ? parsed.projects : DEFAULT_PROJECTS
      };
    } catch {
      return structuredClone(DEFAULT_CONFIG);
    }
  }

  let cfg = loadConfig();

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch {
      showToast('Storage full (use a smaller photo).');
    }
  }

  // Toast Helper
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  // Set dynamic footer copyright year
  const footerYearEl = document.getElementById('footer-year');
  if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

  // 0. Dismiss Luxury Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('done'), 450);
  }

  // 1. Apply Config to Live DOM
  function applyConfigToDOM() {
    // Names & Brand
    const heroName = document.getElementById('hero-name');
    if (heroName) heroName.innerHTML = `${escapeHtml(cfg.firstName)} <span>${escapeHtml(cfg.lastName)}</span>`;

    const heroBio = document.getElementById('hero-bio');
    if (heroBio) heroBio.textContent = cfg.bio;

    document.querySelectorAll('.brand-text strong').forEach((el) => (el.textContent = cfg.brand));
    document.querySelectorAll('.brand-text small').forEach((el) => {
      el.textContent = `${cfg.firstName} ${cfg.lastName} • Web Developer`;
    });

    // Stats
    const statEls = document.querySelectorAll('.stats .stat strong');
    if (statEls[0]) statEls[0].textContent = cfg.statYears;
    if (statEls[1]) statEls[1].textContent = cfg.statProjects;
    if (statEls[2]) statEls[2].textContent = cfg.statSat;

    // Code Card
    const devCode = document.getElementById('dev-code');
    if (devCode) {
      devCode.innerHTML = `<span class="kw">const</span> developer = {\n  name: <span class="str">"${escapeHtml(cfg.firstName)} ${escapeHtml(cfg.lastName)}"</span>,\n  brand: <span class="str">"${escapeHtml(cfg.brand)}"</span>,\n  passion: <span class="str">"Web Development"</span>,\n  goal: <span class="str">"Build a Better Web"</span>\n};`;
    }

    // Photo
    const photoSrc = cfg.photoDataUrl || 'assets/lodhi-portrait.png';
    document.querySelectorAll('.stage-portrait, .face img').forEach((img) => {
      img.src = photoSrc;
    });

    // Contact Links & WhatsApp
    const waUrl = `https://wa.me/${cfg.whatsapp.replace(/\D/g, '')}`;
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => (a.href = waUrl));
    document.querySelectorAll('a[href^="tel:"]').forEach((a) => (a.href = `tel:${cfg.phone.replace(/\s+/g, '')}`));
    document.querySelectorAll('a[href^="mailto:"]').forEach((a) => (a.href = `mailto:${cfg.email}`));

    const cfForm = document.getElementById('cf');
    if (cfForm) cfForm.dataset.whatsapp = cfg.whatsapp.replace(/\D/g, '');

    const contactLinks = document.querySelectorAll('.contact-links a');
    if (contactLinks[0]) contactLinks[0].lastChild.textContent = ` WhatsApp: ${cfg.phone}`;
    if (contactLinks[1]) contactLinks[1].lastChild.textContent = ` ${cfg.phone}`;
    if (contactLinks[2]) contactLinks[2].lastChild.textContent = ` ${cfg.email}`;
    if (contactLinks[3]) {
      contactLinks[3].href = cfg.instaUrl;
      contactLinks[3].lastChild.textContent = ` ${cfg.insta}`;
    }

    // Feature Toggles
    const canvasEl = document.getElementById('gold-particles');
    const glowEl = document.getElementById('cursor-glow');
    if (canvasEl) canvasEl.style.display = cfg.features.particles ? 'block' : 'none';
    if (glowEl) glowEl.style.display = cfg.features.particles ? 'block' : 'none';

    const availBadge = document.getElementById('avail-badge');
    if (availBadge) availBadge.style.display = cfg.features.avail ? 'inline-flex' : 'none';

    const reviewsPanel = document.getElementById('reviews');
    if (reviewsPanel) reviewsPanel.style.display = cfg.features.reviews ? 'grid' : 'none';

    // Theme Accent Color
    document.documentElement.style.setProperty('--g', cfg.theme.accent);
    document.documentElement.style.setProperty('--g-glow', cfg.theme.glow);
    document.documentElement.style.setProperty('--g-bright', cfg.theme.accent);
    document.documentElement.style.setProperty('--line', `${cfg.theme.accent}40`);

    renderProjects();
    renderAdminProjectList();
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // 2. Render Projects Grid & Bind Modal + Tilt
  let activeFilter = 'all';

  function renderProjects() {
    const track = document.querySelector('#projects .track');
    if (!track) return;

    track.innerHTML = cfg.projects.map((p) => {
      const cats = (p.cat || 'fullstack').split(' ');
      const hidden = activeFilter !== 'all' && !cats.includes(activeFilter) ? ' hidden-card' : '';
      const demoBtn = p.url
        ? `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">Live Demo &#8599;</a>`
        : `<button type="button" data-project-title="${escapeHtml(p.title)}" data-project-stack="${escapeHtml(p.stack)}" data-project-desc="${escapeHtml(p.desc)}">Live Demo &#8599;</button>`;

      return `
        <article class="proj reveal in${hidden}" data-cat="${escapeHtml(p.cat)}">
          <div class="proj-thumb">
            <div class="proj-dots"><span></span><span></span><span></span></div>
            <span class="proj-preview-tag">${escapeHtml(p.tag || 'Project')}</span>
            <div class="proj-preview-title">${escapeHtml(p.title)}</div>
          </div>
          <div class="proj-body">
            <h3>${escapeHtml(p.title)}</h3>
            <div class="proj-stack">${escapeHtml(p.stack)}</div>
            <div class="proj-links">${demoBtn}</div>
          </div>
        </article>`;
    }).join('');

    bindProjectModalButtons();
    bindTiltCards();
  }

  function bindProjectModalButtons() {
    const modal = document.getElementById('proj-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalStack = document.getElementById('modal-stack');
    const modalDesc = document.getElementById('modal-desc');

    document.querySelectorAll('[data-project-title]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modalTitle.textContent = btn.dataset.projectTitle;
        modalStack.textContent = btn.dataset.projectStack;
        modalDesc.textContent = btn.dataset.projectDesc;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });
  }

  // 3. Scroll-Spy Navigation & Top Progress Bar & Back-to-Top
  const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);
  const progressBar = document.getElementById('scroll-progress');
  const backTopBtn = document.getElementById('back-top');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (backTopBtn) backTopBtn.classList.toggle('visible', scrollTop > 400);

    if (scrollTop < 100) {
      navLinks.forEach((l) => l.classList.toggle('on', l.getAttribute('href') === '#home'));
      return;
    }

    const triggerY = scrollTop + 140;
    let currentId = sections[0]?.id || 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= triggerY) currentId = sec.id;
    }
    navLinks.forEach((l) => l.classList.toggle('on', l.getAttribute('href').slice(1) === currentId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('scrollend', onScroll, { passive: true });
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((l) => l.classList.remove('on'));
      link.classList.add('on');
    });
  });
  if (backTopBtn) backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();

  // 4. Typing Role Rotator
  const typedEl = document.getElementById('typed-role');
  if (typedEl) {
    const getRoles = () => [
      cfg.brand || 'Lodhi Developer',
      'Full Stack Web Developer',
      '3D & Interactive UI Specialist',
      'E-Commerce Architect'
    ];
    let roleIdx = 0;
    let charIdx = getRoles()[0].length;
    let deleting = true;

    function tickRole() {
      const roles = getRoles();
      if (!cfg.features.typing) {
        typedEl.textContent = roles[0];
        setTimeout(tickRole, 1000);
        return;
      }
      const current = roles[roleIdx % roles.length];
      if (deleting) {
        charIdx = Math.max(0, charIdx - 1);
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tickRole, 350);
          return;
        }
        setTimeout(tickRole, 40);
      } else {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tickRole, 2000);
          return;
        }
        setTimeout(tickRole, 70);
      }
    }
    setTimeout(tickRole, 2200);
  }

  // 5. Ambient Gold Particles & Cursor Glow
  const canvas = document.getElementById('gold-particles');
  const cursorGlow = document.getElementById('cursor-glow');

  if (cursorGlow) {
    window.addEventListener('pointermove', (e) => {
      if (!cfg.features.particles) return;
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: Math.min(45, Math.floor(w / 32)) }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.1),
      a: Math.random() * 0.5 + 0.15
    }));

    function drawParticles() {
      if (cfg.features.particles) {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(240, 195, 132, ${p.a})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  // 6. 3D Magnetic Tilt & Spotlight
  function bindTiltCards() {
    document.querySelectorAll('.card, .proj').forEach((card) => {
      card.onpointermove = (e) => {
        if (!cfg.features.tilt) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      };
      card.onpointerleave = () => {
        card.style.transform = '';
      };
    });
  }

  // 7. Scroll Reveal
  const revealTargets = document.querySelectorAll('.panel, .card');
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal');
    if (el.classList.contains('card')) el.style.transitionDelay = `${(idx % 6) * 55}ms`;
  });
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealTargets.forEach((el) => observer.observe(el));

  // 8. Project Category Filters
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });

  // 9. Copy Code Button
  const copyCodeBtn = document.getElementById('copy-code');
  const devCodeEl = document.getElementById('dev-code');
  if (copyCodeBtn && devCodeEl) {
    copyCodeBtn.addEventListener('click', () => {
      navigator.clipboard?.writeText(devCodeEl.textContent.trim());
      showToast('Code copied to clipboard!');
    });
  }

  // 10. WhatsApp Form & Project Modal Close
  const form = document.getElementById('cf');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('cf-name').value.trim();
      const email = document.getElementById('cf-email').value.trim();
      const message = document.getElementById('cf-msg').value.trim();
      const whatsappNumber = form.dataset.whatsapp || '923000000000';
      const text = `Hello ${cfg.firstName} ${cfg.lastName} (${cfg.brand})! My name is ${name} (${email}).\n\n${message}`;
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
  }

  const modal = document.getElementById('proj-modal');
  const modalClose = document.getElementById('modal-close');
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // ==========================================================================
  // 11. CONTROL PANEL DRAWER LOGIC
  // ==========================================================================
  const drawer = document.getElementById('admin-drawer');
  const openAdmin = document.getElementById('open-admin');
  const closeAdmin = document.getElementById('close-admin');

  if (openAdmin && drawer) {
    openAdmin.addEventListener('click', () => {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    });
  }
  if (closeAdmin && drawer) {
    closeAdmin.addEventListener('click', () => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    });
  }

  // Tabs
  document.querySelectorAll('.admin-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.admin-pane').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab)?.classList.add('active');
    });
  });

  // Sync Inputs <-> Config
  const bindings = [
    ['cfg-first', 'firstName'],
    ['cfg-last', 'lastName'],
    ['cfg-brand', 'brand'],
    ['cfg-bio', 'bio'],
    ['cfg-stat-years', 'statYears'],
    ['cfg-stat-projects', 'statProjects'],
    ['cfg-stat-sat', 'statSat'],
    ['cfg-whatsapp', 'whatsapp'],
    ['cfg-phone', 'phone'],
    ['cfg-email', 'email'],
    ['cfg-insta', 'insta'],
    ['cfg-insta-url', 'instaUrl']
  ];

  function populateAdminInputs() {
    bindings.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.value = cfg[key] || '';
    });
    [
      ['tog-particles', cfg.features.particles],
      ['tog-typing', cfg.features.typing],
      ['tog-tilt', cfg.features.tilt],
      ['tog-avail', cfg.features.avail],
      ['tog-reviews', cfg.features.reviews]
    ].forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.checked = val;
    });
  }

  bindings.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      cfg[key] = el.value;
      saveConfig();
      applyConfigToDOM();
    });
  });

  // Photo Upload
  const photoInput = document.getElementById('cfg-photo-file');
  if (photoInput) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        cfg.photoDataUrl = reader.result;
        saveConfig();
        applyConfigToDOM();
        showToast('Photo updated!');
      };
      reader.readAsDataURL(file);
    });
  }

  // Feature Toggles
  [
    ['tog-particles', 'particles'],
    ['tog-typing', 'typing'],
    ['tog-tilt', 'tilt'],
    ['tog-avail', 'avail'],
    ['tog-reviews', 'reviews']
  ].forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', () => {
      cfg.features[key] = el.checked;
      saveConfig();
      applyConfigToDOM();
      showToast('Feature setting saved!');
    });
  });

  // Theme Swatches
  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      cfg.theme = { accent: sw.dataset.accent, glow: sw.dataset.glow };
      saveConfig();
      applyConfigToDOM();
      showToast('Theme color updated!');
    });
  });

  // Add & Delete Projects
  function renderAdminProjectList() {
    const list = document.getElementById('admin-proj-list');
    if (!list) return;
    list.innerHTML = cfg.projects.map((p, idx) => `
      <div class="admin-proj-item">
        <div>
          <strong>${escapeHtml(p.title)}</strong>
          <small>${escapeHtml(p.stack)}</small>
        </div>
        <button type="button" class="del-proj-btn" data-del-idx="${idx}">Delete</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-del-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cfg.projects.splice(parseInt(btn.dataset.delIdx, 10), 1);
        saveConfig();
        applyConfigToDOM();
        showToast('Project removed.');
      });
    });
  }

  const addProjBtn = document.getElementById('add-proj-btn');
  if (addProjBtn) {
    addProjBtn.addEventListener('click', () => {
      const title = document.getElementById('new-proj-title').value.trim();
      const stack = document.getElementById('new-proj-stack').value.trim();
      const cat = document.getElementById('new-proj-cat').value;
      const url = document.getElementById('new-proj-url').value.trim();
      const desc = document.getElementById('new-proj-desc').value.trim();

      if (!title || !stack) {
        showToast('Enter project title and tech stack!');
        return;
      }

      const tagMap = { ecommerce: 'E-Commerce', '3d': '3D & Motion', fullstack: 'Full Stack' };
      cfg.projects.unshift({
        title,
        stack,
        cat,
        tag: tagMap[cat] || 'Project',
        url,
        desc: desc || `${title} built with ${stack}.`
      });

      document.getElementById('new-proj-title').value = '';
      document.getElementById('new-proj-stack').value = '';
      document.getElementById('new-proj-url').value = '';
      document.getElementById('new-proj-desc').value = '';

      saveConfig();
      applyConfigToDOM();
      showToast('Project added!');
    });
  }

  // Export & Reset
  const exportBtn = document.getElementById('export-cfg');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'lodhi-portfolio-config.json';
      a.click();
      showToast('Config exported!');
    });
  }

  const resetBtn = document.getElementById('reset-cfg');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      cfg = structuredClone(DEFAULT_CONFIG);
      populateAdminInputs();
      applyConfigToDOM();
      showToast('Reset to defaults.');
    });
  }

  // Initialize
  populateAdminInputs();
  applyConfigToDOM();

  // ==========================================================================
  // 12. FIREBASE GOOGLE AUTH PROTECTION FOR CONTROL PANEL
  // ==========================================================================
  const authGate = document.getElementById('admin-auth-gate');
  const adminProtected = document.getElementById('admin-protected');
  const authGateMsg = document.getElementById('auth-gate-msg');
  const authSetupNote = document.getElementById('auth-setup-note');
  const googleLoginBtn = document.getElementById('google-login-btn');
  const googleLogoutBtn = document.getElementById('google-logout-btn');
  const adminUserEmail = document.getElementById('admin-user-email');

  const fbMeta = window.LODHI_FIREBASE || {};
  const fbCfg = fbMeta.config || {};
  const allowedEmails = (fbMeta.adminEmails || []).map((e) => String(e).trim().toLowerCase());
  const isFirebaseConfigured = Boolean(fbCfg.apiKey && fbCfg.apiKey !== 'YOUR_FIREBASE_API_KEY');

  function setAdminUnlocked(unlocked, email = '') {
    if (authGate) authGate.hidden = unlocked;
    if (adminProtected) adminProtected.hidden = !unlocked;
    if (adminUserEmail) adminUserEmail.textContent = unlocked ? email : '';
  }

  // Always start locked by default
  setAdminUnlocked(false);

  if (!isFirebaseConfigured) {
    if (authSetupNote) authSetupNote.hidden = false;
    if (googleLoginBtn) {
      googleLoginBtn.addEventListener('click', () => {
        showToast('Pehle firebase-config.js mein apna Firebase config add karein.');
      });
    }
  } else {
    const app = initializeApp(fbCfg);
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    onAuthStateChanged(auth, async (user) => {
      if (user && user.email) {
        const emailLower = user.email.toLowerCase();
        if (allowedEmails.length === 0 || allowedEmails.includes(emailLower)) {
          setAdminUnlocked(true, user.email);
        } else {
          await signOut(auth);
          setAdminUnlocked(false);
          if (authGateMsg) {
            authGateMsg.textContent = `Access Denied (${user.email}). Sirf authorized admin Gmail allowed hai.`;
          }
          showToast('Access Denied: Unauthorized Google account!');
        }
      } else {
        setAdminUnlocked(false);
      }
    });

    if (googleLoginBtn) {
      googleLoginBtn.addEventListener('click', async () => {
        try {
          await signInWithPopup(auth, provider);
        } catch (err) {
          showToast(err?.message || 'Google Sign-In failed.');
        }
      });
    }

    if (googleLogoutBtn) {
      googleLogoutBtn.addEventListener('click', async () => {
        await signOut(auth);
        setAdminUnlocked(false);
        showToast('Logged out.');
      });
    }
  }
})();
