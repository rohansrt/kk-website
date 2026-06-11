/* In-page tab switcher */
(function() {
  document.querySelectorAll('.page-tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var target = btn.dataset.panel;
      document.querySelectorAll('.page-tab-btn').forEach(function(b) { b.classList.remove('active'); });
      document.querySelectorAll('.page-panel').forEach(function(p) { p.classList.remove('active'); });
      btn.classList.add('active');
      var panel = document.getElementById('panel-' + target);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* Professional project card modal wiring */
(function() {
  document.addEventListener('keydown', function(e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.egm-overlay.open');
    if (!open) return;
    closeModal(open);
  });

  function openModal(overlay) {
    var scrollY = window.scrollY;
    overlay.dataset.scrollY = scrollY;
    overlay.classList.add('open');
    document.body.style.position = 'fixed';
    document.body.style.top = '-' + scrollY + 'px';
    document.body.style.width = '100%';
    document.body.style.overflowY = 'scroll';
  }

  function closeModal(overlay) {
    var scrollY = parseInt(overlay.dataset.scrollY || '0', 10);
    overlay.classList.remove('open');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.overflowY = '';
    window.scrollTo(0, scrollY);
  }

  document.querySelectorAll('.eg-card.eg-card--pro').forEach(function(card) {
    var id = card.dataset.id;
    var modal = document.getElementById('modal-' + id);
    if (!modal) return;

    card.querySelector('.eg-strip-details').addEventListener('click', function(e) {
      e.stopPropagation();
      openModal(modal);
    });
    modal.querySelector('.egm-close-btn').addEventListener('click', function() { closeModal(modal); });
    modal.querySelector('.egm-back-btn').addEventListener('click', function() { closeModal(modal); });
    modal.addEventListener('click', function(e) { if (e.target === modal) closeModal(modal); });
  });
})();

/* Minimal scroll-aware nav shadow */
(function() {
  var nav = document.querySelector('nav');
  if (!nav) return;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 8) {
      nav.style.boxShadow = '0 2px 16px rgba(44,74,110,.08)';
    } else {
      nav.style.boxShadow = '';
    }
  }, { passive: true });
})();
