/**
 * LabSphere Blog Listing Controller
 * Handles dynamic article rendering, category filtering, live search, and newsletter validation.
 */
(function () {
  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function initBlogListing() {
    const data = window.LabSphereBlogData;
    const grid = document.getElementById('lsbArticlesGrid');
    const noResults = document.getElementById('lsbNoResults');
    const searchInput = document.getElementById('lsbSearchInput');
    const catButtons = document.querySelectorAll('[data-lsb-cat]');
    if (!data || !grid) return;

    // Exclude the featured article from the 8-article main grid so it stays clean
    const articles = Object.values(data).filter((item) => !item.featured);
    let activeCategory = 'All Articles';
    let searchQuery = '';

    function renderGrid() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = articles.filter((art) => {
        const matchesCat = activeCategory === 'All Articles' || art.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = [
          art.title,
          art.category,
          art.excerpt,
          ...(art.keywords || [])
        ].join(' ').toLowerCase();
        return haystack.includes(q);
      });

      clearEl(grid);

      if (!filtered.length) {
        if (noResults) noResults.classList.remove('d-none');
        return;
      }

      if (noResults) noResults.classList.add('d-none');

      filtered.forEach((art) => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';

        const card = document.createElement('article');
        card.className = 'lsb-card';
        card.addEventListener('click', (e) => {
          if (e.target.closest('a')) return;
          window.location.href = `blog-details.html?id=${encodeURIComponent(art.id)}`;
        });

        const thumb = document.createElement('div');
        thumb.className = 'lsb-card-thumb';
        const img = document.createElement('img');
        img.src = art.thumbnail;
        img.alt = art.title;
        thumb.appendChild(img);

        const body = document.createElement('div');
        body.className = 'lsb-card-body';

        const meta = document.createElement('div');
        meta.className = 'lsb-card-meta';
        const tag = document.createElement('span');
        tag.className = 'ls-category-tag mb-0';
        tag.textContent = art.category;
        const readTime = document.createElement('span');
        readTime.className = 'lsb-read-time';
        readTime.textContent = art.readingTime;
        meta.append(tag, readTime);

        const h3 = document.createElement('h3');
        h3.className = 'h5 mb-2';
        h3.textContent = art.title;

        const p = document.createElement('p');
        p.textContent = art.excerpt;

        const link = document.createElement('a');
        link.href = `blog-details.html?id=${encodeURIComponent(art.id)}`;
        link.className = 'ls-service-link';
        link.textContent = 'Read Article →';

        body.append(meta, h3, p, link);
        card.append(thumb, body);
        col.appendChild(card);
        grid.appendChild(col);
      });
    }

    function setCategory(cat) {
      activeCategory = cat;
      catButtons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.lsbCat === cat));
      renderGrid();
    }

    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => setCategory(btn.dataset.lsbCat));
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGrid();
      });
    }

    // Spotlight topic cards filter and scroll to articles
    document.querySelectorAll('[data-lsb-spotlight-cat]').forEach((spot) => {
      spot.addEventListener('click', () => {
        setCategory(spot.dataset.lsbSpotlightCat);
        const target = document.getElementById('latest-articles');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    const resetBtn = document.getElementById('lsbResetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        searchQuery = '';
        setCategory('All Articles');
      });
    }

    renderGrid();
  }

  function initBlogNewsletter() {
    const form = document.getElementById('lsbNewsletterForm');
    const emailInput = document.getElementById('lsbNewsletterEmail');
    const feedback = document.getElementById('lsbNewsletterFeedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = '#FF8A8A';
        return;
      }
      feedback.textContent = 'Thank you. Your email has been validated for LabSphere journal updates.';
      feedback.style.color = '#45B8B0';
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initBlogListing();
    initBlogNewsletter();
  });
})();
