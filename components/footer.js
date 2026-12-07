/**
 * LabSphere Reusable Footer Component
 * Dynamically injects the footer across all pages with newsletter validation.
 */
(function () {
  function renderFooter() {
    const mount = document.getElementById('ls-footer-mount');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="ls-footer">
        <div class="container">
          <div class="row g-4 g-lg-5">
            <!-- Brand & Tagline -->
            <div class="col-lg-4 col-md-6">
              <a href="index.html" class="ls-footer-brand">
                <svg width="34" height="34" viewBox="0 0 44 44" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="40" height="40" rx="12" fill="#087F8C" fill-opacity="0.24" stroke="#45B8B0" stroke-width="1.5"/>
                  <path d="M18.5 11H25.5M20 11V16.5L14.8 26.2C14.1 27.5 15 29 16.5 29H27.5C29 29 29.9 27.5 29.2 26.2L24 16.5V11" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M16.5 25.5H27.5" stroke="#45B8B0" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
                <span>Lab<span style="color:var(--ls-aqua);">Sphere</span></span>
              </a>
              <p class="ls-footer-tagline">
                Advancing scientific understanding through precision, research and laboratory innovation.
              </p>
              <div class="ls-social-row" aria-label="Social Media Links">
                <a href="#linkedin" class="ls-social-link" aria-label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
                <a href="#x" class="ls-social-link" aria-label="X / Twitter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4l16 16M20 4L4 20"/>
                  </svg>
                </a>
                <a href="#research" class="ls-social-link" aria-label="Scientific Network">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                </a>
              </div>
            </div>

            <!-- Column 1: Quick Links -->
            <div class="col-lg-2 col-md-6 col-6">
              <h5 class="ls-footer-heading">Quick Links</h5>
              <ul class="ls-footer-links">
                <li><a href="index.html">Home 1</a></li>
                <li><a href="home2.html">Home 2</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="service.html">Service</a></li>
                <li><a href="equipments.html">Equipments</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>

            <!-- Column 2: Laboratory -->
            <div class="col-lg-2 col-md-6 col-6">
              <h5 class="ls-footer-heading">Laboratory</h5>
              <ul class="ls-footer-links">
                <li><a href="equipments.html">Equipments</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><button type="button" data-ls-open-testing>Testing Request</button></li>
              </ul>
            </div>

            <!-- Column 3 & 4: Contact & Newsletter -->
            <div class="col-lg-4 col-md-6">
              <h5 class="ls-footer-heading">Contact &amp; Updates</h5>
              <div class="mb-3">
                <div class="ls-footer-contact-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <a href="mailto:research@labsphere-sci.com">research@labsphere-sci.com</a>
                </div>
                <div class="ls-footer-contact-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <a href="tel:+16175550194">+1 (617) 555-0194</a>
                </div>
                <div class="ls-footer-contact-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>420 Discovery Way, Suite 300, Cambridge, MA 02142</span>
                </div>
              </div>

              <h6 class="ls-footer-heading mb-2" style="font-size:0.86rem;">Scientific Newsletter</h6>
              <form class="ls-newsletter-form" id="lsNewsletterForm" novalidate>
                <div class="d-flex flex-column flex-sm-row gap-2">
                  <input type="email" class="ls-newsletter-input flex-grow-1" id="lsNewsletterEmail" placeholder="Enter your email" aria-label="Newsletter Email" required>
                  <button type="submit" class="ls-btn ls-btn-primary" style="padding:0.7rem 1.35rem;font-size:0.85rem;">Subscribe</button>
                </div>
                <div id="lsNewsletterFeedback" class="small mt-1" aria-live="polite"></div>
              </form>
            </div>
          </div>

          <div class="ls-footer-bottom">
            <p class="mb-0">&copy; <span id="lsCopyrightYear"></span> LabSphere. Advancing Science Through Precision &amp; Innovation.</p>
            <div class="ls-footer-legal">
              <a href="#privacy-policy">Privacy Policy</a>
              <a href="#terms-of-service">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    const yearEl = document.getElementById('lsCopyrightYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const form = document.getElementById('lsNewsletterForm');
    const emailInput = document.getElementById('lsNewsletterEmail');
    const feedback = document.getElementById('lsNewsletterFeedback');

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = emailInput.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!valid) {
          feedback.textContent = 'Please enter a valid email address.';
          feedback.style.color = '#FF8A8A';
          return;
        }

        feedback.textContent = 'Thank you for subscribing to LabSphere scientific updates.';
        feedback.style.color = '#45B8B0';
        form.reset();
      });
    }

    if (window.LabSphereTestingRequest) {
      window.LabSphereTestingRequest.init();
    }
  }

  document.addEventListener('DOMContentLoaded', renderFooter);
})();
