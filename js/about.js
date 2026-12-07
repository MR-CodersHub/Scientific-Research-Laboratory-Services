/**
 * LabSphere About Page Interactive Controller
 * Powers Core Values highlighting and Scientific Expertise interactive nodes.
 */
(function () {
  function initSelectableGroup(selector) {
    const items = document.querySelectorAll(selector);
    if (!items.length) return;

    items.forEach((item) => {
      const activate = () => {
        items.forEach((el) => el.classList.remove('is-active'));
        item.classList.add('is-active');
      };
      item.addEventListener('mouseenter', activate);
      item.addEventListener('click', activate);
      item.addEventListener('focus', activate);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSelectableGroup('[data-lsa-value]');
    initSelectableGroup('[data-lsa-expertise]');
  });
})();
