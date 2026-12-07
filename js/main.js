/**
 * LabSphere Main Controller
 * Handles preloader, navbar scroll transition, scroll reveal, hero parallax,
 * scientific particle canvas, and back-to-top button.
 */
(function () {
  function initLoader() {
    const loader = document.getElementById('lsPageLoader');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('is-hidden'), 180);
    });
  }

  function initNavbarScroll() {
    const onScroll = () => {
      const navbar = document.getElementById('lsNavbar');
      if (!navbar) return;
      if (window.scrollY > 36) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initRevealObserver() {
    const elements = document.querySelectorAll('.ls-reveal');
    if (!elements.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initHeroParallax() {
    const heroBg = document.getElementById('lsHeroParallax');
    if (!heroBg) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          heroBg.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
        }
      },
      { passive: true }
    );
  }

  function initParticles() {
    const canvas = document.getElementById('lsHeroParticles');
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(34, Math.max(16, Math.floor(width / 46)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1.2
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(69, 184, 176, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(69, 184, 176, ${(1 - dist / 135) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  function initBackToTop() {
    const btn = document.getElementById('lsBackToTop');
    if (!btn) return;

    window.addEventListener(
      'scroll',
      () => {
        btn.classList.toggle('is-visible', window.scrollY > 420);
      },
      { passive: true }
    );

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initScientificDecorations() {
    const templates = {
      network: `
        <svg class="science-network" viewBox="0 0 560 320" fill="none" aria-hidden="true">
          <path d="M30 80 L170 40 L310 130 L470 55 L540 165" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 5"/>
          <path d="M170 40 L140 210 L310 130" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4"/>
          <circle cx="30" cy="80" r="4" fill="currentColor"/>
          <circle cx="170" cy="40" r="5" fill="currentColor"/>
          <circle cx="310" cy="130" r="4.5" fill="currentColor"/>
          <circle cx="470" cy="55" r="4.5" fill="currentColor"/>
          <circle cx="140" cy="210" r="4" fill="currentColor"/>
        </svg>
      `,
      orbit: `
        <svg class="molecular-decoration" viewBox="0 0 240 240" fill="none" aria-hidden="true">
          <circle cx="120" cy="120" r="98" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 5"/>
          <circle cx="120" cy="120" r="64" stroke="currentColor" stroke-width="1" opacity="0.7"/>
          <circle cx="120" cy="22" r="5" fill="currentColor"/>
          <circle cx="205" cy="168" r="4.5" fill="currentColor"/>
          <circle cx="35" cy="168" r="4.5" fill="currentColor"/>
        </svg>
        <span class="science-glow" aria-hidden="true"></span>
      `,
      hex: `
        <span class="floating-hexagon" aria-hidden="true"></span>
        <span class="science-glow" aria-hidden="true"></span>
      `,
      nodes: `
        <svg class="connection-path" viewBox="0 0 640 160" fill="none" aria-hidden="true">
          <path d="M20 120 C 180 20, 320 150, 480 60 S 590 120, 620 75" stroke="currentColor" stroke-width="1.3" stroke-dasharray="6 5"/>
          <circle cx="20" cy="120" r="4.5" fill="currentColor"/>
          <circle cx="245" cy="82" r="5" fill="currentColor"/>
          <circle cx="480" cy="60" r="4.5" fill="currentColor"/>
          <circle cx="620" cy="75" r="4" fill="currentColor"/>
        </svg>
      `,
      'cta-net': `
        <span class="science-glow" aria-hidden="true"></span>
        <span class="floating-hexagon" style="top:18%;inset-inline-start:3%;bottom:auto;inset-inline-end:auto;" aria-hidden="true"></span>
      `
    };

    document.querySelectorAll('[data-ls-deco]').forEach((section) => {
      if (section.dataset.decoApplied) return;
      const key = section.dataset.lsDeco;
      const markup = templates[key];
      if (!markup) return;
      section.insertAdjacentHTML('afterbegin', markup);
      section.dataset.decoApplied = 'true';
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbarScroll();
    initRevealObserver();
    initHeroParallax();
    initParticles();
    initBackToTop();
    initScientificDecorations();
  });
})();
