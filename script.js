(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const savedTheme = localStorage.getItem('portfolio_theme') || 'light';

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    themeIcon.textContent = t === 'dark' ? '☀' : '☾';
    localStorage.setItem('portfolio_theme', t);
  }
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // Project category filter
  const pills = document.querySelectorAll('.filter-pills .pill');
  const cards = document.querySelectorAll('.cards-grid .card');
  pills.forEach((btn) => {
    btn.addEventListener('click', () => {
      pills.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(/\s+/);
        card.hidden = filter !== 'all' && !cats.includes(filter);
      });
    });
  });

  // Gallery Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.shot-card').forEach((fig) => {
    fig.addEventListener('click', () => {
      const img = fig.querySelector('img');
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxCaption.textContent = fig.dataset.caption || '';
      lightbox.hidden = false;
    });
  });

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // Copy email helper
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'meeraji4u@icloud.com';
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = orig; }, 1800);
      } catch {
        alert('Email: ' + email);
      }
    });
  }

  const yr = document.getElementById('yearNow');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
