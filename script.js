/* ============================================================
   SKY BLUE CREATIONS — INTERACTIVE SCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-link');

  // 1. Navbar scroll state & active section highlight
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Mobile menu toggle
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Portfolio filtering & Show More
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const INITIAL_LIMIT = 9;
  let showAll = true;
  let activeFilter = 'all';

  const renderPortfolio = () => {
    let visibleCount = 0;
    let totalMatching = 0;

    portfolioItems.forEach((item) => {
      const cat = item.dataset.cat;
      const matches = activeFilter === 'all' ? cat !== 'reel' : cat === activeFilter;

      if (!matches) {
        item.classList.add('is-hidden');
        return;
      }

      totalMatching += 1;
      if (!showAll && visibleCount >= INITIAL_LIMIT) {
        item.classList.add('is-hidden');
      } else {
        item.classList.remove('is-hidden');
        visibleCount += 1;
      }
    });

    if (loadMoreBtn) {
      loadMoreBtn.style.display = 'none';
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.dataset.filter || 'all';
      showAll = false;
      renderPortfolio();
    });
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      showAll = !showAll;
      renderPortfolio();
    });
  }

  renderPortfolio();

  // 4. Portfolio Lightbox
  const lightbox = document.getElementById('portfolioLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentIndex = 0;

  const getVisibleItems = () => portfolioItems.filter((item) => !item.classList.contains('is-hidden'));

  const openLightbox = (index) => {
    const visible = getVisibleItems();
    if (!visible.length) return;

    currentIndex = (index + visible.length) % visible.length;
    const item = visible[currentIndex];
    const src = item.dataset.src || '';
    const cat = item.dataset.cat || 'project';
    const lowerSrc = src.toLowerCase();
    const isVideo = lowerSrc.endsWith('.mp4') || lowerSrc.endsWith('.webm') || lowerSrc.endsWith('.mov');

    if (isVideo) {
      lightboxImg.style.display = 'none';
      lightboxVideo.style.display = 'block';
      lightboxVideo.src = src;
      lightboxVideo.play().catch(() => {});
    } else {
      lightboxVideo.pause();
      lightboxVideo.style.display = 'none';
      lightboxImg.style.display = 'block';
      lightboxImg.src = src;
    }

    lightboxTag.textContent = cat.toUpperCase();
    lightboxTitle.textContent = `Project #${currentIndex + 1}`;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxVideo.pause();
    lightboxVideo.src = '';
    document.body.style.overflow = '';
  };

  portfolioItems.forEach((item) => {
    item.addEventListener('click', () => {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => openLightbox(currentIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => openLightbox(currentIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
  });
});
