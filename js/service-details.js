/**
 * LabSphere Dynamic Service Details Renderer
 * Reads ?id= from URL, loads service from LabSphereServiceData, and populates DOM safely.
 */
(function () {
  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function createSvgCheck() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '14');
    svg.setAttribute('height', '14');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.4');
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', '20 6 9 17 4 12');
    svg.appendChild(poly);
    return svg;
  }

  function renderServiceDetails() {
    const data = window.LabSphereServiceData;
    const params = new URLSearchParams(window.location.search);
    const serviceId = params.get('id');
    const service = data && serviceId ? data[serviceId] : null;

    const mainContent = document.getElementById('sdContent');
    const notFound = document.getElementById('sdNotFound');

    if (!service) {
      document.title = 'Service Not Found | LabSphere';
      if (mainContent) mainContent.classList.add('d-none');
      if (notFound) notFound.classList.remove('d-none');
      return;
    }

    document.title = `${service.title} | LabSphere Laboratory Services`;

    // Section 1: Hero
    document.getElementById('sdBreadcrumbCurrent').textContent = service.title;
    document.getElementById('sdCategoryLabel').textContent = service.categoryLabel;
    document.getElementById('sdTitle').textContent = service.title;
    document.getElementById('sdSubtitle').textContent = service.subtitle;
    const heroImg = document.getElementById('sdHeroImage');
    heroImg.src = service.heroImage;
    heroImg.alt = `${service.title} at LabSphere`;

    // Section 2: Overview
    document.getElementById('sdOverviewHeading').textContent = service.overviewHeading;
    document.getElementById('sdOverviewText').textContent = service.overview;
    const overviewImg = document.getElementById('sdOverviewImage');
    overviewImg.src = service.overviewImage;
    overviewImg.alt = `${service.title} laboratory overview`;

    // Section 3: Importance
    const impGrid = document.getElementById('sdImportanceGrid');
    clearEl(impGrid);
    service.importance.forEach((item) => {
      const col = document.createElement('div');
      col.className = 'col-lg-4 col-md-6';
      const card = document.createElement('div');
      card.className = 'lsd-imp-card';

      const line = document.createElement('div');
      line.className = 'lsd-imp-line';
      const h3 = document.createElement('h3');
      h3.className = 'h5 mb-2';
      h3.textContent = item.title;
      const p = document.createElement('p');
      p.className = 'small text-secondary mb-0';
      p.textContent = item.description;

      card.append(line, h3, p);
      col.appendChild(card);
      impGrid.appendChild(col);
    });

    // Section 4: Applications
    document.getElementById('sdAppsHeading').textContent = `${service.title} Applications & Focus Areas`;
    const appsGrid = document.getElementById('sdApplicationsGrid');
    clearEl(appsGrid);
    service.applications.forEach((app) => {
      const col = document.createElement('div');
      col.className = 'col-md-6';
      const card = document.createElement('div');
      card.className = 'lsd-app-card';
      const h3 = document.createElement('h3');
      h3.className = 'h5 mb-2';
      h3.textContent = app.title;
      const p = document.createElement('p');
      p.className = 'small text-secondary mb-0';
      p.textContent = app.description;

      card.append(h3, p);
      col.appendChild(card);
      appsGrid.appendChild(col);
    });

    // Section 5: Testing Approach
    const procGrid = document.getElementById('sdProcessGrid');
    clearEl(procGrid);
    service.process.forEach((step) => {
      const col = document.createElement('div');
      col.className = 'col-lg-3 col-md-6';
      const card = document.createElement('div');
      card.className = 'lsd-process-card';
      const num = document.createElement('span');
      num.className = 'lsd-process-num';
      num.textContent = step.step;
      const h3 = document.createElement('h3');
      h3.className = 'h5 mb-2';
      h3.textContent = step.title;
      const p = document.createElement('p');
      p.textContent = step.description;

      card.append(num, h3, p);
      col.appendChild(card);
      procGrid.appendChild(col);
    });

    // Section 6: Benefits
    const benGrid = document.getElementById('sdBenefitsGrid');
    clearEl(benGrid);
    service.benefits.forEach((ben) => {
      const col = document.createElement('div');
      col.className = 'col-md-6';
      const card = document.createElement('div');
      card.className = 'lsd-benefit-card';
      const num = document.createElement('div');
      num.className = 'lsd-benefit-num';
      num.textContent = ben.num;
      const wrap = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.className = 'h5 mb-2';
      h3.textContent = ben.title;
      const p = document.createElement('p');
      p.className = 'small text-secondary mb-0';
      p.textContent = ben.description;

      wrap.append(h3, p);
      card.append(num, wrap);
      col.appendChild(card);
      benGrid.appendChild(col);
    });

    // Section 7: Sample Information
    const sampleList = document.getElementById('sdSampleList');
    clearEl(sampleList);
    service.sampleInformation.forEach((reqText) => {
      const li = document.createElement('li');
      li.className = 'lsd-sample-item';
      const dot = document.createElement('span');
      dot.className = 'lsd-sample-dot';
      dot.appendChild(createSvgCheck());
      const span = document.createElement('span');
      span.textContent = reqText;

      li.append(dot, span);
      sampleList.appendChild(li);
    });

    // Section 8: FAQs
    const faqAcc = document.getElementById('sdFaqAccordion');
    clearEl(faqAcc);
    service.faqs.forEach((faq, idx) => {
      const item = document.createElement('div');
      item.className = 'accordion-item';

      const h3 = document.createElement('h3');
      h3.className = 'accordion-header';

      const btn = document.createElement('button');
      btn.className = idx === 0 ? 'accordion-button' : 'accordion-button collapsed';
      btn.type = 'button';
      btn.setAttribute('data-bs-toggle', 'collapse');
      btn.setAttribute('data-bs-target', `#sdFaq${idx}`);
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      btn.textContent = faq.q;
      h3.appendChild(btn);

      const collapse = document.createElement('div');
      collapse.id = `sdFaq${idx}`;
      collapse.className = idx === 0 ? 'accordion-collapse collapse show' : 'accordion-collapse collapse';
      collapse.setAttribute('data-bs-parent', '#sdFaqAccordion');

      const body = document.createElement('div');
      body.className = 'accordion-body';
      body.textContent = faq.a;
      collapse.appendChild(body);

      item.append(h3, collapse);
      faqAcc.appendChild(item);
    });

    // Section 9: Related Services
    const relGrid = document.getElementById('sdRelatedGrid');
    clearEl(relGrid);
    service.relatedIds.forEach((relId) => {
      const rel = data[relId];
      if (!rel) return;

      const col = document.createElement('div');
      col.className = 'col-lg-4 col-md-6';

      const card = document.createElement('article');
      card.className = 'lss-card';
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        window.location.href = `service-details.html?id=${encodeURIComponent(rel.id)}`;
      });

      const media = document.createElement('div');
      media.className = 'lss-card-media';
      const img = document.createElement('img');
      img.src = rel.heroImage;
      img.alt = rel.title;
      const num = document.createElement('span');
      num.className = 'lss-card-num';
      num.textContent = rel.number;
      media.append(img, num);

      const body = document.createElement('div');
      body.className = 'lss-card-body';
      const tag = document.createElement('span');
      tag.className = 'ls-category-tag';
      tag.textContent = rel.categoryLabel;
      const tagWrap = document.createElement('div');
      tagWrap.appendChild(tag);

      const h3 = document.createElement('h3');
      h3.className = 'h5 mb-2';
      h3.textContent = rel.title;

      const p = document.createElement('p');
      p.textContent = rel.shortDescription;

      const link = document.createElement('a');
      link.href = `service-details.html?id=${encodeURIComponent(rel.id)}`;
      link.className = 'ls-service-link';
      link.textContent = 'View Service →';

      body.append(tagWrap, h3, p, link);
      card.append(media, body);
      col.appendChild(card);
      relGrid.appendChild(col);
    });

    // Preselect current service category when opening Testing Request modal
    document.querySelectorAll('[data-ls-open-testing]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => {
          const select = document.getElementById('trCategory');
          if (select) select.value = service.id;
        }, 60);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', renderServiceDetails);
})();
