/* ============================================================
   MAIN.JS — ANIMATIONS & INTERACTIONS
   ============================================================ */

// ─── GSAP SETUP ───────────────────────────────────────────────
gsap.registerPlugin(ScrollTrigger);

// ─── CURSOR ────────────────────────────────────────────────────
const cursor      = document.getElementById('cursor');
const cursorFollow = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, followX = 0, followY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateFollower() {
  followX += (mouseX - followX) * 0.12;
  followY += (mouseY - followY) * 0.12;
  cursorFollow.style.left = followX + 'px';
  cursorFollow.style.top  = followY + 'px';
  requestAnimationFrame(animateFollower);
})();

// ─── SCROLL PROGRESS ───────────────────────────────────────────
const scrollBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
  scrollBar.style.width = (pct * 100) + '%';
});

// ─── NAV SCROLL CLASS ──────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ─── MOBILE MENU ───────────────────────────────────────────────
const menuBtn    = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');
let menuOpen = false;

function toggleMenu() {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';
  const spans = menuBtn.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.cssText = 'transform:rotate(45deg) translate(4px,4px)';
    spans[1].style.cssText = 'opacity:0';
    spans[2].style.cssText = 'transform:rotate(-45deg) translate(4px,-4px)';
  } else {
    spans.forEach(s => s.style.cssText = '');
  }
}

menuBtn.addEventListener('click', toggleMenu);
mobileLinks.forEach(l => l.addEventListener('click', () => {
  if (menuOpen) toggleMenu();
}));

// ─── HERO CANVAS ───────────────────────────────────────────────
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  const ACCENT  = { r: 124, g: 92,  b: 252 };
  const ACCENT2 = { r: 167, g: 139, b: 250 };

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    // re-scatter any particles that are now out of bounds
    particles.forEach(p => {
      if (p.x > W || p.y > H) { p.x = Math.random() * W; p.y = Math.random() * H; }
    });
  }

  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x      = Math.random() * (W || window.innerWidth);
      this.y      = Math.random() * (H || window.innerHeight);
      this.size   = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.life    = init ? Math.floor(Math.random() * 300) : 0;
      this.maxLife = Math.random() * 300 + 200;
      const t = Math.random();
      this.r = Math.round(ACCENT.r + (ACCENT2.r - ACCENT.r) * t);
      this.g = Math.round(ACCENT.g + (ACCENT2.g - ACCENT.g) * t);
      this.b = Math.round(ACCENT.b + (ACCENT2.b - ACCENT.b) * t);
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      if (this.life >= this.maxLife) this.reset(false);
    }
    draw() {
      const alpha = Math.sin((this.life / this.maxLife) * Math.PI) * 0.75;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.r},${this.g},${this.b},${alpha})`;
      ctx.fill();
    }
  }

  // draw connection lines
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i], p2 = particles[j];
        const dx = p1.x - p2.x, dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 160) {
          const alpha = (1 - dist / 160) * 0.2;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(124,92,252,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  // Slow-moving glow orbs
  const orbs = [
    { x: 0.2,  y: 0.3,  r: 550, speed: 0.0003,  phase: 0 },
    { x: 0.75, y: 0.6,  r: 480, speed: 0.0004,  phase: 2 },
    { x: 0.5,  y: 0.15, r: 400, speed: 0.0002,  phase: 4 },
    { x: 0.85, y: 0.85, r: 320, speed: 0.00035, phase: 1 },
  ];

  let t = 0;
  function drawOrbs() {
    orbs.forEach(o => {
      const cx  = (o.x + Math.sin(t * o.speed + o.phase) * 0.12) * W;
      const cy  = (o.y + Math.cos(t * o.speed + o.phase) * 0.10) * H;
      const r   = o.r * Math.max(W, H) / 1400;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0,   'rgba(124,92,252,0.10)');
      grad.addColorStop(0.5, 'rgba(124,92,252,0.04)');
      grad.addColorStop(1,   'rgba(124,92,252,0)');
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });
  }

  function animate() {
    requestAnimationFrame(animate);
    t++;
    ctx.clearRect(0, 0, W, H);
    drawOrbs();
    drawLines();
    particles.forEach(p => { p.update(); p.draw(); });
  }

  // Initialize: set dimensions FIRST, then create particles, then animate
  resize();
  for (let i = 0; i < 350; i++) particles.push(new Particle());
  animate();

  // Safety re-size in case of any rendering delay
  setTimeout(resize, 200);
}

// Run on load to guarantee dimensions are available
if (document.readyState === 'complete') {
  initHeroCanvas();
} else {
  window.addEventListener('load', initHeroCanvas);
}


// ─── SCROLL REVEAL ─────────────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}
initReveal();

// Hero immediate reveals
setTimeout(() => {
  document.querySelectorAll('.hero .reveal-up').forEach(el => el.classList.add('revealed'));
}, 100);

// ─── GSAP SCROLL ANIMATIONS ────────────────────────────────────
// Section labels & titles
gsap.utils.toArray('.section-header').forEach(header => {
  gsap.from(header.querySelector('.section-label'), {
    scrollTrigger: { trigger: header, start: 'top 85%' },
    opacity: 0, x: -20, duration: 0.6, ease: 'power2.out'
  });
  gsap.from(header.querySelector('.section-title'), {
    scrollTrigger: { trigger: header, start: 'top 80%' },
    opacity: 0, y: 30, duration: 0.8, delay: 0.15, ease: 'power2.out'
  });
});

// Stagger project cards
gsap.from('.project-card', {
  scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' },
  opacity: 0, y: 50, duration: 0.7, stagger: 0.12, ease: 'power2.out'
});

// Stagger blog cards
gsap.from('.blog-card', {
  scrollTrigger: { trigger: '.blog-grid', start: 'top 80%' },
  opacity: 0, y: 50, duration: 0.7, stagger: 0.1, ease: 'power2.out'
});

// Research items slide in
gsap.from('.research-item', {
  scrollTrigger: { trigger: '.research-list', start: 'top 80%' },
  opacity: 0, x: -30, duration: 0.6, stagger: 0.15, ease: 'power2.out'
});

// ─── TILT EFFECT ON PROJECT CARDS ──────────────────────────────
document.querySelectorAll('.tilt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / (rect.width  / 2);
    const dy   = (e.clientY - cy) / (rect.height / 2);
    card.style.transform = `perspective(800px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateZ(10px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateZ(0)';
  });
});

// ─── MAGNETIC BUTTONS ──────────────────────────────────────────
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect = el.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) * 0.3;
    const dy   = (e.clientY - cy) * 0.3;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0,0)';
    el.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
  });
  el.addEventListener('mouseenter', () => {
    el.style.transition = 'transform 0.1s ease';
  });
});

// ─── GALLERY LIGHTBOX ──────────────────────────────────────────
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const galleryItems = document.querySelectorAll('.gallery-item');

let currentGalleryIndex = 0;

function openLightbox(index) {
  currentGalleryIndex = index;
  const img = galleryItems[index].querySelector('img');
  if (img && img.src && !img.src.endsWith('/')) {
    lightboxImg.src = img.src;
    lightboxImg.style.display = '';
  } else {
    // Show gradient placeholder when no real image
    lightboxImg.style.display = 'none';
  }
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

lightboxPrev.addEventListener('click', e => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
  openLightbox(currentGalleryIndex);
});

lightboxNext.addEventListener('click', e => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
  openLightbox(currentGalleryIndex);
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxPrev.click();
  if (e.key === 'ArrowRight') lightboxNext.click();
});

// ─── CONTACT FORM ──────────────────────────────────────────────
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type=submit]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#22c55e';
    form.reset();
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1200);
});

// ─── SMOOTH SCROLL ─────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── HERO TEXT STAGGER (GSAP) ──────────────────────────────────
window.addEventListener('load', () => {
  gsap.from('.hero-eyebrow', { opacity: 0, y: 20, duration: 0.8, ease: 'power2.out' });
  gsap.from('.name-line', {
    opacity: 0, y: 50, duration: 1,
    stagger: 0.12, delay: 0.2, ease: 'power3.out'
  });
  gsap.from('.hero-tagline', { opacity: 0, y: 20, duration: 0.8, delay: 0.55, ease: 'power2.out' });
  gsap.from('.hero-cta', { opacity: 0, y: 20, duration: 0.8, delay: 0.75, ease: 'power2.out' });
  gsap.from('.hero-scroll-hint', { opacity: 0, y: 10, duration: 0.8, delay: 1.2, ease: 'power2.out' });
});

// ─── COUNTER / PARALLAX ON SCROLL (EXTRA FLAIR) ───────────────
gsap.to('.about-img', {
  scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true },
  y: -40
});

gsap.to('#heroCanvas', {
  scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  y: 60, opacity: 0.4
});

// ─── ACTIVE NAV HIGHLIGHT ──────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(l => {
    l.style.color = l.getAttribute('href') === '#' + current
      ? 'var(--white)' : '';
  });
});
