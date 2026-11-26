/* Independent accessibility demo by Team Axio Global.
   This file replaces the store's own scripts, which were removed so the demo cannot send any data to naifcare.com or its trackers.
   Part A recreates the behaviour of the original banner and popup (identical with ?fixes=off).
   Part B is the accessibility fix (only when fixes are on). */
(function () {
  var on = document.documentElement.getAttribute('data-fixes') === 'on';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* --- the demo banner's state label and link --- */
  var st = $('.axio-demo-banner .state'); var tg = $('.axio-demo-banner a[data-toggle]');
  if (st) st.textContent = on ? 'Fixes ON' : 'Fixes OFF (original behaviour)';
  if (tg) { tg.textContent = on ? 'See the page without the fixes' : 'See the page with the fixes'; tg.setAttribute('href', on ? '?fixes=off' : './'); }

  /* --- media placeholders: mark as loaded (the original script does this) --- */
  $$('.loading').forEach(function (e) { e.classList.remove('loading'); e.classList.add('loaded'); });

  /* --- forms never submit in this demo --- */
  document.addEventListener('submit', function (e) { e.preventDefault(); }, true);

  /* --- A1. cookie banner: any choice dismisses it, as on the original --- */
  var cookie = $('.cky-consent-container');
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.cky-btn-accept, .cky-btn-reject');
    if (b && cookie) { cookie.style.display = 'none'; }
  });

  /* --- A2. Klaviyo discount popup (rebuilt from the rendered markup) --- */
  var dlg = $('[role=dialog][aria-label^="Schrijf"]');
  var popupRoot = null;
  if (dlg) { popupRoot = dlg; while (popupRoot.parentElement && popupRoot.parentElement !== document.body) popupRoot = popupRoot.parentElement; }
  var lastFocus = null, inerted = [];
  function openPopupFixes() {
    /* B1. Dutch content is marked as Dutch so a screen reader switches voice (3.1.2) */
    dlg.setAttribute('lang', 'nl');
    /* B2. the rest of the page becomes inert while the modal is open, except the cookie banner (still reachable) and the demo banner */
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el === popupRoot || el === cookie || el.contains(cookie) || el.contains(popupRoot) || el.classList.contains('axio-demo-banner')) return;
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      el.setAttribute('inert', ''); inerted.push(el);
    });
    /* B3. keyboard focus moves into the dialog */
    lastFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
    dlg.setAttribute('tabindex', '-1');
    dlg.focus({ preventScroll: true });
  }
  function closePopup() {
    if (!popupRoot) return;
    popupRoot.style.display = 'none';
    document.body.classList.remove('klaviyo-prevent-body-scrolling');
    if (on) {
      inerted.forEach(function (el) { el.removeAttribute('inert'); }); inerted = [];
      var target = lastFocus && document.contains(lastFocus) ? lastFocus : $('a.skip-to-content-link, a[href^="#MainContent"]');
      if (target && target.focus) target.focus({ preventScroll: true });
    }
    popupRoot = null;
  }
  if (dlg) {
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[aria-label="Close dialog"]') && popupRoot && popupRoot.contains(e.target)) closePopup(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && popupRoot) closePopup(); });
    if (on) openPopupFixes();
  }

  /* --- B4. other Dutch text on the English page gets its language tag (3.1.2) --- */
  if (on) {
    var dutch = /^(Babycadeaus|Kidscadeaus|Zwangerschapscadeaus|Cadeaukaart)$/i;
    $$('header a, header summary').forEach(function (el) { if (dutch.test((el.textContent || '').replace(/\s+/g, ' ').trim())) el.setAttribute('lang', 'nl'); });
  }

  /* --- mega menu: opens on hover or keyboard focus and closes when focus leaves, like the original details-mega element.
         The original sets visibility on the container and a class on <body> when it opens; this reproduces exactly that. --- */
  var megas = $$('header details[is="details-mega"]');
  function setMega(d, openIt) {
    var c = d.querySelector('.mega-menu__container');
    d.open = openIt;
    if (c) { c.style.visibility = openIt ? 'visible' : ''; c.style.transform = openIt ? 'translateY(0px)' : ''; }
    document.body.classList.toggle('has-dropdown-menu', megas.some(function (m) { return m.open; }));
  }
  megas.forEach(function (d) {
    var others = function () { megas.forEach(function (o) { if (o !== d && o.open) setMega(o, false); }); };
    d.addEventListener('focusin', function () { others(); setMega(d, true); });
    d.addEventListener('focusout', function (e) { if (!e.relatedTarget || !d.contains(e.relatedTarget)) setMega(d, false); });
    d.addEventListener('mouseenter', function () { others(); setMega(d, true); });
    d.addEventListener('mouseleave', function () { setMega(d, false); });
  });
})();
