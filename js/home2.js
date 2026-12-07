/**
 * LabSphere Home 2 Interactive Controller
 * Powers interactive capability hotspots and the 5-step workflow progress bar.
 */
(function () {
  function initCapabilityHotspots() {
    const dots = document.querySelectorAll('[data-ls2-hotspot]');
    const cards = document.querySelectorAll('[data-ls2-cap-card]');
    if (!dots.length || !cards.length) return;

    function activate(id) {
      dots.forEach((d) => d.classList.toggle('is-active', d.dataset.ls2Hotspot === id));
      cards.forEach((c) => c.classList.toggle('is-active', c.dataset.ls2CapCard === id));
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => activate(dot.dataset.ls2Hotspot));
      dot.addEventListener('mouseenter', () => activate(dot.dataset.ls2Hotspot));
    });

    cards.forEach((card) => {
      card.addEventListener('click', () => activate(card.dataset.ls2CapCard));
      card.addEventListener('mouseenter', () => activate(card.dataset.ls2CapCard));
    });
  }

  function initWorkflowSteps() {
    const steps = document.querySelectorAll('[data-ls2-step]');
    const progress = document.getElementById('ls2WorkflowProgress');
    if (!steps.length || !progress) return;

    function setStep(num) {
      const idx = Number(num);
      steps.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.ls2Step) <= idx));
      progress.style.width = `${(idx / steps.length) * 100}%`;
    }

    steps.forEach((step) => {
      step.addEventListener('click', () => setStep(step.dataset.ls2Step));
      step.addEventListener('mouseenter', () => setStep(step.dataset.ls2Step));
    });
  }

  function initOrbitalMethod() {
    const container = document.getElementById('ls2OrbitalFlow');
    if (!container) return;

    const cards = container.querySelectorAll('[data-method-stage]');
    const paths = container.querySelectorAll('[data-flow-path]');
    const nodes = container.querySelectorAll('[data-conn-node]');
    const stepNumEl = document.getElementById('ls2CoreStepNum');
    const stepLabelEl = document.getElementById('ls2CoreStepLabel');
    if (!cards.length) return;

    let current = 1;
    let timer = null;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setStage(stage) {
      const s = String(stage);
      current = Number(s);

      cards.forEach((c) => {
        const match = c.dataset.methodStage === s;
        c.classList.toggle('is-active', match);
        if (match && stepNumEl && stepLabelEl) {
          stepNumEl.textContent = s.padStart(2, '0');
          stepLabelEl.textContent = c.dataset.stageTitle || '';
        }
      });

      paths.forEach((p) => p.classList.toggle('is-active', p.dataset.flowPath === s));
      nodes.forEach((n) => n.classList.toggle('is-active', n.dataset.connNode === s));
    }

    function startCycle() {
      if (prefersReduced || timer) return;
      timer = setInterval(() => {
        const next = current >= 4 ? 1 : current + 1;
        setStage(next);
      }, 4200);
    }

    function stopCycle() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    cards.forEach((card) => {
      const stage = card.dataset.methodStage;
      card.addEventListener('mouseenter', () => {
        stopCycle();
        setStage(stage);
      });
      card.addEventListener('click', () => {
        stopCycle();
        setStage(stage);
      });
      card.addEventListener('focus', () => {
        stopCycle();
        setStage(stage);
      });
    });

    container.addEventListener('mouseleave', startCycle);
    setStage(1);
    startCycle();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initOrbitalMethod();
    initCapabilityHotspots();
    initWorkflowSteps();
  });
})();
