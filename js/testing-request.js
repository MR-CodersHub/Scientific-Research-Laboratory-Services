/**
 * LabSphere Reusable Testing Request Modal & Form Handler
 * Can be triggered from Navbar, Hero, CTA Banner, or Footer across any page.
 */
(function () {
  const MODAL_ID = 'lsTestingRequestModal';

  function injectModal() {
    if (document.getElementById(MODAL_ID)) return;

    const modalHTML = `
      <div class="modal fade" id="${MODAL_ID}" tabindex="-1" aria-labelledby="lsTestingModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content ls-modal-content">
            <div class="modal-header ls-modal-header">
              <div>
                <span class="ls-eyebrow mb-1" style="font-size:0.7rem;">Laboratory Intake</span>
                <h5 class="modal-title fw-bold mb-0" id="lsTestingModalLabel">Submit Testing Request</h5>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4">
              <div id="lsTestingFeedback" class="alert d-none mb-4" role="alert"></div>
              <form id="lsTestingRequestForm" novalidate>
                <div class="row g-3">
                  <div class="col-md-6">
                    <label for="trFullName" class="ls-form-label">Full Name *</label>
                    <input type="text" class="form-control ls-form-control" id="trFullName" name="fullName" placeholder="Dr. Alex Morgan" required minlength="2">
                    <div class="invalid-feedback">Please enter your full name (at least 2 characters).</div>
                  </div>
                  <div class="col-md-6">
                    <label for="trEmail" class="ls-form-label">Email Address *</label>
                    <input type="email" class="form-control ls-form-control" id="trEmail" name="email" placeholder="alex.morgan@organization.org" required>
                    <div class="invalid-feedback">Please enter a valid email address.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="trPhone" class="ls-form-label">Phone Number *</label>
                    <input type="tel" class="form-control ls-form-control" id="trPhone" name="phone" placeholder="+1 (555) 000-0000" required pattern="^[0-9+()\\s-]{7,20}$">
                    <div class="invalid-feedback">Please enter a valid phone number.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="trOrg" class="ls-form-label">Organization / Institution *</label>
                    <input type="text" class="form-control ls-form-control" id="trOrg" name="organization" placeholder="Research Institute or Company" required>
                    <div class="invalid-feedback">Please enter your organization or institution name.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="trCategory" class="ls-form-label">Testing Category *</label>
                    <select class="form-select ls-form-select" id="trCategory" name="testingCategory" required>
                      <option value="" selected disabled>Select testing category...</option>
                      <option value="chemical-analysis">Chemical Analysis</option>
                      <option value="material-testing">Material Testing</option>
                      <option value="environmental-testing">Environmental Testing</option>
                      <option value="sample-analysis">Sample Analysis</option>
                      <option value="custom-research">Custom Research Investigation</option>
                    </select>
                    <div class="invalid-feedback">Please select a testing category.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="trSampleName" class="ls-form-label">Sample Name / Identifier *</label>
                    <input type="text" class="form-control ls-form-control" id="trSampleName" name="sampleName" placeholder="e.g., Polymer Composite Batch A" required>
                    <div class="invalid-feedback">Please provide a sample name or identifier.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="trSampleCount" class="ls-form-label">Number of Samples *</label>
                    <input type="number" class="form-control ls-form-control" id="trSampleCount" name="sampleCount" min="1" max="500" value="1" required>
                    <div class="invalid-feedback">Please enter a valid number of samples (1–500).</div>
                  </div>
                  <div class="col-md-6">
                    <label for="trPreferredDate" class="ls-form-label">Preferred Testing Date *</label>
                    <input type="date" class="form-control ls-form-control" id="trPreferredDate" name="preferredDate" required>
                    <div class="invalid-feedback">Please choose a valid preferred testing date (today or later).</div>
                  </div>
                  <div class="col-12">
                    <label for="trRequirements" class="ls-form-label">Testing Requirements *</label>
                    <textarea class="form-control ls-form-control" id="trRequirements" name="requirements" rows="3" placeholder="Describe the analytical methods, parameters, or evaluation criteria needed..." required minlength="10"></textarea>
                    <div class="invalid-feedback">Please describe your testing requirements (at least 10 characters).</div>
                  </div>
                  <div class="col-12">
                    <label for="trAdditional" class="ls-form-label">Additional Information</label>
                    <textarea class="form-control ls-form-control" id="trAdditional" name="additionalInfo" rows="2" placeholder="Optional handling notes, storage conditions, or reference context..."></textarea>
                  </div>
                  <div class="col-12">
                    <label for="trAttachment" class="ls-form-label">Sample / Document Attachment</label>
                    <input type="file" class="form-control ls-form-control" id="trAttachment" name="attachment" accept=".pdf,.doc,.docx,.csv,.xlsx,.png,.jpg,.jpeg">
                    <small class="text-secondary d-block mt-1">Accepted formats: PDF, DOC, DOCX, CSV, XLSX, PNG, JPG (Max 10 MB).</small>
                    <div class="invalid-feedback" id="trAttachmentError">File exceeds 10 MB limit or unsupported format.</div>
                  </div>
                </div>
                <div class="d-flex flex-wrap justify-content-end gap-2 mt-4 pt-3 border-top" style="border-color: var(--border-subtle) !important;">
                  <button type="button" class="ls-btn ls-btn-outline-teal" data-bs-dismiss="modal">Cancel</button>
                  <button type="submit" class="ls-btn ls-btn-primary">
                    <span>Submit Request</span>
                    <svg class="ls-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const dateInput = document.getElementById('trPreferredDate');
    if (dateInput) {
      dateInput.min = new Date().toISOString().split('T')[0];
    }

    const form = document.getElementById('lsTestingRequestForm');
    const attachmentInput = document.getElementById('trAttachment');

    attachmentInput.addEventListener('change', function () {
      const file = this.files[0];
      if (file && file.size > 10 * 1024 * 1024) {
        this.setCustomValidity('File size exceeds 10 MB.');
        this.classList.add('is-invalid');
      } else {
        this.setCustomValidity('');
        this.classList.remove('is-invalid');
      }
    });

    form.addEventListener('submit', handleFormSubmit);
  }

  /**
   * Clean frontend submission handler ready for future API integration.
   * @param {Object} payload
   */
  async function submitTestingRequest(payload) {
    // Future API integration point:
    // return fetch('/api/testing-requests', { method: 'POST', body: formData });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ok: true,
          referenceId: 'LS-' + Math.floor(100000 + Math.random() * 900000),
          receivedAt: new Date().toISOString(),
          payload
        });
      }, 300);
    });
  }

  async function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = document.getElementById('lsTestingFeedback');

    feedback.classList.add('d-none');
    feedback.classList.remove('alert-success', 'alert-danger');

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const formData = new FormData(form);
    const payload = {
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      organization: formData.get('organization'),
      testingCategory: formData.get('testingCategory'),
      sampleName: formData.get('sampleName'),
      sampleCount: Number(formData.get('sampleCount')),
      preferredDate: formData.get('preferredDate'),
      requirements: formData.get('requirements'),
      additionalInfo: formData.get('additionalInfo'),
      attachmentName: formData.get('attachment')?.name || null
    };

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    try {
      const result = await submitTestingRequest(payload);
      if (result.ok) {
        feedback.className = 'alert alert-success mb-4';
        feedback.innerHTML = `<strong>Request Received (${result.referenceId}):</strong> Thank you, ${payload.fullName}. Your testing enquiry has been recorded for laboratory review.`;
        feedback.classList.remove('d-none');
        form.reset();
        form.classList.remove('was-validated');
      }
    } catch (err) {
      feedback.className = 'alert alert-danger mb-4';
      feedback.textContent = 'Unable to process your request right now. Please review your entries and try again.';
      feedback.classList.remove('d-none');
    } finally {
      submitBtn.disabled = false;
    }
  }

  function openModal() {
    injectModal();
    const modalEl = document.getElementById(MODAL_ID);
    if (window.bootstrap && modalEl) {
      const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.show();
    }
  }

  window.LabSphereTestingRequest = {
    init: function () {
      injectModal();
      document.querySelectorAll('[data-ls-open-testing]').forEach((trigger) => {
        if (!trigger.dataset.bound) {
          trigger.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
          });
          trigger.dataset.bound = 'true';
        }
      });
    },
    open: openModal
  };
})();
