/* ==========================================================================
   David Gjorgiev — Portfolio (Remaster) · main.v5.js
   Data lives in data.js — edit arrays there to update content.
   Performance: terminal/rain/orbit pause on tab-away, native scrolling,
   GSAP with ScrollTrigger, lazy images, visibility-aware animations.
   ========================================================================== */

/* --------------------------------------------------------- Icon helpers */
const ICONS = {
  demo: '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
  repo: '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>',
  preview: '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
};

const CARD_BORDER_SVG = '<svg class="card-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M50 100 H100 V0 H50"/><path pathLength="1" d="M50 100 H0 V0 H50"/></svg>';

/* --------------------------------------------------------- Project cards */
function buildProjectCard(p) {
  const tagsHtml = p.tags.map(t => '<span class="tag-pill">' + t + '</span>').join('');
  const hasMedia = p.media && p.media.length > 0;
  const actionsHtml = [
    p.demo && p.demo !== '#' ? '<a href="' + p.demo + '" target="_blank" rel="noopener" class="btn-demo">' + ICONS.demo + 'Live Demo</a>' : '',
    p.repo && p.repo !== '#' ? '<a href="' + p.repo + '" target="_blank" rel="noopener" class="btn-repo">' + ICONS.repo + 'GitHub</a>' : '',
    hasMedia ? '<button class="btn-preview" data-id="' + p.id + '">' + ICONS.preview + 'Preview</button>' : ''
  ].filter(Boolean).join('');

  const card = document.createElement('article');
  card.className = 'card reveal';
  card.dataset.tags = JSON.stringify(p.tags);
  card.innerHTML =
    '<div class="card-img-wrap">' +
      '<img src="' + p.img + '" alt="' + p.title + '" class="card-img" loading="lazy" decoding="async">' +
    '</div>' +
    '<div class="card-body">' +
      '<h3 class="card-title">' + p.title + '</h3>' +
      '<p class="card-desc">' + p.desc + '</p>' +
      '<div class="card-tags">' + tagsHtml + '</div>' +
      (actionsHtml ? '<div class="card-actions">' + actionsHtml + '</div>' : '') +
    '</div>' +
    CARD_BORDER_SVG;
  if (hasMedia) {
    card.querySelector('.btn-preview').addEventListener('click', function() { openGallery(p.media, p.title); });
  }
  return card;
}

function renderFeaturedProjects() {
  var grid = document.getElementById('featured-projects');
  if (!grid) return;
  grid.innerHTML = '';
  projects.slice(0, 3).forEach(function(p) { grid.appendChild(buildProjectCard(p)); });
  initScrollReveal();
}

function renderProjects() {
  updateProjectStats();
  var grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = '';
  projects.forEach(function(p) { grid.appendChild(buildProjectCard(p)); });
  initScrollReveal();
}

function updateProjectStats() {
  var projectCountEl = document.getElementById('project-count');
  if (projectCountEl) projectCountEl.dataset.count = projects.length;
  var techCountEl = document.getElementById('tech-count');
  if (techCountEl) techCountEl.dataset.count = skills.length;
}

function initFilterBar() {
  var bar = document.getElementById('filter-bar');
  if (!bar) return;
  bar.addEventListener('click', function(e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    bar.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var tag = btn.dataset.tag;
    var grid = document.getElementById('projects-grid');
    grid.querySelectorAll('.card').forEach(function(card) {
      var tags = JSON.parse(card.dataset.tags || '[]');
      card.style.display = (tag === 'all' || tags.includes(tag)) ? '' : 'none';
    });
  });
}

/* ----------------------------------------------------------- Skills */
function renderSkillsScroll() {
  var row = document.getElementById('skills-scroll');
  if (!row) return;
  updateProjectStats();
  var buildPills = function() { return skills.map(function(s) { return '<span class="tag-pill">' + s.name + '</span>'; }).join(''); };
  row.innerHTML = buildPills() + buildPills();
  row.classList.add('carousel-track');
}

function renderSkills() {
  var container = document.getElementById('skills-container');
  if (!container) return;
  var categories = Array.from(new Set(skills.map(function(s) { return s.category; })));
  var levelClass = function(lvl) {
    var l = lvl.toLowerCase();
    if (l === 'beginner') return 'level-beginner';
    if (l === 'advanced') return 'level-advanced';
    return 'level-intermediate';
  };
  categories.forEach(function(cat) {
    var catSkills = skills.filter(function(s) { return s.category === cat; });
    var section = document.createElement('div');
    section.className = 'skills-category reveal';
    var chipsHtml = catSkills.map(function(s) {
      return '<div class="skill-chip">' +
        '<img src="' + s.icon + '" alt="' + s.name + ' icon" width="22" height="22" loading="lazy" decoding="async">' +
        '<span class="skill-name">' + s.name + '</span>' +
        '<span class="level-badge ' + levelClass(s.level) + '">' + s.level + '</span>' +
      '</div>';
    }).join('');
    section.innerHTML = '<h3 class="skills-category-title">' + cat + '</h3><div class="skills-chips">' + chipsHtml + '</div>';
    container.appendChild(section);
  });
  initScrollReveal();
}

/* ----------------------------------------------------------- Reviews */
function renderReviews() {
  var grid = document.getElementById('reviews-grid');
  if (!grid) return;
  grid.innerHTML = '';
  reviews.forEach(function(r) {
    var stars = renderStars(r.rating);
    var ratingNumber = r.rating.toFixed(1);
    var card = document.createElement('div');
    card.className = 'review-card reveal';
    card.innerHTML =
      '<div class="review-quote-mark">&rdquo;</div>' +
      '<div class="review-header">' +
        '<img src="' + r.avatar + '" alt="' + r.name + '" class="review-avatar" loading="lazy" decoding="async">' +
        '<div class="review-meta">' +
          '<span class="review-name">' + r.name + '</span>' +
          '<span class="review-role">' + r.role + '</span>' +
          '<div class="review-stars-container">' +
            '<span class="review-rating-num">' + ratingNumber + '</span>' +
            '<div class="review-stars">' + stars + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p class="review-text">' + r.text + '</p>' +
      CARD_BORDER_SVG;
    grid.appendChild(card);
  });
  initScrollReveal();
}

function renderStars(rating) {
  var full = Math.floor(rating);
  var half = rating % 1 >= 0.5;
  var empty = 5 - full - (half ? 1 : 0);
  var starFull = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  var starHalf = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><defs><linearGradient id="half"><stop offset="50%" stop-color="#fbbf24"/><stop offset="50%" stop-color="#888"/></linearGradient></defs><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#half)" stroke="#fbbf24" stroke-width="1"/></svg>';
  var starEmpty = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  return starFull.repeat(full) + (half ? starHalf : '') + starEmpty.repeat(empty);
}

/* ------------------------------------------------------- Certifications */
function renderCertifications() {
  var container = document.getElementById('certs-container');
  if (!container) return;
  container.innerHTML = '';
  certifications.forEach(function(c) {
    var card = document.createElement('div');
    card.className = 'cert-card';
    card.innerHTML =
      '<img src="' + c.image + '" alt="' + c.name + '" class="cert-img zoomable-img" loading="lazy" decoding="async">' +
      '<p class="cert-name">' + c.name + '</p>' +
      '<p class="cert-issuer">' + c.issuer + '</p>' +
      '<p class="cert-date">' + c.date + '</p>';
    container.appendChild(card);
  });
}

/* ----------------------------------------------------- Contact form */
function initContactForm(actionUrl) {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var submitBtn = document.getElementById('form-submit');
  var setLabel = function(t) { var l = submitBtn.querySelector('.btn-label'); if (l) l.textContent = t; else submitBtn.textContent = t; };
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    submitBtn.disabled = true;
    setLabel('Sending...');
    status.textContent = '';
    status.className = 'form-status';
    fetch(actionUrl, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function(res) {
        if (res.ok) {
          status.textContent = 'Message sent successfully!';
          status.className = 'form-status success';
          form.reset();
        } else {
          throw new Error('Server error');
        }
      })
      .catch(function() {
        status.textContent = 'Failed to send. Please email me directly.';
        status.className = 'form-status error';
      })
      .finally(function() {
        submitBtn.disabled = false;
        setLabel('Send Message');
      });
  });
}

/* --------------------------------------------------------------- Nav */
function highlightNav() {
  var page = location.pathname.split('/').pop() || '/';
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    var href = a.getAttribute('href');
    if (href === page || (page === '' && href === '/')) a.classList.add('active');
  });
}

function initHamburger() {
  var btn = document.getElementById('hamburger');
  var links = document.getElementById('nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', function() {
    var open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function(e) {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
      btn.classList.remove('open');
    }
  });
}

/* ------------------------------------------------- Motion preferences */
var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.gsap && window.ScrollTrigger) {
  try { gsap.registerPlugin(ScrollTrigger); } catch (e) {}
}

/* ------------------------------------------------- Scroll reveal (GSAP + IO) */
var _ioReveal;
function initScrollReveal() {
  var els = document.querySelectorAll('.reveal:not(.revealed)');
  if (!els.length) return;

  if (window.gsap && window.ScrollTrigger && !prefersReduced) {
    els.forEach(function(el) {
      el.classList.add('revealed');
      gsap.set(el, { opacity: 0, y: 30 });
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onComplete: function() { el.classList.add('visible'); }
      });
    });
    return;
  }

  if (!_ioReveal) {
    _ioReveal = new IntersectionObserver(function(entries, obs) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  els.forEach(function(el) { el.classList.add('revealed'); _ioReveal.observe(el); });
}

window.addEventListener('load', function() {
  setTimeout(function() {
    document.querySelectorAll('.reveal:not(.visible)').forEach(function(el) { el.classList.add('visible'); });
  }, 1800);
});

/* ------------------------------------------------- Scroll UI (native) */
var lenis = null;
function initSmoothScroll() {
  var ticking = false;
  var tick = function() {
    updateScrollUI(window.scrollY, document.documentElement.scrollHeight - window.innerHeight);
    ticking = false;
  };
  window.addEventListener('scroll', function() {
    if (!ticking) { requestAnimationFrame(tick); ticking = true; }
  }, { passive: true });
  tick();

  document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var y = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
}

/* ---------------------------------------------- Scroll-aware nav + progress */
var _lastScroll = 0;
function updateScrollUI(scroll, limit) {
  var bar = document.getElementById('scroll-progress');
  if (bar) bar.style.width = (limit > 0 ? (scroll / limit) * 100 : 0) + '%';
  var nav = document.querySelector('.nav');
  if (nav) {
    if (scroll > _lastScroll && scroll > 240) nav.classList.add('nav-hidden');
    else nav.classList.remove('nav-hidden');
  }
  _lastScroll = scroll;
}

/* ------------------------------------------------- Hero intro (GSAP) */
function initHeroIntro() {
  if (!window.gsap || prefersReduced) return;
  var hero = document.querySelector('.hero');
  if (hero) {
    var tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8, clearProps: 'transform' } });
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
  var pageHero = document.querySelector('.page-hero');
  if (pageHero) {
    gsap.from('.page-hero > *', { y: 24, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', clearProps: 'transform' });
  }
}

/* ------------------------------------------------- Animated hero roles */
function initTypedRoles() {
  var el = document.getElementById('typed-roles');
  if (!el) return;
  var roles = JSON.parse(el.dataset.roles || '[]');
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
  var nums = document.querySelectorAll('.stat-num[data-count]');
  if (!nums.length) return;

  var run = function(el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    var suffix = el.dataset.suffix || '';
    var dur = 1400;
    var start = performance.now();
    var step = function(now) {
      var prog = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - prog, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (prog < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  var io = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(en) {
      if (en.isIntersecting) { run(en.target); obs.unobserve(en.target); }
    });
  }, { threshold: 0.5 });
  nums.forEach(function(n) { io.observe(n); });
}

/* --------------------------------------- Theme toggle + view transition */
function updateToggleLabel(theme) {
  var label = document.querySelector('.theme-toggle .toggle-label');
  if (label) label.textContent = theme === 'dark' ? 'Light' : 'Dark';
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  updateToggleLabel(theme);
}

function initThemeToggle() {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  var saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.dataset.theme = saved;
  updateToggleLabel(saved);

  btn.addEventListener('click', function() {
    var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    animateThemeChange(next, btn);
  });
}

function animateThemeChange(next, btn) {
  if (!document.startViewTransition || prefersReduced) {
    setTheme(next);
    return;
  }
  var rect = btn.getBoundingClientRect();
  var x = rect.left + rect.width / 2;
  var y = rect.top + rect.height / 2;
  var endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  var transition = document.startViewTransition(function() { setTheme(next); });
  transition.ready.then(function() {
    document.documentElement.animate(
      {
        clipPath: [
          'circle(0px at ' + x + 'px ' + y + 'px)',
          'circle(' + endRadius + 'px at ' + x + 'px ' + y + 'px)'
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
var galleryItems = [];
var galleryIndex = 0;

function isVideo(src) { return /\.(mp4|webm|ogg)$/i.test(src); }

function openGallery(items, title) {
  galleryItems = items;
  galleryIndex = 0;
  var modal = document.getElementById('gallery-modal');
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  if (lenis) lenis.stop();
  renderGallerySlide();
}

function closeGallery() {
  var modal = document.getElementById('gallery-modal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (lenis) lenis.start();
  var media = modal.querySelector('video');
  if (media) media.pause();
}

function renderGallerySlide() {
  var src = galleryItems[galleryIndex];
  var stage = document.getElementById('gallery-stage');
  var counter = document.getElementById('gallery-counter');
  var prevBtn = document.getElementById('gallery-prev');
  var nextBtn = document.getElementById('gallery-next');
  stage.innerHTML = isVideo(src)
    ? '<video src="' + src + '" controls autoplay class="gallery-media"></video>'
    : '<img src="' + src + '" alt="Preview ' + (galleryIndex + 1) + '" class="gallery-media">';
  counter.textContent = (galleryIndex + 1) + ' / ' + galleryItems.length;
  prevBtn.style.visibility = galleryIndex > 0 ? 'visible' : 'hidden';
  nextBtn.style.visibility = galleryIndex < galleryItems.length - 1 ? 'visible' : 'hidden';
}

function initGallery() {
  var modal = document.getElementById('gallery-modal');
  if (!modal) return;
  var closeBtn = document.getElementById('gallery-close');
  var prevBtn = document.getElementById('gallery-prev');
  var nextBtn = document.getElementById('gallery-next');
  if (!closeBtn || !prevBtn || !nextBtn) return;
  closeBtn.addEventListener('click', closeGallery);
  prevBtn.addEventListener('click', function() { if (galleryIndex > 0) { galleryIndex--; renderGallerySlide(); } });
  nextBtn.addEventListener('click', function() { if (galleryIndex < galleryItems.length - 1) { galleryIndex++; renderGallerySlide(); } });
  modal.addEventListener('click', function(e) { if (e.target === modal) closeGallery(); });
  document.addEventListener('keydown', function(e) {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft' && galleryIndex > 0) { galleryIndex--; renderGallerySlide(); }
    if (e.key === 'ArrowRight' && galleryIndex < galleryItems.length - 1) { galleryIndex++; renderGallerySlide(); }
  });
}

/* ------------------------------------------------- Cert zoom modal */
function initZoomModal() {
  var modal = document.getElementById('imageModal');
  var modalImg = document.getElementById('modalImg');
  var closeBtn = document.querySelector('.modal-close');
  if (!(modal && modalImg && closeBtn)) return;

  var zoomableImages = document.querySelectorAll('.zoomable-img');
  var navbar = document.querySelector('.nav');
  var footer = document.querySelector('footer') || document.querySelector('.footer');

  var scale = 1, translateX = 0, translateY = 0;
  var isPanning = false, startX = 0, startY = 0, lastTapTime = 0;
  var pinchStartDist = 0, pinchStartScale = 1;

  var applyTransform = function() {
    if (scale === 1 && translateX === 0 && translateY === 0) modalImg.style.transform = 'none';
    else modalImg.style.transform = 'translate(' + translateX + 'px, ' + translateY + 'px) scale(' + scale + ')';
  };
  var resetTransform = function() { scale = 1; translateX = 0; translateY = 0; modalImg.style.transform = 'none'; };

  var openModal = function(clickedImg) {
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

  zoomableImages.forEach(function(img) {
    img.addEventListener('click', function(e) { e.preventDefault(); e.stopPropagation(); openModal(img); });
  });

  var closeModal = function() {
    modal.classList.remove('is-active');
    setTimeout(function() {
      modal.style.display = 'none';
      resetTransform();
      document.body.style.overflow = '';
      if (lenis) lenis.start();
      if (navbar) navbar.style.display = '';
      if (footer) footer.style.display = '';
    }, 300);
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape' && modal.classList.contains('is-active')) closeModal(); });

  var getDistance = function(t1, t2) { return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY); };
  var zoomToPoint = function(newScale, clientX, clientY) {
    var rect = modalImg.getBoundingClientRect();
    var originX = clientX - (rect.left + rect.width / 2);
    var originY = clientY - (rect.top + rect.height / 2);
    var scaleDiff = newScale - scale;
    translateX -= (originX / scale) * scaleDiff;
    translateY -= (originY / scale) * scaleDiff;
    scale = newScale;
    applyTransform();
  };

  modal.addEventListener('wheel', function(e) {
    e.preventDefault();
    var delta = e.deltaY < 0 ? 0.3 : -0.3;
    var newScale = Math.max(1, Math.min(scale + delta, 6));
    if (newScale === 1) { resetTransform(); return; }
    zoomToPoint(newScale, e.clientX, e.clientY);
  }, { passive: false });

  modalImg.addEventListener('dblclick', function(e) {
    e.preventDefault();
    modalImg.classList.add('smooth-transition');
    var newScale = scale > 1 ? 1 : 2.5;
    if (newScale === 1) resetTransform(); else zoomToPoint(newScale, e.clientX, e.clientY);
    setTimeout(function() { modalImg.classList.remove('smooth-transition'); }, 300);
  });

  modalImg.addEventListener('mousedown', function(e) {
    if (scale > 1) { e.preventDefault(); isPanning = true; startX = e.clientX - translateX; startY = e.clientY - translateY; }
  });
  window.addEventListener('mousemove', function(e) {
    if (!isPanning) return;
    translateX = e.clientX - startX; translateY = e.clientY - startY; applyTransform();
  });
  window.addEventListener('mouseup', function() { isPanning = false; });

  modal.addEventListener('touchstart', function(e) {
    modalImg.classList.remove('smooth-transition');
    if (e.touches.length === 1) {
      var now = Date.now();
      var timeSinceLast = now - lastTapTime;
      if (timeSinceLast < 300 && timeSinceLast > 0) {
        e.preventDefault();
        modalImg.classList.add('smooth-transition');
        var newScale = scale > 1 ? 1 : 2.5;
        if (newScale === 1) resetTransform(); else zoomToPoint(newScale, e.touches[0].clientX, e.touches[0].clientY);
        setTimeout(function() { modalImg.classList.remove('smooth-transition'); }, 300);
      } else {
        isPanning = true; startX = e.touches[0].clientX - translateX; startY = e.touches[0].clientY - translateY;
      }
      lastTapTime = now;
    } else if (e.touches.length === 2) {
      e.preventDefault(); isPanning = false;
      pinchStartDist = getDistance(e.touches[0], e.touches[1]); pinchStartScale = scale;
    }
  }, { passive: false });

  modal.addEventListener('touchmove', function(e) {
    e.preventDefault();
    if (e.touches.length === 1 && isPanning && scale > 1) {
      translateX = e.touches[0].clientX - startX; translateY = e.touches[0].clientY - startY; applyTransform();
    } else if (e.touches.length === 2) {
      var dist = getDistance(e.touches[0], e.touches[1]);
      var newScale = Math.max(1, Math.min(pinchStartScale * (dist / pinchStartDist), 6));
      var midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      var midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      if (newScale === 1) { resetTransform(); return; }
      zoomToPoint(newScale, midX, midY);
    }
  }, { passive: false });

  modal.addEventListener('touchend', function(e) {
    if (e.touches.length === 0) isPanning = false;
    if (scale < 1.05) resetTransform();
  });
  window.addEventListener('resize', function() { if (modal.classList.contains('is-active')) resetTransform(); });
}

/* --------------------------------------- Logo text-scramble */
var TextScramble = (function() {
  function TextScramble(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}—=+*^?#01';
    this.update = this.update.bind(this);
  }
  TextScramble.prototype.setText = function(newText) {
    var oldText = this.el.textContent;
    var length = Math.max(oldText.length, newText.length);
    var self = this;
    var promise = new Promise(function(resolve) { self.resolve = resolve; });
    this.queue = [];
    for (var i = 0; i < length; i++) {
      var from = oldText[i] || '';
      var to = newText[i] || '';
      var start = Math.floor(Math.random() * 30);
      var end = start + Math.floor(Math.random() * 30);
      this.queue.push({ from: from, to: to, start: start, end: end, char: null });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  };
  TextScramble.prototype.update = function() {
    var output = '';
    var complete = 0;
    for (var i = 0; i < this.queue.length; i++) {
      var item = this.queue[i];
      if (this.frame >= item.end) {
        complete++;
        output += item.to;
      } else if (this.frame >= item.start) {
        if (!item.char || Math.random() < 0.28) {
          item.char = this.chars[Math.floor(Math.random() * this.chars.length)];
        }
        output += '<span class="dud">' + item.char + '</span>';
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
  };
  return TextScramble;
})();

function initLogoScramble() {
  var logo = document.querySelector('.nav-logo');
  if (!logo || prefersReduced) return;
  var original = logo.textContent.trim();
  var fx = new TextScramble(logo);
  var busy = false;
  var run = function() {
    if (busy) return;
    busy = true;
    logo.classList.add('glitch');
    fx.setText(original).then(function() { busy = false; });
  };
  logo.addEventListener('mouseenter', run);
  logo.addEventListener('focus', run);
}

/* ------------------------------------------ Terminal background */
function initTerminalBg() {
  var host = document.getElementById('term-scroll');
  var rain = document.getElementById('term-rain');
  if (!host && !rain) return;

  var prompt = 'root@fsociety:~#';
  var commands = [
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
  var outputs = [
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
  var esc = function(str) { return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var hexLine = function() {
    var s = '0x' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0') + '  ';
    for (var i = 0; i < 5; i++) s += Math.floor(Math.random() * 0xff).toString(16).padStart(2, '0') + ' ';
    return s.toUpperCase();
  };

  var MAX = 46;
  var TYPE_SPEED = 26;
  var LINE_PAUSE = 260;

  var removeCarets = function() { host.querySelectorAll('.tcursor').forEach(function(c) { c.remove(); }); };
  var trim = function() { while (host.children.length > MAX) host.removeChild(host.firstChild); };
  var newLine = function(html) {
    var div = document.createElement('div');
    div.className = 'term-line';
    if (html) div.innerHTML = html;
    host.appendChild(div);
    trim();
    return div;
  };
  var addOutput = function() {
    var o = outputs[Math.floor(Math.random() * outputs.length)];
    var cls = o.t === 'err' ? 'terr' : (o.t === 'ok' ? 'tok' : '');
    newLine('<span class="' + cls + '">' + esc(o.s) + '</span>');
  };

  var typeCommand = function(cmd, done) {
    removeCarets();
    var line = newLine('<span class="tprompt">' + prompt + '</span> <span class="tcmd"></span><span class="tcursor"></span>');
    var span = line.querySelector('.tcmd');
    var i = 0;
    var typeNext = function() {
      span.textContent = cmd.slice(0, i);
      if (i < cmd.length) { i++; setTimeout(typeNext, TYPE_SPEED + Math.random() * 34); }
      else { setTimeout(function() { removeCarets(); done && done(); }, 220); }
    };
    typeNext();
  };

  var termRunning = false;
  var cycle = function() {
    if (document.hidden) { termRunning = false; return; }
    termRunning = true;
    var cmd = commands[Math.floor(Math.random() * commands.length)];
    typeCommand(cmd, function() {
      var n = 1 + Math.floor(Math.random() * 2);
      for (var k = 0; k < n; k++) addOutput();
      setTimeout(cycle, LINE_PAUSE);
    });
  };
  var startTerm = function() { if (host && !prefersReduced && !termRunning && !document.hidden) cycle(); };

  if (host) {
    for (var i = 0; i < MAX; i++) {
      if (i % 3 === 0) newLine('<span class="tprompt">' + prompt + '</span> <span class="tcmd">' + esc(commands[Math.floor(Math.random() * commands.length)]) + '</span>');
      else addOutput();
    }
    if (prefersReduced) {
      setInterval(function() {
        newLine('<span class="tprompt">' + prompt + '</span> <span class="tcmd">' + esc(commands[Math.floor(Math.random() * commands.length)]) + '</span>');
        addOutput();
      }, 1600);
    } else {
      cycle();
    }
  }

  var rainTimer = null;
  var buildRain = null;
  if (rain) {
    var rows = Math.ceil(window.innerHeight / 16) + 4;
    buildRain = function() {
      var out = '';
      for (var i = 0; i < rows; i++) out += hexLine() + '\n';
      rain.textContent = out;
    };
    buildRain();
  }
  var startRain = function() { if (buildRain && !prefersReduced && !rainTimer && !document.hidden) rainTimer = setInterval(buildRain, 700); };
  var stopRain = function() { if (rainTimer) { clearInterval(rainTimer); rainTimer = null; } };
  startRain();

  document.addEventListener('visibilitychange', function() {
    if (document.hidden) { stopRain(); }
    else { startRain(); startTerm(); }
  });
}

/* ------------------------------------------ Floating code orbit */
function initCodeOrbit() {
  var wrap = document.querySelector('.hero-img-wrap');
  if (!wrap) return;
  var orbit = document.createElement('div');
  orbit.className = 'code-orbit';
  var snippets = ['sudo', '0x1F', 'npm run', 'git push', 'while(1)', 'SELECT *', 'fsociety', '404',
    'ssh -p', 'root@', '01001', 'void()', 'async()', '#!/bin/sh', 'rm -rf', 'curl -s', 'GET /api',
    '== true', 'NULL', '{ }', '</>', 'print()', 'import os', '0xFF', 'bash -i'];
  var N = window.matchMedia('(max-width: 600px)').matches ? 8 : 14;
  var items = [];
  for (var i = 0; i < N; i++) {
    var el = document.createElement('span');
    el.className = 'orbit-code' + (Math.random() < 0.28 ? ' red' : '') + (Math.random() < 0.3 ? ' dim' : '');
    el.textContent = snippets[Math.floor(Math.random() * snippets.length)];
    orbit.appendChild(el);
    items.push({ el: el, angle: (i / N) * Math.PI * 2, ring: i % 2, speed: 0.10 + Math.random() * 0.08, phase: Math.random() * Math.PI * 2 });
  }
  wrap.appendChild(orbit);

  var base = wrap.offsetWidth / 2;
  window.addEventListener('resize', function() { base = wrap.offsetWidth / 2; });

  var place = function(it, now) {
    var rr = base * (it.ring ? 1.08 : 0.92) + (now != null ? Math.sin(now + it.phase) * 6 : 0);
    var x = Math.cos(it.angle) * rr;
    var y = Math.sin(it.angle) * rr;
    it.el.style.transform = 'translate(calc(-50% + ' + x + 'px), calc(-50% + ' + y + 'px))';
  };

  if (prefersReduced) { items.forEach(function(it) { place(it, null); }); return; }

  var rafId = null;
  var running = false;
  var inView = true;
  var stepFn = function() {
    var now = performance.now() / 1000;
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      it.angle += it.speed * 0.012 * (it.ring ? -1 : 1);
      place(it, now);
    }
    rafId = requestAnimationFrame(stepFn);
  };
  var start = function() { if (!running) { running = true; rafId = requestAnimationFrame(stepFn); } };
  var stop = function() { running = false; if (rafId) { cancelAnimationFrame(rafId); rafId = null; } };
  var maybeRun = function() { (inView && !document.hidden) ? start() : stop(); };

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) { inView = e.isIntersecting; });
      maybeRun();
    });
    io.observe(wrap);
  }
  document.addEventListener('visibilitychange', maybeRun);
  maybeRun();
}

/* ------------------------------------------ Scramble titles on reveal */
function initScrambleTitles() {
  if (prefersReduced) return;
  var titles = document.querySelectorAll('.section-title');
  if (!titles.length) return;
  var io = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      obs.unobserve(el);
      if (el.classList.contains('glitch')) return;
      var fx = new TextScramble(el);
      fx.setText(el.textContent.trim());
    });
  }, { threshold: 0.6 });
  titles.forEach(function(t) { io.observe(t); });
}

/* --------------------------- Character glitch on .glitch elements */
function initGlitchChars() {
  if (prefersReduced) return;
  var els = document.querySelectorAll('.glitch');
  if (!els.length) return;
  var chars = '!<>-_\\/[]{}=+*#%$01xX?';
  els.forEach(function(el) {
    var original = el.getAttribute('data-text') || el.textContent;
    var burst = function() {
      var maxTicks = 5 + Math.floor(Math.random() * 6);
      var ticks = 0;
      var iv = setInterval(function() {
        var out = '';
        for (var i = 0; i < original.length; i++) {
          var ch = original[i];
          out += (ch !== ' ' && Math.random() < 0.16)
            ? chars[Math.floor(Math.random() * chars.length)]
            : ch;
        }
        el.textContent = out;
        if (++ticks >= maxTicks) { clearInterval(iv); el.textContent = original; }
      }, 55);
    };
    var loop = function() { if (!document.hidden) burst(); setTimeout(loop, 2600 + Math.random() * 3800); };
    setTimeout(loop, 900 + Math.random() * 2600);
  });
}

/* --------------------------- Stats panel reveal */
function initStatsPanel() {
  var panel = document.querySelector('.stats-panel');
  if (!panel) return;
  var io = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(en) {
      if (en.isIntersecting) { panel.classList.add('in'); obs.unobserve(panel); }
    });
  }, { threshold: 0.3 });
  io.observe(panel);
}

/* --------------------------- Reusable character-scramble burst */
function scrambleBurst(el, original, opts) {
  opts = opts || {};
  var ticks = opts.ticks || 8;
  var prob = opts.prob || 0.32;
  var interval = opts.interval || 42;
  var chars = '!<>-_\\/[]{}=+*#%$01xX?';
  var t = 0;
  clearInterval(el._sb);
  el._sb = setInterval(function() {
    var out = '';
    for (var i = 0; i < original.length; i++) {
      var ch = original[i];
      out += (ch !== ' ' && Math.random() < prob) ? chars[Math.floor(Math.random() * chars.length)] : ch;
    }
    el.textContent = out;
    if (++t >= ticks) { clearInterval(el._sb); el.textContent = original; }
  }, interval);
}

/* --------------------------- Button label glitch on hover */
function initButtonGlitch() {
  if (prefersReduced) return;
  document.querySelectorAll('.btn-primary').forEach(function(btn) {
    var label = btn.querySelector('.btn-label');
    if (!label) return;
    var original = label.dataset.text || label.textContent;
    btn.addEventListener('mouseenter', function() { scrambleBurst(label, original, { ticks: 7, prob: 0.3, interval: 45 }); });
    btn.addEventListener('focus', function() { scrambleBurst(label, original, { ticks: 7, prob: 0.3, interval: 45 }); });
  });
}

/* --------------------------- Textarea auto-grow */
function initAutoGrowTextarea() {
  var ta = document.getElementById('message');
  if (!ta) return;
  var grow = function() {
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 420) + 'px';
  };
  ta.addEventListener('input', grow);
}

/* --------------------------- Rounded draw-on card borders */
function initCardBorders() {
  var cards = document.querySelectorAll('.card, .review-card');
  if (!cards.length) return;

  var build = function(card) {
    var svg = card.querySelector('.card-border');
    if (!svg) return;
    var w = card.clientWidth;
    var h = card.clientHeight;
    if (!w || !h) return;
    var m = card.classList.contains('review-card') ? 2 : 1;
    var r = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 16;
    r = Math.max(Math.min(r, w / 2, h / 2) - m, 1);
    var cx = w / 2;
    var right = 'M' + cx + ' ' + (h - m) + ' L' + (w - m - r) + ' ' + (h - m) + ' A' + r + ' ' + r + ' 0 0 0 ' + (w - m) + ' ' + (h - m - r) + ' L' + (w - m) + ' ' + (m + r) + ' A' + r + ' ' + r + ' 0 0 0 ' + (w - m - r) + ' ' + m + ' L' + cx + ' ' + m;
    var left = 'M' + cx + ' ' + (h - m) + ' L' + (m + r) + ' ' + (h - m) + ' A' + r + ' ' + r + ' 0 0 1 ' + m + ' ' + (h - m - r) + ' L' + m + ' ' + (m + r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (m + r) + ' ' + m + ' L' + cx + ' ' + m;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('preserveAspectRatio', 'none');
    var p = svg.querySelectorAll('path');
    if (p[0]) p[0].setAttribute('d', right);
    if (p[1]) p[1].setAttribute('d', left);
  };

  cards.forEach(build);
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(function(entries) { entries.forEach(function(e) { build(e.target); }); });
    cards.forEach(function(c) { ro.observe(c); });
  } else {
    window.addEventListener('resize', function() { cards.forEach(build); });
  }
}

/* --------------------------- Page transition loader */
function initPageTransition() {
  var loader = document.getElementById('page-loader');
  if (!loader) return;
  var target = document.getElementById('loader-target');
  document.querySelectorAll('a[href]').forEach(function(a) {
    var href = a.getAttribute('href');
    if (!href) return;
    var external = /^(https?:|mailto:|tel:)/i.test(href);
    if (external || href.startsWith('#') || a.target === '_blank' || a.hasAttribute('download')) return;
    a.addEventListener('click', function(e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (target) target.textContent = (href.replace(/^\//, '') || 'home').split('?')[0];
      document.documentElement.classList.remove('site-ready');
      setTimeout(function() { window.location.href = href; }, 650);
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
document.addEventListener('DOMContentLoaded', function() {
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
  initScrollReveal();

  // Page-specific rendering (no inline scripts needed)
  if (document.getElementById('featured-projects')) renderFeaturedProjects();
  if (document.getElementById('projects-grid')) { renderProjects(); initFilterBar(); }
  if (document.getElementById('skills-scroll')) renderSkillsScroll();
  if (document.getElementById('skills-container')) renderSkills();
  if (document.getElementById('reviews-grid')) renderReviews();
  if (document.getElementById('certs-container')) renderCertifications();
  if (document.getElementById('contact-form')) initContactForm('https://formspree.io/f/xyzgpjay');

  // Borders must init AFTER cards are rendered into the DOM
  initCardBorders();
});
