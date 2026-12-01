/**
 * Stokes Best Seller Products Showcase Controller
 * Tab-controlled product switching for Shock Absorbers and Air Suspension (Airmatic).
 */
(function () {
  'use strict';

  function initBestSellerShowcase() {
    var split = document.getElementById('bestseller-split');
    if (!split) return;

    var panels = split.querySelectorAll('.bestseller-copy-panel');
    var tabs = Array.prototype.slice.call(split.querySelectorAll('.bestseller-tab'));
    if (!panels.length || !tabs.length) return;

    function setActiveProduct(idx) {
      var safeIdx = idx === 1 ? 1 : 0;
      split.setAttribute('data-active-product', String(safeIdx));
      split.classList.toggle('manual-reveal-1', safeIdx === 1);
      split.classList.toggle('manual-reveal-0', safeIdx === 0);

      panels.forEach(function (panel, i) {
        panel.classList.toggle('is-active', i === safeIdx);
      });
      tabs.forEach(function (tab, i) {
        var isAct = i === safeIdx;
        tab.classList.toggle('is-active', isAct);
        tab.setAttribute('aria-selected', isAct ? 'true' : 'false');
        tab.setAttribute('tabindex', isAct ? '0' : '-1');
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        var targetIdx = parseInt(tab.getAttribute('data-target'), 10) || 0;
        setActiveProduct(targetIdx);
      });

      tab.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var nextIdx = e.key === 'ArrowRight'
            ? (index + 1) % tabs.length
            : (index - 1 + tabs.length) % tabs.length;
          tabs[nextIdx].focus();
          setActiveProduct(nextIdx);
        }
      });
    });

    setActiveProduct(0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBestSellerShowcase);
  } else {
    initBestSellerShowcase();
  }
})();
