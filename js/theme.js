/**
 * LabSphere Theme Manager
 * Handles Light / Dark theme switching with localStorage persistence.
 */
(function () {
  const STORAGE_KEY = 'labsphere_theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
    syncThemeButtons(theme);
  }

  function syncThemeButtons(theme) {
    const buttons = document.querySelectorAll('[data-ls-theme-toggle]');
    buttons.forEach((btn) => {
      const sunIcon = btn.querySelector('.ls-icon-sun');
      const moonIcon = btn.querySelector('.ls-icon-moon');
      const label = btn.querySelector('.ls-theme-label');
      const isDark = theme === 'dark';

      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');

      if (sunIcon && moonIcon) {
        sunIcon.style.display = isDark ? 'inline-block' : 'none';
        moonIcon.style.display = isDark ? 'none' : 'inline-block';
      }
      if (label) {
        label.textContent = isDark ? 'Light' : 'Dark';
      }
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  // Apply immediately before paint
  applyTheme(getPreferredTheme());

  window.LabSphereTheme = {
    init: function () {
      syncThemeButtons(getPreferredTheme());
      document.querySelectorAll('[data-ls-theme-toggle]').forEach((btn) => {
        if (!btn.dataset.bound) {
          btn.addEventListener('click', toggleTheme);
          btn.dataset.bound = 'true';
        }
      });
    },
    toggle: toggleTheme,
    apply: applyTheme
  };
})();
