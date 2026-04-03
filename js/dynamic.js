/* ============================================================
   DYNAMIC.JS — Loads portfolio content from the backend API
   ============================================================ */

(async function () {
  // ── Helper: apply tilt effect ─────────────────────────────
  function applyTilt(cards) {
    cards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2);
        const dy = (e.clientY - rect.top  - rect.height / 2) / (rect.height / 2);
        card.style.transform = `perspective(800px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateZ(10px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateZ(0)';
      });
    });
  }

  // ── Helper: trigger reveal animations ─────────────────────
  function revealAll(parent) {
    parent.querySelectorAll('.reveal-up,.reveal-left,.reveal-right').forEach(el => {
      el.classList.add('revealed');
    });
  }

  // ── Helper: re-attach lightbox after gallery renders ──────
  function attachGalleryLightbox() {
    const items = document.querySelectorAll('.gallery-item');
    const lightbox      = document.getElementById('lightbox');
    const lightboxImg   = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev  = document.getElementById('lightboxPrev');
    const lightboxNext  = document.getElementById('lightboxNext');
    if (!lightbox) return;
    let current = 0;

    function open(i) {
      current = i;
      const img = items[i].querySelector('img');
      if (img && img.src) { lightboxImg.src = img.src; lightboxImg.style.display = ''; }
      else lightboxImg.style.display = 'none';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function close() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }

    items.forEach((item, i) => item.addEventListener('click', () => open(i)));
    lightboxClose.addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    lightboxPrev.addEventListener('click', e => { e.stopPropagation(); open((current - 1 + items.length) % items.length); });
    lightboxNext.addEventListener('click', e => { e.stopPropagation(); open((current + 1) % items.length); });
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') lightboxPrev.click();
      if (e.key === 'ArrowRight') lightboxNext.click();
    });
  }

  // ── PROJECTS ──────────────────────────────────────────────
  async function loadProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    try {
      const projects = await fetch('/api/projects').then(r => r.json());
      if (!projects.length) {
        grid.innerHTML = '<p style="color:var(--text-dim);font-size:.9rem;padding:2rem">No projects yet — add some from the admin panel.</p>';
        return;
      }
      grid.innerHTML = projects.map((p, i) => {
        const techArr = p.tech ? p.tech.split(',').map(t => `<span>${t.trim()}</span>`).join('') : '';
        return `
          <div class="project-card tilt-card reveal-up" style="--delay:${i * 0.1}s">
            <div class="project-card-inner">
              <div class="project-tags">
                <span class="tag">${p.tag || 'Project'}</span>
                ${p.featured ? '<span class="tag tag-accent">Featured</span>' : ''}
              </div>
              <h3 class="project-title">${p.title}</h3>
              <p class="project-desc">${p.description || ''}</p>
              ${techArr ? `<div class="project-tech">${techArr}</div>` : ''}
              <a href="${p.link || '#'}" target="_blank" rel="noopener" class="project-link magnetic">View Project →</a>
            </div>
            <div class="project-glow"></div>
          </div>`;
      }).join('');
      revealAll(grid);
      applyTilt(grid.querySelectorAll('.tilt-card'));
    } catch {
      grid.innerHTML = '<p style="color:var(--text-dim);font-size:.85rem;padding:1rem">Could not load projects. Make sure the server is running.</p>';
    }
  }

  // ── RESEARCH ──────────────────────────────────────────────
  async function loadResearch() {
    const list = document.getElementById('researchList');
    if (!list) return;
    try {
      const items = await fetch('/api/research').then(r => r.json());
      if (!items.length) {
        list.innerHTML = '<p style="color:var(--text-dim);font-size:.9rem;padding:2rem 0">No research yet — add from the admin panel.</p>';
        return;
      }
      list.innerHTML = items.map((r, i) => {
        const tagSpans = r.tags ? r.tags.split(',').map(t => `<span>${t.trim()}</span>`).join('') : '';
        return `
          <article class="research-item reveal-up" style="--delay:${i * 0.1}s">
            <div class="research-meta">
              <span class="research-year">${r.year}</span>
              <span class="research-type">${r.type}</span>
            </div>
            <div class="research-body">
              <h3 class="research-title">${r.title}</h3>
              <p class="research-abstract">${r.abstract || ''}</p>
              ${tagSpans ? `<div class="research-tags">${tagSpans}</div>` : ''}
            </div>
            <a href="${r.link || '#'}" target="_blank" rel="noopener" class="research-link magnetic">Read Paper →</a>
          </article>`;
      }).join('');
      revealAll(list);
    } catch {
      list.innerHTML = '<p style="color:var(--text-dim);font-size:.85rem;padding:1rem">Could not load research.</p>';
    }
  }

  // ── BLOG ──────────────────────────────────────────────────
  async function loadBlog() {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;
    try {
      const posts = await fetch('/api/posts').then(r => r.json());
      if (!posts.length) {
        grid.innerHTML = '<p style="grid-column:1/-1;color:var(--text-dim);font-size:.9rem;padding:2rem 0">No blog posts yet — write your first one from the admin panel!</p>';
        return;
      }
      const featured = posts[0];
      const rest = posts.slice(1, 6);
      grid.innerHTML = `
        <article class="blog-card blog-card-featured reveal-up" style="--delay:.05s">
          <div class="blog-card-inner">
            <div class="blog-top">
              <span class="blog-tag blog-tag-accent">Latest</span>
              <span class="blog-date">${featured.date || ''}</span>
            </div>
            <h3 class="blog-title">${featured.title}</h3>
            <p class="blog-excerpt">${featured.excerpt || ''}</p>
            <a href="/blog?id=${featured.id}" class="blog-read magnetic">Read Article →</a>
          </div>
        </article>
        ${rest.map((p, i) => `
          <article class="blog-card reveal-up" style="--delay:${(i + 1) * 0.1}s">
            <div class="blog-card-inner">
              <div class="blog-top">
                <span class="blog-tag">${p.tag || 'Post'}</span>
                <span class="blog-date">${p.date || ''}</span>
              </div>
              <h3 class="blog-title">${p.title}</h3>
              <p class="blog-excerpt">${p.excerpt || ''}</p>
              <a href="/blog?id=${p.id}" class="blog-read magnetic">Read Article →</a>
            </div>
          </article>`).join('')}`;
      revealAll(grid);
    } catch {
      grid.innerHTML = '<p style="grid-column:1/-1;color:var(--text-dim);font-size:.85rem">Could not load posts.</p>';
    }
  }

  // ── GALLERY ───────────────────────────────────────────────
  async function loadGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    try {
      const items = await fetch('/api/gallery').then(r => r.json());
      if (!items.length) {
        grid.innerHTML = '<p style="grid-column:1/-1;color:var(--text-dim);font-size:.9rem;padding:2rem 0">No photos yet — upload from the admin panel.</p>';
        return;
      }
      grid.innerHTML = items.map((g, i) => `
        <div class="gallery-item ${g.size === 'tall' ? 'tall' : g.size === 'wide' ? 'wide' : ''}" data-index="${i}">
          <img src="/uploads/${g.filename}" alt="${g.alt || 'Gallery photo'}" loading="lazy" />
        </div>`).join('');
      attachGalleryLightbox();
    } catch {
      grid.innerHTML = '<p style="grid-column:1/-1;color:var(--text-dim);font-size:.85rem">Could not load gallery.</p>';
    }
  }

  // ── RUN ALL ───────────────────────────────────────────────
  await Promise.all([loadProjects(), loadResearch(), loadBlog(), loadGallery()]);
})();
