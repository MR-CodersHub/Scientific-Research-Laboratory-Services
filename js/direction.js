/**
 * LabSphere Direction Manager
 * Handles LTR / RTL layout switching across the entire website with persistence.
 */
(function () {
  const STORAGE_KEY = 'labsphere_dir';

  function getPreferredDir() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'rtl' ? 'rtl' : 'ltr';
  }

  function applyDirection(dir) {
    const html = document.documentElement;
    html.setAttribute('dir', dir);
    localStorage.setItem(STORAGE_KEY, dir);
    syncDirectionButtons(dir);
  }

  function syncDirectionButtons(dir) {
    const buttons = document.querySelectorAll('[data-ls-dir-toggle]');
    buttons.forEach((btn) => {
      const label = btn.querySelector('.ls-dir-label');
      const isRtl = dir === 'rtl';
      btn.setAttribute('aria-pressed', String(isRtl));
      btn.setAttribute('title', isRtl ? 'Switch to LTR' : 'Switch to RTL');
      if (label) {
        label.textContent = isRtl ? 'LTR' : 'RTL';
      }
    });
  }

  function toggleDirection() {
    const current = document.documentElement.getAttribute('dir') || 'ltr';
    applyDirection(current === 'rtl' ? 'ltr' : 'rtl');
  }

  applyDirection(getPreferredDir());

  window.LabSphereDirection = {
    init: function () {
      syncDirectionButtons(getPreferredDir());
      document.querySelectorAll('[data-ls-dir-toggle]').forEach((btn) => {
        if (!btn.dataset.bound) {
          btn.addEventListener('click', toggleDirection);
          btn.dataset.bound = 'true';
        }
      });
    },
    toggle: toggleDirection,
    apply: applyDirection
  };
})();
