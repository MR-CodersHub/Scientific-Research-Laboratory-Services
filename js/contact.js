/**
 * LabSphere Contact Page Configuration & Form Controller
 * Reuses exact contact details established in components/footer.js.
 */
(function () {
  const LABSPHERE_CONTACT_CONFIG = {
    email: 'research@labsphere-sci.com',
    emailHref: 'mailto:research@labsphere-sci.com',
    phoneDisplay: '+1 (617) 555-0194',
    phoneHref: 'tel:+16175550194',
    address: '420 Discovery Way, Suite 300, Cambridge, MA 02142',
    mapEmbedUrl: 'https://maps.google.com/maps?q=420%20Discovery%20Way,%20Suite%20300,%20Cambridge,%20MA%2002142&t=&z=14&ie=UTF8&iwloc=&output=embed',
    mapDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=420+Discovery+Way,+Suite+300,+Cambridge,+MA+02142',
    officeTimings: {
      workingDays: 'Configurable (e.g., Monday – Friday)',
      openingTime: 'Configurable in contact.js',
      closingTime: 'Configurable in contact.js',
      weeklyHolidays: 'Configurable in contact.js'
    }
  };

  function populateContactDetails() {
    document.querySelectorAll('[data-lsc-address]').forEach((el) => {
      el.textContent = LABSPHERE_CONTACT_CONFIG.address;
    });
    document.querySelectorAll('[data-lsc-phone]').forEach((el) => {
      el.textContent = LABSPHERE_CONTACT_CONFIG.phoneDisplay;
    });
    document.querySelectorAll('[data-lsc-phone-href]').forEach((el) => {
      el.href = LABSPHERE_CONTACT_CONFIG.phoneHref;
    });
    document.querySelectorAll('[data-lsc-email]').forEach((el) => {
      el.textContent = LABSPHERE_CONTACT_CONFIG.email;
    });
    document.querySelectorAll('[data-lsc-email-href]').forEach((el) => {
      el.href = LABSPHERE_CONTACT_CONFIG.emailHref;
    });
    document.querySelectorAll('[data-lsc-directions]').forEach((el) => {
      el.href = LABSPHERE_CONTACT_CONFIG.mapDirectionsUrl;
    });

    const mapIframe = document.getElementById('lscMapIframe');
    if (mapIframe) {
      mapIframe.src = LABSPHERE_CONTACT_CONFIG.mapEmbedUrl;
    }

    const tDays = document.getElementById('lscTimingDays');
    const tOpen = document.getElementById('lscTimingOpen');
    const tClose = document.getElementById('lscTimingClose');
    const tHol = document.getElementById('lscTimingHolidays');
    if (tDays) tDays.textContent = LABSPHERE_CONTACT_CONFIG.officeTimings.workingDays;
    if (tOpen) tOpen.textContent = LABSPHERE_CONTACT_CONFIG.officeTimings.openingTime;
    if (tClose) tClose.textContent = LABSPHERE_CONTACT_CONFIG.officeTimings.closingTime;
    if (tHol) tHol.textContent = LABSPHERE_CONTACT_CONFIG.officeTimings.weeklyHolidays;
  }

  function initContactForm() {
    const form = document.getElementById('lscContactForm');
    const feedback = document.getElementById('lscFormFeedback');
    const submitBtn = document.getElementById('lscSubmitBtn');
    if (!form || !feedback || !submitBtn) return;

    let isSubmitting = false;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      feedback.classList.add('d-none');
      feedback.classList.remove('alert-info', 'alert-danger', 'alert-warning');

      const emailInput = document.getElementById('lscEmail');
      const phoneInput = document.getElementById('lscPhone');

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
      emailInput.setCustomValidity(emailValid ? '' : 'Invalid email format.');

      const phoneVal = phoneInput.value.trim();
      const phoneValid = /^[0-9+\s().-]{7,22}$/.test(phoneVal);
      phoneInput.setCustomValidity(phoneValid ? '' : 'Invalid phone number.');

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        feedback.className = 'alert alert-danger mb-4';
        feedback.textContent = 'Please review the highlighted fields and enter valid contact details.';
        feedback.classList.remove('d-none');
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      const originalText = submitBtn.querySelector('span').textContent;
      submitBtn.querySelector('span').textContent = 'Validating...';

      setTimeout(() => {
        feedback.className = 'alert alert-info mb-4';
        feedback.textContent =
          'Your enquiry passed frontend validation and is structured for backend or email service integration. No backend endpoint is currently connected, so your entries remain intact above.';
        feedback.classList.remove('d-none');
        form.classList.remove('was-validated');

        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = originalText;
      }, 350);
    });
  }

  function initImageFallbacks() {
    document.querySelectorAll('img[src^="https://"]').forEach((img) => {
      img.addEventListener('error', function () {
        if (this.dataset.fallbackApplied) return;
        this.dataset.fallbackApplied = 'true';
        this.src = 'assets/images/hero-lab.jpg';
      });
    });
  }

  window.LABSPHERE_CONTACT_CONFIG = LABSPHERE_CONTACT_CONFIG;

  document.addEventListener('DOMContentLoaded', () => {
    populateContactDetails();
    initContactForm();
    initImageFallbacks();
  });
})();
