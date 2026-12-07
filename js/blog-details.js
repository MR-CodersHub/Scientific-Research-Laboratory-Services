/**
 * LabSphere Dynamic Blog Details Renderer
 * Reads ?id= from URL, loads article from LabSphereBlogData, generates TOC, FAQs, Share, and Related Articles.
 */
(function () {
  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function renderArticle() {
    const data = window.LabSphereBlogData;
    const params = new URLSearchParams(window.location.search);
    const blogId = params.get('id');
    const article = data && blogId ? data[blogId] : null;

    const contentEl = document.getElementById('bdContent');
    const notFoundEl = document.getElementById('bdNotFound');

    if (!article) {
      document.title = 'Article Not Found | LabSphere Journal';
      if (contentEl) contentEl.classList.add('d-none');
      if (notFoundEl) notFoundEl.classList.remove('d-none');
      return;
    }

    document.title = `${article.title} | LabSphere Journal`;

    // Hero
    document.getElementById('bdBreadcrumbCurrent').textContent = article.title;
    document.getElementById('bdCategory').textContent = article.category;
    document.getElementById('bdTitle').textContent = article.title;
    document.getElementById('bdExcerpt').textContent = article.excerpt;
    document.getElementById('bdAuthor').textContent = article.author;
    document.getElementById('bdReadingTime').textContent = article.readingTime;

    const dateEl = document.getElementById('bdPublishedDate');
    if (article.publishedDate && dateEl) {
      dateEl.textContent = article.publishedDate;
      dateEl.classList.remove('d-none');
    }

    // Cover Image
    const coverImg = document.getElementById('bdCoverImage');
    coverImg.src = article.heroImage;
    coverImg.alt = article.title;

    // Introduction & Sections
    document.getElementById('bdIntro').textContent = article.introduction;
    const sectionsWrap = document.getElementById('bdSectionsWrap');
    const tocList = document.getElementById('bdTocList');
    clearEl(sectionsWrap);
    clearEl(tocList);

    article.sections.forEach((sec, idx) => {
      const block = document.createElement('section');
      block.className = 'lsbd-section-block';
      block.id = sec.id;

      const h2 = document.createElement('h2');
      h2.textContent = sec.heading;
      block.appendChild(h2);

      sec.paragraphs.forEach((pText) => {
        const p = document.createElement('p');
        p.textContent = pText;
        block.appendChild(p);
      });

      if (sec.bullets && sec.bullets.length) {
        const ul = document.createElement('ul');
        ul.className = 'lsbd-bullet-list';
        sec.bullets.forEach((bText) => {
          const li = document.createElement('li');
          li.textContent = bText;
          ul.appendChild(li);
        });
        block.appendChild(ul);
      }

      sectionsWrap.appendChild(block);

      // TOC Entry
      const tocLi = document.createElement('li');
      const tocA = document.createElement('a');
      tocA.className = idx === 0 ? 'lsbd-toc-link is-active' : 'lsbd-toc-link';
      tocA.href = `#${sec.id}`;
      tocA.textContent = sec.heading;
      tocA.addEventListener('click', (e) => {
        e.preventDefault();
        tocList.querySelectorAll('.lsbd-toc-link').forEach((l) => l.classList.remove('is-active'));
        tocA.classList.add('is-active');
        block.scrollIntoView({ behavior: 'smooth' });
      });
      tocLi.appendChild(tocA);
      tocList.appendChild(tocLi);
    });

    // Conclusion
    document.getElementById('bdConclusion').textContent = article.conclusion;

    // Key Takeaways (Main section + Sidebar summary)
    const takeawaysGrid = document.getElementById('bdTakeawaysGrid');
    const sidebarTakeaways = document.getElementById('bdSidebarTakeaways');
    clearEl(takeawaysGrid);
    clearEl(sidebarTakeaways);

    article.keyTakeaways.forEach((text, i) => {
      const col = document.createElement('div');
      col.className = 'col-12';
      const item = document.createElement('div');
      item.className = 'lsbd-takeaway-item';
      const num = document.createElement('span');
      num.className = 'lsbd-takeaway-num';
      num.textContent = String(i + 1).padStart(2, '0');
      const p = document.createElement('p');
      p.className = 'mb-0';
      p.textContent = text;
      item.append(num, p);
      col.appendChild(item);
      takeawaysGrid.appendChild(col);

      const li = document.createElement('li');
      li.className = 'small text-secondary mb-2';
      li.textContent = text;
      sidebarTakeaways.appendChild(li);
    });

    // FAQs
    const faqAcc = document.getElementById('bdFaqAccordion');
    clearEl(faqAcc);
    article.faqs.forEach((faq, idx) => {
      const item = document.createElement('div');
      item.className = 'accordion-item';

      const h3 = document.createElement('h3');
      h3.className = 'accordion-header';

      const btn = document.createElement('button');
      btn.className = idx === 0 ? 'accordion-button' : 'accordion-button collapsed';
      btn.type = 'button';
      btn.setAttribute('data-bs-toggle', 'collapse');
      btn.setAttribute('data-bs-target', `#bdFaq${idx}`);
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');
      btn.textContent = faq.q;
      h3.appendChild(btn);

      const collapse = document.createElement('div');
      collapse.id = `bdFaq${idx}`;
      collapse.className = idx === 0 ? 'accordion-collapse collapse show' : 'accordion-collapse collapse';
      collapse.setAttribute('data-bs-parent', '#bdFaqAccordion');

      const body = document.createElement('div');
      body.className = 'accordion-body';
      body.textContent = faq.a;
      collapse.appendChild(body);

      item.append(h3, collapse);
      faqAcc.appendChild(item);
    });

    // Related Articles
    const relGrid = document.getElementById('bdRelatedGrid');
    clearEl(relGrid);
    article.relatedArticles.forEach((relId) => {
      const rel = data[relId];
      if (!rel || rel.id === article.id) return;

      const col = document.createElement('div');
      col.className = 'col-lg-4 col-md-6';

      const card = document.createElement('article');
      card.className = 'lsb-card';
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        window.location.href = `blog-details.html?id=${encodeURIComponent(rel.id)}`;
      });

      const thumb = document.createElement('div');
      thumb.className = 'lsb-card-thumb';
      const img = document.createElement('img');
      img.src = rel.thumbnail;
      img.alt = rel.title;
      thumb.appendChild(img);

      const body = document.createElement('div');
      body.className = 'lsb-card-body';

      const meta = document.createElement('div');
      meta.className = 'lsb-card-meta';
      const tag = document.createElement('span');
      tag.className = 'ls-category-tag mb-0';
      tag.textContent = rel.category;
      const rt = document.createElement('span');
      rt.className = 'lsb-read-time';
      rt.textContent = rel.readingTime;
      meta.append(tag, rt);

      const h3 = document.createElement('h3');
      h3.className = 'h5 mb-2';
      h3.textContent = rel.title;

      const p = document.createElement('p');
      p.textContent = rel.excerpt;

      const link = document.createElement('a');
      link.href = `blog-details.html?id=${encodeURIComponent(rel.id)}`;
      link.className = 'ls-service-link';
      link.textContent = 'Read Article →';

      body.append(meta, h3, p, link);
      card.append(thumb, body);
      col.appendChild(card);
      relGrid.appendChild(col);
    });

    // Share & Copy Link Controls
    const copyBtn = document.getElementById('bdCopyLink');
    const shareBtn = document.getElementById('bdNativeShare');
    const shareFeedback = document.getElementById('bdShareFeedback');

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          shareFeedback.textContent = 'Article link copied to clipboard.';
        } catch {
          shareFeedback.textContent = 'Copy link from your browser address bar.';
        }
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        if (navigator.share) {
          try {
            await navigator.share({ title: article.title, text: article.excerpt, url: window.location.href });
            shareFeedback.textContent = 'Shared successfully.';
          } catch {
            // User dismissed native share dialog
          }
        } else if (copyBtn) {
          copyBtn.click();
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', renderArticle);
})();
