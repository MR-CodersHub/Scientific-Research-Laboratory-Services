/**
 * LabSphere Reusable Navbar Component
 * Dynamically injects the fixed-top navigation bar and mobile slide-out menu.
 * Supports active-page highlighting across Home 1, Home 2, About, Service, Equipments, Blog, Contact.
 */
(function () {
  const NAV_LINKS = [
    { id: 'home1', label: 'Home 1', href: 'index.html' },
    { id: 'home2', label: 'Home 2', href: 'home2.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'service', label: 'Service', href: 'service.html' },
    { id: 'equipments', label: 'Equipments', href: 'equipments.html' },
    { id: 'blog', label: 'Blog', href: 'blog.html' },
    { id: 'contact', label: 'Contact', href: 'contact.html' }
  ];

  function getLogoSVG() {
    return `
      <svg class="ls-brand-logo" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="2" width="40" height="40" rx="12" fill="url(#lsLogoBg)" fill-opacity="0.16" stroke="url(#lsLogoStroke)" stroke-width="1.5"/>
        <!-- Molecular Orbit -->
        <circle cx="22" cy="22" r="14" stroke="#45B8B0" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
        <!-- Erlenmeyer Flask -->
        <path d="M18.5 11H25.5M20 11V16.5L14.8 26.2C14.1 27.5 15 29 16.5 29H27.5C29 29 29.9 27.5 29.2 26.2L24 16.5V11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M16.5 25.5H27.5" stroke="#45B8B0" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Molecular Nodes -->
        <circle cx="33" cy="14" r="2.2" fill="#45B8B0"/>
        <circle cx="11" cy="28" r="2" fill="#087F8C"/>
        <defs>
          <linearGradient id="lsLogoBg" x1="2" y1="2" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop stop-color="#087F8C"/>
            <stop offset="1" stop-color="#45B8B0"/>
          </linearGradient>
          <linearGradient id="lsLogoStroke" x1="2" y1="2" x2="42" y2="42" gradientUnits="userSpaceOnUse">
            <stop stop-color="#45B8B0"/>
            <stop offset="1" stop-color="#087F8C"/>
          </linearGradient>
        </defs>
      </svg>
    `;
  }

  function renderNavbar() {
    const mount = document.getElementById('ls-navbar-mount');
    if (!mount) return;

    const activePage = mount.dataset.activePage || 'home1';

    const desktopLinks = NAV_LINKS.map((item) => {
      const activeClass = item.id === activePage ? 'is-active' : '';
      return `<li><a class="ls-nav-link ${activeClass}" href="${item.href}">${item.label}</a></li>`;
    }).join('');

    const mobileLinks = NAV_LINKS.map((item) => {
      const activeClass = item.id === activePage ? 'is-active' : '';
      return `
        <a class="ls-mobile-nav-link ${activeClass}" href="${item.href}">
          <span>${item.label}</span>
          <svg class="ls-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </a>
      `;
    }).join('');

    mount.innerHTML = `
      <header class="ls-navbar" id="lsNavbar">
        <div class="container">
          <div class="d-flex align-items-center justify-content-between gap-3">
            <!-- Left: Brand Logo -->
            <a href="index.html" class="ls-brand" aria-label="LabSphere Home">
              ${getLogoSVG()}
              <span>Lab<span class="ls-brand-accent">Sphere</span></span>
            </a>

            <!-- Center: Navigation Links -->
            <nav class="ls-desktop-nav" aria-label="Primary Navigation">
              <ul class="ls-nav-list">
                ${desktopLinks}
              </ul>
            </nav>

            <!-- Right: Controls -->
            <div class="ls-nav-controls">
              <button type="button" class="ls-icon-btn" data-ls-dir-toggle aria-label="Toggle RTL or LTR">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M4 7h16M4 12h10M4 17h16"/>
                </svg>
                <span class="ls-dir-label">RTL</span>
              </button>

              <button type="button" class="ls-icon-btn" data-ls-theme-toggle aria-label="Toggle Dark or Light Mode">
                <svg class="ls-icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
                <svg class="ls-icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:none;" aria-hidden="true">
                  <circle cx="12" cy="12" r="5"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              </button>

              <button type="button" class="ls-btn ls-btn-primary ls-nav-cta ls-desktop-cta" data-ls-open-testing>
                Testing Request
              </button>

              <button type="button" class="ls-mobile-toggle" data-bs-toggle="offcanvas" data-bs-target="#lsMobileMenu" aria-controls="lsMobileMenu" aria-label="Open Navigation Menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 6h18M3 12h18M3 18h18"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Mobile Slide-Out Navigation -->
      <div class="offcanvas offcanvas-end ls-offcanvas" tabindex="-1" id="lsMobileMenu" aria-labelledby="lsMobileMenuLabel">
        <div class="offcanvas-header">
          <div class="d-flex align-items-center gap-2" id="lsMobileMenuLabel">
            ${getLogoSVG()}
            <span class="fw-bold fs-5" style="font-family:var(--font-heading);">Lab<span style="color:var(--ls-teal);">Sphere</span></span>
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body d-flex flex-column justify-content-between p-4">
          <nav aria-label="Mobile Navigation">
            ${mobileLinks}
          </nav>

          <div class="pt-4 border-top" style="border-color: var(--border-subtle) !important;">
            <div class="d-flex gap-2 mb-3">
              <button type="button" class="ls-icon-btn flex-fill" data-ls-dir-toggle>
                <span class="ls-dir-label">RTL</span>
              </button>
              <button type="button" class="ls-icon-btn flex-fill" data-ls-theme-toggle>
                <span class="ls-theme-label">Dark</span>
              </button>
            </div>
            <button type="button" class="ls-btn ls-btn-primary w-100" data-ls-open-testing data-bs-dismiss="offcanvas">
              Submit Testing Request
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function ensureFavicon() {
    if (!document.querySelector('link[rel="icon"]')) {
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      link.href = 'assets/icons/favicon.svg';
      document.head.appendChild(link);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureFavicon();
    renderNavbar();
    if (window.LabSphereTheme) window.LabSphereTheme.init();
    if (window.LabSphereDirection) window.LabSphereDirection.init();
    if (window.LabSphereTestingRequest) window.LabSphereTestingRequest.init();
  });
})();
