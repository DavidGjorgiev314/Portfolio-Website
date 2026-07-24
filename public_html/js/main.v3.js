/* ==========================================================================
   David Gjorgiev — Portfolio (Remaster) · main.js
   ========================================================================== */

/* ------------------------------------------------------------------ Data */
const projects = [
  {
    id: 1,
    title: 'PZU Asklepios - Queue System',
    desc: 'A live patient queue system deployed in a private health facility - patients select a service on a tablet and receive a printed ticket, while staff manage queues in real time across dedicated screens with shift controls, audio notifications, and automated end-of-day resets.',
    tags: ['Client', 'Web', 'HTML', 'CSS', 'Javascript', 'Node.js', 'NoSQL', 'Firebase', 'Firestore'],
    img: './assets/images/project1.webp',
    demo: '#',
    repo: '#',
    media: ['./assets/images/project1_01.png', './assets/images/project1_02.png', './assets/images/project1_03.png'],
  },
  {
    id: 2,
    title: 'Mango - Discord Bot',
    desc: 'Mango is a custom-built Discord bot focused on community engagement, gamification, moderation, and interactive utilities, designed with scalable command handling and persistent data storage.',
    tags: ['Personal', 'Bot Dev', 'Discord', 'Node.js', 'Javascript', 'Discord.js', 'Express.js', 'JSON', 'REST API', 'Automation'],
    img: './assets/images/project2.webp',
    demo: 'https://discord.com/oauth2/authorize?client_id=988621893726769193&permissions=8&scope=bot+applications.commands',
    repo: 'https://github.com/DavidGjorgiev314/Mango-Bot.git',
    media: []
  },
  {
    id: 3,
    title: 'Baking Bread - Loyalty App',
    desc: 'A full-stack loyalty rewards app for a 6-location fast food chain in Skopje. Customers earn points, redeem free meals via QR code, and browse a full digital menu. Includes a real-time admin scanner, owner dashboard, bilingual EN/MK support, and push notifications — built with Flutter and Firebase.',
    tags: ['Personal', 'Mobile', 'Flutter', 'Dart', 'Firebase', 'Android', 'iOS'],
    img: './assets/images/project3.webp',
    demo: '#',
    repo: '#',
    media: ['./assets/images/project3_01.jpg', './assets/images/project3_02.jpg', './assets/images/project3_03.jpg', './assets/images/project3_04.jpg', './assets/images/project3_05.jpg', './assets/images/project3_06.jpg', './assets/images/project3_07.jpg', './assets/images/project3_08.jpg', './assets/images/project3_09.jpg', './assets/images/project3_10.jpg']
  },
  {
    id: 4,
    title: 'Amanet Gastro Point - Employee Portal',
    desc: 'A Firebase-backed shift scheduling web app for restaurant staff. Waiters submit shift requests for the current or next week; owners approve, decline, or edit shifts in real time, with push notifications and conflict detection.',
    tags: ['Client', 'Web', 'HTML', 'CSS', 'JavaScript', 'Firebase', 'Firestore'],
    img: './assets/images/project7.webp',
    demo: '#',
    repo: '#',
    media: ['./assets/images/project7_01.webp', './assets/images/project7_02.webp', './assets/images/project7_03.webp']
  },
  {
    id: 5,
    title: 'Investra Solutions',
    desc: 'Multi-page business website for a trucking dispatch company, featuring team profiles, service offerings, and contact info. Built with Bootstrap 5, custom CSS animations, and a video background.',
    tags: ['Client', 'Web', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    img: './assets/images/project4.webp',
    demo: 'https://investra-solutions.com',
    repo: '#',
    media: []
  },
  {
    id: 6,
    title: 'PrimeTech E-Shop',
    desc: 'A modern e-commerce platform developed with Spring Boot, Thymeleaf, and Bootstrap for browsing and purchasing tech products.',
    tags: ['Personal', 'Web', 'Java', 'Spring Boot', 'Thymeleaf', 'Bootstrap', 'H2'],
    img: './assets/images/project5.webp',
    demo: '#',
    repo: 'https://github.com/DavidGjorgiev314/primetech.git',
    media: ['./assets/images/project5_01.png', './assets/images/project5_02.png', './assets/images/project5_03.png', './assets/images/project5_04.png', './assets/images/project5_05.png', './assets/images/project5_06.png'],
  },
  {
    id: 7,
    title: 'Crypto Analysis - Web Application',
    desc: 'A full-stack platform providing cryptocurrency technical analysis using indicators and 7-day predictive modeling.',
    tags: ['Personal', 'Web', 'Java', 'PostgreSQL', 'Data Analysis'],
    img: './assets/images/project6.webp',
    demo: 'https://homework4-app-f6cgftfca5cxcvcx.francecentral-01.azurewebsites.net/',
    repo: 'https://gitlab.finki.ukim.mk/213095/das_homework4.git',
    media: []
  },
];

const skills = [
  // === Languages ===
  { category: 'Languages', name: 'Python', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { category: 'Languages', name: 'Java', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { category: 'Languages', name: 'C/C++', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  { category: 'Languages', name: 'JavaScript', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { category: 'Languages', name: 'Dart', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },

  // === Software Development (Frontend & Backend) ===
  { category: 'Software Development', name: 'Spring', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
  { category: 'Software Development', name: 'Bootstrap', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
  { category: 'Software Development', name: 'Django', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg' },
  { category: 'Software Development', name: 'jQuery', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jquery/jquery-original.svg' },
  { category: 'Software Development', name: 'HTML', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { category: 'Software Development', name: 'CSS', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
  { category: 'Software Development', name: 'React', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { category: 'Software Development', name: 'Node.js', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },

  // === Databases & Cloud ===
  { category: 'Databases & Cloud', name: 'PostgreSQL', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { category: 'Databases & Cloud', name: 'Firebase', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg' },
  { category: 'Databases & Cloud', name: 'Firestore', level: 'Advanced', icon: 'https://www.svgrepo.com/show/373598/firestore.svg' },

  // === Mobile Development ===
  { category: 'Mobile Development', name: 'Android', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg' },
  { category: 'Mobile Development', name: 'Flutter', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },

  // === Tools, IDEs & DevOps ===
  { category: 'Tools & DevOps', name: 'Git', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
  { category: 'Tools & DevOps', name: 'Docker', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { category: 'Tools & DevOps', name: 'Linux', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
  { category: 'Tools & DevOps', name: 'Visual Studio Code', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  { category: 'Tools & DevOps', name: 'WebStorm', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/webstorm/webstorm-original.svg' },
  { category: 'Tools & DevOps', name: 'IntelliJ IDEA Ultimate', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg' },
  { category: 'Tools & DevOps', name: 'PyCharm', level: 'Beginner', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pycharm/pycharm-original.svg' },
  { category: 'Tools & DevOps', name: 'Code::Blocks', level: 'Intermediate', icon: 'https://www.svgrepo.com/show/454417/build-codeblocks-engineering.svg' },

  // === Game Dev & Multimedia ===
  { category: 'Game Dev & Multimedia', name: 'Godot', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/godot/godot-original.svg' },
  { category: 'Game Dev & Multimedia', name: 'Blender', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg' },
  { category: 'Game Dev & Multimedia', name: 'Adobe Premiere Pro', level: 'Intermediate', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg' },
  { category: 'Game Dev & Multimedia', name: 'GIMP', level: 'Advanced', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gimp/gimp-original.svg' },

  // === Hardware ===
  { category: 'Hardware', name: 'Embedded Systems', level: 'Beginner', icon: 'https://www.svgrepo.com/show/249510/tools-and-utensils-hardware.svg' },

  // === Soft Skills & Business ===
  { category: 'Soft Skills & Business', name: 'Problem Solving', level: 'Advanced', icon: 'https://www.svgrepo.com/show/454720/think-creative-thinking.svg' },
  { category: 'Soft Skills & Business', name: 'Teamwork', level: 'Advanced', icon: 'https://www.svgrepo.com/show/281768/teamwork.svg' },
  { category: 'Soft Skills & Business', name: 'Communication', level: 'Advanced', icon: 'https://www.svgrepo.com/show/388248/people-speak.svg' },
  { category: 'Soft Skills & Business', name: 'Product & Project Management', level: 'Beginner', icon: 'https://www.svgrepo.com/show/502417/business.svg' }
];

const reviews = [
  {
    name: 'Lidija Ristovska',
    role: 'PZU Asklepios',
    avatar: './assets/images/lidija_ristovska.webp',
    rating: 5,
    text: 'David Gjorgiev is a true genius. He created the waiting room management program for the Asklepios Polyclinic in exactly ONE DAY, respecting the personalized needs of my PZU. Since I have been using his creative digital solution, both patients and staff, we are ALL very happy. I highly recommend David Gjorgiev as the answer to your digital, IT challenges.'
  }
];

/* --------------------------------------------------------- Icon helpers */
const ICONS = {
  demo: '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  repo: '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>',
  preview: '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
};

// Draw-on border: two half-perimeter paths that both start at the bottom-centre
// (M50 100) and travel out to each side and up to the top-centre.
const CARD_BORDER_SVG = '<svg class="card-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M50 100 H100 V0 H50"/><path pathLength="1" d="M50 100 H0 V0 H50"/></svg>';

/* --------------------------------------------------------- Project cards */
function buildProjectCard(p) {
  const tagsHtml = p.tags.map(t => `<span class="tag-pill">${t}</span>`).join('');
  const hasMedia = p.media && p.media.length > 0;
  const actionsHtml = [
    p.demo && p.demo !== '#' ? `<a href="${p.demo}" target="_blank" rel="noopener" class="btn-demo">${ICONS.demo}Live Demo</a>` : '',
    p.repo && p.repo !== '#' ? `<a href="${p.repo}" target="_blank" rel="noopener" class="btn-repo">${ICONS.repo}GitHub</a>` : '',
    hasMedia ? `<button class="btn-preview" data-id="${p.id}">${ICONS.preview}Preview</button>` : ''
  ].filter(Boolean).join('');

  const card = document.createElement('article');
  card.className = 'card reveal';
  card.dataset.tags = JSON.stringify(p.tags);
  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${p.img}" alt="${p.title}" class="card-img" loading="lazy">
    </div>
    <div class="card-body">
      <h3 class="card-title">${p.title}</h3>
      <p class="card-desc">${p.desc}</p>
      <div class="card-tags">${tagsHtml}</div>
      ${actionsHtml ? `<div class="card-actions">${actionsHtml}</div>` : ''}
    </div>
    ${CARD_BORDER_SVG}
  `;
  if (hasMedia) {
    card.querySelector('.btn-preview').addEventListener('click', () => openGallery(p.media, p.title));
  }
  return card;
}

function renderFeaturedProjects() {
  const grid = document.getElementById('featured-projects');
  if (!grid) return;
  grid.innerHTML = '';
  projects.slice(0, 3).forEach(p => grid.appendChild(buildProjectCard(p)));
  initScrollReveal();
}

function renderProjects() {
  updateProjectStats();
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = '';
  projects.forEach(p => grid.appendChild(buildProjectCard(p)));
  initScrollReveal();
}

function updateProjectStats() {
  const projectCountEl = document.getElementById('project-count');
  if (projectCountEl) projectCountEl.dataset.count = projects.length;
  const techCountEl = document.getElementById('tech-count');
  if (techCountEl) techCountEl.dataset.count = skills.length;
}

function initFilterBar() {
  const bar = document.getElementById('filter-bar');
  if (!bar) return;
  bar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tag = btn.dataset.tag;
    const grid = document.getElementById('projects-grid');
    grid.querySelectorAll('.card').forEach(card => {
      const tags = JSON.parse(card.dataset.tags || '[]');
      const show = (tag === 'all' || tags.includes(tag));
      card.style.display = show ? '' : 'none';
    });
  });
}

/* ----------------------------------------------------------- Skills */
function renderSkillsScroll() {
  const row = document.getElementById('skills-scroll');
  if (!row) return;
  updateProjectStats();
  const buildPills = () => skills.map(s => `<span class="tag-pill">${s.name}</span>`).join('');
  row.innerHTML = buildPills() + buildPills();
  row.classList.add('carousel-track');
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;
  const categories = [...new Set(skills.map(s => s.category))];
  const levelClass = lvl => {
    const l = lvl.toLowerCase();
    if (l === 'beginner') return 'level-beginner';
    if (l === 'advanced') return 'level-advanced';
    return 'level-intermediate';
  };
  categories.forEach(cat => {
    const catSkills = skills.filter(s => s.category === cat);
    const section = document.createElement('div');
    section.className = 'skills-category reveal';
    const chipsHtml = catSkills.map(s => `
      <div class="skill-chip">
        <img src="${s.icon}" alt="${s.name} icon" width="22" height="22" loading="lazy">
        <span class="skill-name">${s.name}</span>
        <span class="level-badge ${levelClass(s.level)}">${s.level}</span>
      </div>
    `).join('');
    section.innerHTML = `<h3 class="skills-category-title">${cat}</h3><div class="skills-chips">${chipsHtml}</div>`;
    container.appendChild(section);
  });
  initScrollReveal();
}

/* ----------------------------------------------------------- Reviews */
function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;
  grid.innerHTML = '';
  reviews.forEach(r => {
    const stars = renderStars(r.rating);
    const ratingNumber = r.rating.toFixed(1);
    const card = document.createElement('div');
    card.className = 'review-card reveal';
    card.innerHTML = `
      <div class="review-quote-mark">&rdquo;</div>
      <div class="review-header">
        <img src="${r.avatar}" alt="${r.name}" class="review-avatar" loading="lazy">
        <div class="review-meta">
          <span class="review-name">${r.name}</span>
          <span class="review-role">${r.role}</span>
          <div class="review-stars-container">
            <span class="review-rating-num">${ratingNumber}</span>
            <div class="review-stars">${stars}</div>
          </div>
        </div>
      </div>
      <p class="review-text">${r.text}</p>
      ${CARD_BORDER_SVG}
    `;
    grid.appendChild(card);
  });
  initScrollReveal();
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  const starFull = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  const starHalf = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="half"><stop offset="50%" stop-color="#fbbf24"/><stop offset="50%" stop-color="#888"/></linearGradient></defs><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half)" stroke="#fbbf24" stroke-width="1"/></svg>`;
  const starEmpty = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  return starFull.repeat(full) + (half ? starHalf : '') + starEmpty.repeat(empty);
}

/* ----------------------------------------------------- Contact form */
function initContactForm(actionUrl) {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit');
  const setLabel = (t) => { const l = submitBtn.querySelector('.btn-label'); if (l) l.textContent = t; else submitBtn.textContent = t; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    submitBtn.disabled = true;
    setLabel('Sending...');
    status.textContent = '';
    status.className = 'form-status';
    try {
      const res = await fetch(actionUrl, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        status.textContent = 'Message sent successfully!';
        status.className = 'form-status success';
        form.reset();
      } else {
        throw new Error('Server error');
      }
    } catch {
      status.textContent = 'Failed to send. Please email me directly.';
      status.className = 'form-status error';
    } finally {
      submitBtn.disabled = false;
      setLabel('Send Message');
    }
  });
}

/* --------------------------------------------------------------- Nav */
function highlightNav() {
  const page = location.pathname.split('/').pop() || '/';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === '/')) a.classList.add('active');
  });
}

function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      btn.classList.remove('open');
    }
  });
}

/* ------------------------------------------------- Motion preferences */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Register GSAP plugins at load time so early render calls can use them. */
if (window.gsap && window.ScrollTrigger) {
  try { gsap.registerPlugin(ScrollTrigger); } catch (e) { /* noop */ }
}

/* ------------------------------------------------- Scroll reveal (GSAP + IO) */
let _ioReveal;
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal:not(.revealed)');
  if (!els.length) return;

  if (window.gsap && window.ScrollTrigger && !prefersReduced) {
    els.forEach(el => {
      el.classList.add('revealed');
      gsap.set(el, { opacity: 0, y: 30 });
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        // clearProps removes the inline transform on completion so CSS :hover
        // lifts (cards, review cards, etc.) work correctly afterwards.
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onComplete: () => el.classList.add('visible')
      });
    });
    return;
  }

  // Fallback: IntersectionObserver
  if (!_ioReveal) {
    _ioReveal = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  els.forEach(el => { el.classList.add('revealed'); _ioReveal.observe(el); });
}

// Safety net: if libraries fail, never leave content hidden.
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
  }, 1800);
});

/* ------------------------------------------------- Scroll UI (native) */
// Native scrolling keeps wheel/trackpad input instant and responsive.
let lenis = null; // retained (null) so modal guards stay harmless no-ops
function initSmoothScroll() {
  let ticking = false;
  const tick = () => {
    updateScrollUI(window.scrollY, document.documentElement.scrollHeight - window.innerHeight);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(tick); ticking = true; }
  }, { passive: true });
  tick();

  // Smooth jumps only for in-page anchors (does not affect wheel scrolling).
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

/* ---------------------------------------------- Scroll-aware nav + progress */
let _lastScroll = 0;
function updateScrollUI(scroll, limit) {
  const bar = document.getElementById('scroll-progress');
  if (bar) bar.style.width = (limit > 0 ? (scroll / limit) * 100 : 0) + '%';

  const nav = document.querySelector('.nav');
  if (nav) {
    if (scroll > _lastScroll && scroll > 240) nav.classList.add('nav-hidden');
    else nav.classList.remove('nav-hidden');
  }
  _lastScroll = scroll;
}

/* ------------------------------------------------- Hero intro (GSAP) */
function initHeroIntro() {
  if (!window.gsap || prefersReduced) return;
  const hero = document.querySelector('.hero');
  if (hero) {
    // clearProps lets buttons/badges settle to their natural CSS state
    // (so hover lifts return properly and badges resume their float loop).
    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8, clearProps: 'transform' } });
    tl.from('.hero-eyebrow', { y: 20, opacity: 0 })
      .from('.hero-text h1', { y: 30, opacity: 0 }, '-=0.5')
      .from('.hero-roles', { y: 20, opacity: 0 }, '-=0.5')
      .from('.hero-sub', { y: 20, opacity: 0 }, '-=0.55')
      .from('.hero-bio', { y: 20, opacity: 0 }, '-=0.55')
      .from('.hero-cta > *', { y: 20, opacity: 0, stagger: 0.1 }, '-=0.5')
      .from('.hero-social a', { y: 20, opacity: 0, stagger: 0.08 }, '-=0.5')
      .from('.hero-img-wrap', { scale: 0.85, opacity: 0, duration: 1 }, '-=1.2')
      .from('.hero-badge', { scale: 0, opacity: 0, stagger: 0.12 }, '-=0.5');
  }
  const pageHero = document.querySelector('.page-hero');
  if (pageHero) {
    gsap.from('.page-hero > *', { y: 24, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', clearProps: 'transform' });
  }
}

/* ------------------------------------------------- Animated hero roles */
function initTypedRoles() {
  const el = document.getElementById('typed-roles');
  if (!el) return;
  const roles = JSON.parse(el.dataset.roles || '[]');
  if (window.Typed && roles.length) {
    new Typed('#typed-roles', {
      strings: roles,
      typeSpeed: 55,
      backSpeed: 28,
      backDelay: 1600,
      startDelay: 500,
      loop: true,
      smartBackspace: true
    });
  } else if (roles.length) {
    el.textContent = roles[0];
  }
}

/* ------------------------------------------------- Count-up stats */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-count]');
  if (!nums.length) return;

  const run = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const prog = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - prog, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (prog < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) { run(en.target); obs.unobserve(en.target); }
    });
  }, { threshold: 0.5 });
  nums.forEach(n => io.observe(n));
}

/* --------------------------------------- Theme toggle + view transition */
function updateToggleLabel(theme) {
  const label = document.querySelector('.theme-toggle .toggle-label');
  if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  updateToggleLabel(theme);
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.dataset.theme = saved;
  updateToggleLabel(saved);

  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    animateThemeChange(next, btn);
  });
}

function animateThemeChange(next, btn) {
  // Graceful fallback when View Transitions are unsupported.
  if (!document.startViewTransition || prefersReduced) {
    setTheme(next);
    return;
  }
  const rect = btn.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(() => setTheme(next));
  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 620,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        pseudoElement: '::view-transition-new(root)'
      }
    );
  });
}

/* ------------------------------------------------- Gallery modal */
let galleryItems = [];
let galleryIndex = 0;

function isVideo(src) { return /\.(mp4|webm|ogg)$/i.test(src); }

function openGallery(items, title) {
  galleryItems = items;
  galleryIndex = 0;
  const modal = document.getElementById('gallery-modal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (lenis) lenis.stop();
  renderGallerySlide();
}

function closeGallery() {
  const modal = document.getElementById('gallery-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (lenis) lenis.start();
  const media = modal.querySelector('video');
  if (media) media.pause();
}

function renderGallerySlide() {
  const src = galleryItems[galleryIndex];
  const stage = document.getElementById('gallery-stage');
  const counter = document.getElementById('gallery-counter');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  stage.innerHTML = isVideo(src)
    ? `<video src="${src}" controls autoplay class="gallery-media"></video>`
    : `<img src="${src}" alt="Preview ${galleryIndex + 1}" class="gallery-media">`;
  counter.textContent = `${galleryIndex + 1} / ${galleryItems.length}`;
  prevBtn.style.visibility = galleryIndex > 0 ? 'visible' : 'hidden';
  nextBtn.style.visibility = galleryIndex < galleryItems.length - 1 ? 'visible' : 'hidden';
}

function initGallery() {
  const modal = document.getElementById('gallery-modal');
  if (!modal) return;
  const closeBtn = document.getElementById('gallery-close');
  const prevBtn = document.getElementById('gallery-prev');
  const nextBtn = document.getElementById('gallery-next');
  if (!closeBtn || !prevBtn || !nextBtn) return;
  closeBtn.addEventListener('click', closeGallery);
  prevBtn.addEventListener('click', () => { if (galleryIndex > 0) { galleryIndex--; renderGallerySlide(); } });
  nextBtn.addEventListener('click', () => { if (galleryIndex < galleryItems.length - 1) { galleryIndex++; renderGallerySlide(); } });
  modal.addEventListener('click', e => { if (e.target === modal) closeGallery(); });
  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft' && galleryIndex > 0) { galleryIndex--; renderGallerySlide(); }
    if (e.key === 'ArrowRight' && galleryIndex < galleryItems.length - 1) { galleryIndex++; renderGallerySlide(); }
  });
}

/* ------------------------------------------------- Cert zoom modal */
function initZoomModal() {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const closeBtn = document.querySelector('.modal-close');
  if (!(modal && modalImg && closeBtn)) return;

  const zoomableImages = document.querySelectorAll('.zoomable-img');
  const navbar = document.querySelector('.nav');
  const footer = document.querySelector('footer') || document.querySelector('.footer');

  let scale = 1, translateX = 0, translateY = 0;
  let isPanning = false, startX = 0, startY = 0, lastTapTime = 0;
  let pinchStartDist = 0, pinchStartScale = 1;

  const applyTransform = () => {
    if (scale === 1 && translateX === 0 && translateY === 0) modalImg.style.transform = 'none';
    else modalImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
  };
  const resetTransform = () => { scale = 1; translateX = 0; translateY = 0; modalImg.style.transform = 'none'; };

  const openModal = (clickedImg) => {
    resetTransform();
    modalImg.src = clickedImg.src;
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    if (navbar) navbar.style.setProperty('display', 'none', 'important');
    if (footer) footer.style.setProperty('display', 'none', 'important');
    modal.style.setProperty('display', 'flex', 'important');
    modal.offsetHeight;
    modal.classList.add('is-active');
  };

  zoomableImages.forEach(img => {
    img.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openModal(img); });
  });

  const closeModal = () => {
    modal.classList.remove('is-active');
    setTimeout(() => {
      modal.style.display = 'none';
      resetTransform();
      document.body.style.overflow = '';
      if (lenis) lenis.start();
      if (navbar) navbar.style.display = '';
      if (footer) footer.style.display = '';
    }, 300);
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-active')) closeModal(); });

  const getDistance = (t1, t2) => Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
  const zoomToPoint = (newScale, clientX, clientY) => {
    const rect = modalImg.getBoundingClientRect();
    const originX = clientX - (rect.left + rect.width / 2);
    const originY = clientY - (rect.top + rect.height / 2);
    const scaleDiff = newScale - scale;
    translateX -= (originX / scale) * scaleDiff;
    translateY -= (originY / scale) * scaleDiff;
    scale = newScale;
    applyTransform();
  };

  modal.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.3 : -0.3;
    const newScale = Math.max(1, Math.min(scale + delta, 6));
    if (newScale === 1) { resetTransform(); return; }
    zoomToPoint(newScale, e.clientX, e.clientY);
  }, { passive: false });

  modalImg.addEventListener('dblclick', (e) => {
    e.preventDefault();
    modalImg.classList.add('smooth-transition');
    const newScale = scale > 1 ? 1 : 2.5;
    if (newScale === 1) resetTransform(); else zoomToPoint(newScale, e.clientX, e.clientY);
    setTimeout(() => modalImg.classList.remove('smooth-transition'), 300);
  });

  modalImg.addEventListener('mousedown', (e) => {
    if (scale > 1) { e.preventDefault(); isPanning = true; startX = e.clientX - translateX; startY = e.clientY - translateY; }
  });
  window.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    translateX = e.clientX - startX; translateY = e.clientY - startY; applyTransform();
  });
  window.addEventListener('mouseup', () => { isPanning = false; });

  modal.addEventListener('touchstart', (e) => {
    modalImg.classList.remove('smooth-transition');
    if (e.touches.length === 1) {
      const now = Date.now();
      const timeSinceLast = now - lastTapTime;
      if (timeSinceLast < 300 && timeSinceLast > 0) {
        e.preventDefault();
        modalImg.classList.add('smooth-transition');
        const newScale = scale > 1 ? 1 : 2.5;
        if (newScale === 1) resetTransform(); else zoomToPoint(newScale, e.touches[0].clientX, e.touches[0].clientY);
        setTimeout(() => modalImg.classList.remove('smooth-transition'), 300);
      } else {
        isPanning = true; startX = e.touches[0].clientX - translateX; startY = e.touches[0].clientY - translateY;
      }
      lastTapTime = now;
    } else if (e.touches.length === 2) {
      e.preventDefault(); isPanning = false;
      pinchStartDist = getDistance(e.touches[0], e.touches[1]); pinchStartScale = scale;
    }
  }, { passive: false });

  modal.addEventListener('touchmove', (e) => {
    e.preventDefault();
    if (e.touches.length === 1 && isPanning && scale > 1) {
      translateX = e.touches[0].clientX - startX; translateY = e.touches[0].clientY - startY; applyTransform();
    } else if (e.touches.length === 2) {
      const dist = getDistance(e.touches[0], e.touches[1]);
      const newScale = Math.max(1, Math.min(pinchStartScale * (dist / pinchStartDist), 6));
      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      if (newScale === 1) { resetTransform(); return; }
      zoomToPoint(newScale, midX, midY);
    }
  }, { passive: false });

  modal.addEventListener('touchend', (e) => {
    if (e.touches.length === 0) isPanning = false;
    if (scale < 1.05) resetTransform();
  });
  window.addEventListener('resize', () => { if (modal.classList.contains('is-active')) resetTransform(); });
}

/* --------------------------------------- Logo text-scramble (Mr. Robot) */
// Decrypting/glitch text effect — resolves random glyphs into the logo text.
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#01ﬦﬧ▓░';
    this.update = this.update.bind(this);
  }
  setText(newText) {
    const oldText = this.el.textContent;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => (this.resolve = resolve));
    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 30);
      const end = start + Math.floor(Math.random() * 30);
      this.queue.push({ from, to, start, end, char: null });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }
  update() {
    let output = '';
    let complete = 0;
    for (let i = 0; i < this.queue.length; i++) {
      const item = this.queue[i];
      if (this.frame >= item.end) {
        complete++;
        output += item.to;
      } else if (this.frame >= item.start) {
        if (!item.char || Math.random() < 0.28) {
          item.char = this.chars[Math.floor(Math.random() * this.chars.length)];
        }
        output += `<span class="dud">${item.char}</span>`;
      } else {
        output += item.from;
      }
    }
    this.el.innerHTML = output;
    if (complete === this.queue.length) {
      this.el.classList.remove('glitch');
      if (this.resolve) this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

function initLogoScramble() {
  const logo = document.querySelector('.nav-logo');
  if (!logo || prefersReduced) return;
  const original = logo.textContent.trim();
  const fx = new TextScramble(logo);
  let busy = false;
  const run = () => {
    if (busy) return;
    busy = true;
    logo.classList.add('glitch');
    fx.setText(original).then(() => { busy = false; });
  };
  logo.addEventListener('mouseenter', run);
  logo.addEventListener('focus', run);
}

/* ------------------------------------------ Terminal background (CMD) */
function initTerminalBg() {
  const host = document.getElementById('term-scroll');
  const rain = document.getElementById('term-rain');
  if (!host && !rain) return;

  const prompt = 'root@fsociety:~#';
  const commands = [
    'nmap -sS -p- 10.0.0.0/24',
    'ssh root@e-corp-internal.net',
    'hydra -l admin -P rockyou.txt ssh://192.168.1.10',
    'python3 exploit.py --target allsafe.local',
    'sudo tcpdump -i eth0 -w capture.pcap',
    'git clone git@github.com:fsociety/dat.git',
    'openssl enc -aes-256-cbc -in data.raw -out data.enc',
    'curl -s https://api.evilcorp.com/v1/keys | jq .',
    'cat /etc/shadow | grep root',
    'msfconsole -q -x "use exploit/multi/handler"',
    'chmod +x rootkit.sh && ./rootkit.sh',
    'netstat -tulpn | grep LISTEN',
    'gcc -o payload payload.c -static',
    'aircrack-ng -w wordlist.txt capture.cap',
    'wget http://mirror.dark/net/tool.tar.gz',
    'tar -xzvf tool.tar.gz && cd tool',
    'echo "ACCESS GRANTED" >> /var/log/breach.log',
    'ps aux | grep -i defender',
    'scp backup.db root@10.0.0.5:/tmp/',
    'dig +short evilcorp.com any'
  ];
  const outputs = [
    { t: 'ok',  s: '[+] connection established' },
    { t: 'ok',  s: '[+] 1024 hosts up, scanning ports...' },
    { t: 'dim', s: 'Starting Nmap 7.94 ( https://nmap.org )' },
    { t: 'ok',  s: '[+] key exchange complete - AES256 tunnel open' },
    { t: 'dim', s: 'Reading package lists... Done' },
    { t: 'ok',  s: '[+] 4 vulnerabilities found (2 critical)' },
    { t: 'err', s: '[!] permission denied - escalating privileges' },
    { t: 'ok',  s: '[+] root shell acquired' },
    { t: 'dim', s: 'Cloning into "dat"... remote: Enumerating objects' },
    { t: 'ok',  s: '[+] 0xDEADBEEF injected @ 0x7ffee3b1' },
    { t: 'err', s: '[!] IDS signature triggered - spoofing MAC' },
    { t: 'dim', s: 'bytes 8452096 / 8452096  100%  12.4MB/s' },
    { t: 'ok',  s: '[+] handshake captured - cracking...' },
    { t: 'ok',  s: '[+] KEY FOUND [ hunter2 ]' }
  ];
  const esc = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const hexLine = () => {
    let s = '0x' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0') + '  ';
    for (let i = 0; i < 5; i++) s += Math.floor(Math.random() * 0xff).toString(16).padStart(2, '0') + ' ';
    return s.toUpperCase();
  };

  // ===== TERMINAL TUNING (adjust these) =====
  const MAX = 46;          // how many lines are kept on screen at once
  const TYPE_SPEED = 26;   // ms per character while a command types out (lower = faster)
  const LINE_PAUSE = 260;  // ms pause after a command's output before the next command
  // ==========================================

  const removeCarets = () => host.querySelectorAll('.tcursor').forEach(c => c.remove());
  const trim = () => { while (host.children.length > MAX) host.removeChild(host.firstChild); };
  const newLine = (html) => {
    const div = document.createElement('div');
    div.className = 'term-line';
    if (html) div.innerHTML = html;
    host.appendChild(div);
    trim();
    return div;
  };
  const addOutput = () => {
    const o = outputs[Math.floor(Math.random() * outputs.length)];
    const cls = o.t === 'err' ? 'terr' : (o.t === 'ok' ? 'tok' : '');
    newLine(`<span class="${cls}">${esc(o.s)}</span>`);
  };

  // Type a command out character-by-character; the blinking caret lives ONLY
  // on the line currently being typed (removed once the command finishes).
  const typeCommand = (cmd, done) => {
    removeCarets();
    const line = newLine(`<span class="tprompt">${prompt}</span> <span class="tcmd"></span><span class="tcursor"></span>`);
    const span = line.querySelector('.tcmd');
    let i = 0;
    const typeNext = () => {
      span.textContent = cmd.slice(0, i);
      if (i < cmd.length) { i++; setTimeout(typeNext, TYPE_SPEED + Math.random() * 34); }
      else { setTimeout(() => { removeCarets(); done && done(); }, 220); }
    };
    typeNext();
  };

  const cycle = () => {
    const cmd = commands[Math.floor(Math.random() * commands.length)];
    typeCommand(cmd, () => {
      const n = 1 + Math.floor(Math.random() * 2);
      for (let k = 0; k < n; k++) addOutput();
      setTimeout(cycle, LINE_PAUSE);
    });
  };

  if (host) {
    // Pre-fill with already-executed lines (no caret / no typing) so it's full.
    for (let i = 0; i < MAX; i++) {
      if (i % 3 === 0) newLine(`<span class="tprompt">${prompt}</span> <span class="tcmd">${esc(commands[Math.floor(Math.random() * commands.length)])}</span>`);
      else addOutput();
    }
    if (prefersReduced) {
      setInterval(() => {
        newLine(`<span class="tprompt">${prompt}</span> <span class="tcmd">${esc(commands[Math.floor(Math.random() * commands.length)])}</span>`);
        addOutput();
      }, 1600);
    } else {
      cycle();
    }
  }

  if (rain) {
    const rows = Math.ceil(window.innerHeight / 16) + 4;
    const build = () => {
      let out = '';
      for (let i = 0; i < rows; i++) out += hexLine() + '\n';
      rain.textContent = out;
    };
    build();
    if (!prefersReduced) setInterval(build, 700);
  }
}

/* ------------------------------------------ Floating code orbit */
function initCodeOrbit() {
  const wrap = document.querySelector('.hero-img-wrap');
  if (!wrap) return;
  const orbit = document.createElement('div');
  orbit.className = 'code-orbit';
  const snippets = ['sudo', '0x1F', 'npm run', 'git push', 'while(1)', 'SELECT *', 'fsociety', '404',
    'ssh -p', 'root@', '01001', 'void()', 'async()', '#!/bin/sh', 'rm -rf', 'curl -s', 'GET /api',
    '== true', 'NULL', '{ }', '</>', 'print()', 'import os', '0xFF', 'bash -i'];
  const N = window.matchMedia('(max-width: 600px)').matches ? 8 : 14;
  const items = [];
  for (let i = 0; i < N; i++) {
    const el = document.createElement('span');
    el.className = 'orbit-code' + (Math.random() < 0.28 ? ' red' : '') + (Math.random() < 0.3 ? ' dim' : '');
    el.textContent = snippets[Math.floor(Math.random() * snippets.length)];
    orbit.appendChild(el);
    items.push({ el, angle: (i / N) * Math.PI * 2, ring: i % 2, speed: 0.10 + Math.random() * 0.08, phase: Math.random() * Math.PI * 2 });
  }
  wrap.appendChild(orbit);

  let base = wrap.offsetWidth / 2;
  window.addEventListener('resize', () => { base = wrap.offsetWidth / 2; });

  const place = (it, now) => {
    const rr = base * (it.ring ? 1.08 : 0.92) + (now != null ? Math.sin(now + it.phase) * 6 : 0);
    const x = Math.cos(it.angle) * rr;
    const y = Math.sin(it.angle) * rr;
    it.el.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  };

  if (prefersReduced) { items.forEach(it => place(it, null)); return; }

  const stepFn = () => {
    const now = performance.now() / 1000;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      it.angle += it.speed * 0.012 * (it.ring ? -1 : 1);
      place(it, now);
    }
    requestAnimationFrame(stepFn);
  };
  requestAnimationFrame(stepFn);
}

/* ------------------------------------------ Scramble titles on reveal */
function initScrambleTitles() {
  if (prefersReduced) return;
  const titles = document.querySelectorAll('.section-title');
  if (!titles.length) return;
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      obs.unobserve(el);
      if (el.classList.contains('glitch')) return;
      const fx = new TextScramble(el);
      fx.setText(el.textContent.trim());
    });
  }, { threshold: 0.6 });
  titles.forEach(t => io.observe(t));
}

/* --------------------------- Character glitch on .glitch elements */
// The CSS handles the colour/RGB-split; this adds subtle character mutation
// (the letters themselves briefly scramble) on a random loop.
function initGlitchChars() {
  if (prefersReduced) return;
  const els = document.querySelectorAll('.glitch');
  if (!els.length) return;
  const chars = '!<>-_\\/[]{}=+*#%$01xX?';
  els.forEach(el => {
    const original = el.getAttribute('data-text') || el.textContent;
    const burst = () => {
      const maxTicks = 5 + Math.floor(Math.random() * 6);
      let ticks = 0;
      const iv = setInterval(() => {
        let out = '';
        for (let i = 0; i < original.length; i++) {
          const ch = original[i];
          out += (ch !== ' ' && Math.random() < 0.16)
            ? chars[Math.floor(Math.random() * chars.length)]
            : ch;
        }
        el.textContent = out;
        if (++ticks >= maxTicks) { clearInterval(iv); el.textContent = original; }
      }, 55);
    };
    const loop = () => { burst(); setTimeout(loop, 2600 + Math.random() * 3800); };
    setTimeout(loop, 900 + Math.random() * 2600);
  });
}

/* --------------------------- Stats panel reveal (meter fill) */
function initStatsPanel() {
  const panel = document.querySelector('.stats-panel');
  if (!panel) return;
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (en.isIntersecting) { panel.classList.add('in'); obs.unobserve(panel); }
    });
  }, { threshold: 0.3 });
  io.observe(panel);
}

/* --------------------------- Reusable character-scramble burst */
function scrambleBurst(el, original, { ticks = 8, prob = 0.32, interval = 42 } = {}) {
  const chars = '!<>-_\\/[]{}=+*#%$01xX?';
  let t = 0;
  clearInterval(el._sb);
  el._sb = setInterval(() => {
    let out = '';
    for (let i = 0; i < original.length; i++) {
      const ch = original[i];
      out += (ch !== ' ' && Math.random() < prob) ? chars[Math.floor(Math.random() * chars.length)] : ch;
    }
    el.textContent = out;
    if (++t >= ticks) { clearInterval(el._sb); el.textContent = original; }
  }, interval);
}

/* --------------------------- Button label glitch on hover (point 4) */
function initButtonGlitch() {
  if (prefersReduced) return;
  document.querySelectorAll('.btn-primary').forEach(btn => {
    const label = btn.querySelector('.btn-label');
    if (!label) return;
    const original = label.dataset.text || label.textContent;
    btn.addEventListener('mouseenter', () => scrambleBurst(label, original, { ticks: 7, prob: 0.3, interval: 45 }));
    btn.addEventListener('focus', () => scrambleBurst(label, original, { ticks: 7, prob: 0.3, interval: 45 }));
  });
}

/* --------------------------- Textarea: fixed height + auto-grow (point 5) */
function initAutoGrowTextarea() {
  const ta = document.getElementById('message');
  if (!ta) return;
  const grow = () => {
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 420) + 'px';
  };
  ta.addEventListener('input', grow);
}

/* --------------------------- Rounded draw-on card borders */
// Builds the two half-perimeter paths from each card's real size + radius so
// the animated border follows the rounded corners (no corner clipping).
function initCardBorders() {
  const cards = document.querySelectorAll('.card, .review-card');
  if (!cards.length) return;

  const build = (card) => {
    const svg = card.querySelector('.card-border');
    if (!svg) return;
    const w = card.clientWidth;
    const h = card.clientHeight;
    if (!w || !h) return;
    // Project cards hug the edge (m=1); review cards keep their look unchanged (m=2).
    const m = card.classList.contains('review-card') ? 2 : 1;
    let r = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 16;
    r = Math.max(Math.min(r, w / 2, h / 2) - m, 1);
    const cx = w / 2;
    // right half: bottom-centre -> bottom-right -> up -> top-right -> top-centre
    const right = `M${cx} ${h - m} L${w - m - r} ${h - m} A${r} ${r} 0 0 0 ${w - m} ${h - m - r} L${w - m} ${m + r} A${r} ${r} 0 0 0 ${w - m - r} ${m} L${cx} ${m}`;
    // left half: mirror
    const left = `M${cx} ${h - m} L${m + r} ${h - m} A${r} ${r} 0 0 1 ${m} ${h - m - r} L${m} ${m + r} A${r} ${r} 0 0 1 ${m + r} ${m} L${cx} ${m}`;
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    const p = svg.querySelectorAll('path');
    if (p[0]) p[0].setAttribute('d', right);
    if (p[1]) p[1].setAttribute('d', left);
  };

  cards.forEach(build);
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(entries => entries.forEach(e => build(e.target)));
    cards.forEach(c => ro.observe(c));
  } else {
    window.addEventListener('resize', () => cards.forEach(build));
  }
}

/* --------------------------- Page transition loader (point 6) */
function initPageTransition() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  // NOTE: hiding the loader ("site-ready") is handled by a small inline script
  // in each page's <head> so it always works even if this file is cached/stale.
  // Here we only wire up the outgoing animation when navigating between pages.
  const target = document.getElementById('loader-target');
  document.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    const external = /^(https?:|mailto:|tel:)/i.test(href);
    if (external || href.startsWith('#') || a.target === '_blank' || a.hasAttribute('download')) return;
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (target) target.textContent = (href.replace(/^\//, '') || 'home').split('?')[0];
      document.documentElement.classList.remove('site-ready');
      setTimeout(() => { window.location.href = href; }, 650);
    });
  });
}

/* ------------------------------------------------- GSAP setup */
function initGsap() {
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }
}

/* ------------------------------------------------- Boot */
document.addEventListener('DOMContentLoaded', () => {
  initGsap();
  initPageTransition();
  updateProjectStats();
  initHamburger();
  highlightNav();
  initThemeToggle();
  initSmoothScroll();
  initGallery();
  initZoomModal();
  initTerminalBg();
  initTypedRoles();
  initCounters();
  initStatsPanel();
  initHeroIntro();
  initCodeOrbit();
  initLogoScramble();
  initScrambleTitles();
  initGlitchChars();
  initButtonGlitch();
  initAutoGrowTextarea();
  initCardBorders();
  initScrollReveal();
});
