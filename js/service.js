/**
 * LabSphere Service Listing Page Controller
 * Handles interactive category selector and card navigation.
 */
(function () {
  function initServiceSelector() {
    const data = window.LabSphereServiceData;
    const buttons = document.querySelectorAll('[data-lss-select]');
    if (!data || !buttons.length) return;

    const imgEl = document.getElementById('lssPreviewImg');
    const catEl = document.getElementById('lssPreviewCat');
    const titleEl = document.getElementById('lssPreviewTitle');
    const descEl = document.getElementById('lssPreviewDesc');
    const linkEl = document.getElementById('lssPreviewLink');

    function selectService(id) {
      const svc = data[id];
      if (!svc) return;

      buttons.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.lssSelect === id));

      if (imgEl) {
        imgEl.src = svc.heroImage;
        imgEl.alt = svc.title;
      }
      if (catEl) catEl.textContent = svc.categoryLabel;
      if (titleEl) titleEl.textContent = svc.title;
      if (descEl) descEl.textContent = svc.shortDescription;
      if (linkEl) linkEl.href = `service-details.html?id=${encodeURIComponent(svc.id)}`;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => selectService(btn.dataset.lssSelect));
    });

    selectService('chemical-analysis');
  }

  function initCardClicks() {
    document.querySelectorAll('[data-lss-card-url]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        window.location.href = card.dataset.lssCardUrl;
      });
    });
  }

  function initHeroFallbacks() {
    document.querySelectorAll('#service-hero img[src^="https://"]').forEach((img) => {
      img.addEventListener('error', function () {
        if (this.dataset.fallbackApplied) return;
        this.dataset.fallbackApplied = 'true';
        this.src = 'assets/images/hero-lab.jpg';
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initServiceSelector();
    initCardClicks();
    initHeroFallbacks();
  });
})();
