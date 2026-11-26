/* Independent accessibility demo by Axiom Global.
   This file replaces the store's own scripts, which were removed so the demo cannot send any data to naifcare.com or its trackers.
   Part A recreates the behaviour of the original page (identical with ?fixes=off): carousels (real Swiper, same settings), mega menu,
   cookie banner and discount popup. Part B is the accessibility fix (only when fixes are on). */
(function () {
  var on = document.documentElement.getAttribute('data-fixes') === 'on';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- the demo banner's state label and link --- */
  var st = $('.axiom-demo-banner .state'); var tg = $('.axiom-demo-banner a[data-toggle]');
  if (st) st.textContent = on ? 'Fixes ON' : 'Fixes OFF (original behaviour)';
  if (tg) { tg.textContent = on ? 'See the page without the fixes' : 'See the page with the fixes'; tg.setAttribute('href', on ? '?fixes=off' : './'); }

  /* --- media placeholders: mark as loaded (the original script does this) --- */
  $$('.loading').forEach(function (e) { e.classList.remove('loading'); e.classList.add('loaded'); });

  /* the phone's bottom bar is visible by default on the original */
  document.body.classList.remove('mobile-sticky-bar-down');

  /* --- forms never submit in this demo --- */
  document.addEventListener('submit', function (e) { e.preventDefault(); }, true);

  /* ===================== A0. carousels (real Swiper, the store's own settings) ===================== */
  var swipers = [];
  var pauseSvg = '<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor"/></svg>';
  var playSvg = '<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>';
  /* B: arrows become real buttons so keyboard and screen-reader users can operate them (4.1.2, 2.1.1) */
  function realButtons(root) {
    $$('.swiper-button', root).forEach(function (d) {
      if (d.tagName === 'BUTTON') return;
      var b = document.createElement('button'); b.type = 'button'; b.className = d.className;
      b.setAttribute('name', d.getAttribute('name') || ''); b.setAttribute('aria-label', d.getAttribute('aria-label') || '');
      b.innerHTML = d.innerHTML; d.parentNode.replaceChild(b, d);
    });
  }
  /* B: a pause / play control for autoplaying carousels (2.2.2) */
  function addPause(sw, where, label) {
    if (!sw || !sw.autoplay) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'axiom-pause'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Pause ' + label); b.innerHTML = pauseSvg;
    b.addEventListener('click', function () {
      var paused = b.getAttribute('aria-pressed') === 'true';
      if (paused) { sw.autoplay.start(); b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Pause ' + label); b.innerHTML = pauseSvg; }
      else { sw.autoplay.stop(); b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', 'Play ' + label); b.innerHTML = playSvg; }
    });
    where(b);
  }
  /* the live store runs Swiper with its accessibility module off, so match that exactly */
  function newSwiper(el, o) { o.a11y = false; return new Swiper(el, o); }
  if (window.Swiper) {
    var ann = $('.announcement-bar__wrapper');
    if (ann) {
      if (on) realButtons(ann);
      var sa = newSwiper(ann, { loop: true, speed: 300, slidesPerView: 1, spaceBetween: 0, allowTouchMove: true,
        autoplay: (on && reduceMotion) ? false : { delay: 5000, pauseOnMouseEnter: true, disableOnInteraction: true },
        navigation: { nextEl: $('.swiper-button-next', ann), prevEl: $('.swiper-button-prev', ann) } });
      swipers.push(sa);
      if (on) addPause(sa, function (b) { var c = $('.slider-controls', ann) || ann; c.appendChild(b); b.classList.add('in-announcement'); }, 'announcements');
    }
    var hero = $('.slideshow-wrapper');
    if (hero) {
      var pg = $('.swiper-pagination', hero); if (pg) pg.classList.add('swiper-pagination-bullets-animate');
      var sh = newSwiper(hero, { loop: true, loopedSlides: 3, speed: 300, slidesPerView: 'auto', centeredSlides: true, spaceBetween: 0, grabCursor: true, threshold: 2,
        autoplay: (on && reduceMotion) ? false : { delay: 10000, pauseOnMouseEnter: false, disableOnInteraction: false },
        pagination: { el: pg, clickable: true } });
      swipers.push(sh);
      if (on && pg) addPause(sh, function (b) { b.classList.add('in-hero'); pg.parentNode.insertBefore(b, pg.nextSibling); }, 'slideshow');
    }
    var coll = $('collection-list.swiper');
    if (coll && window.innerWidth >= 750) {
      var host = coll.parentElement; var nx = null, pv = null;
      for (var i = 0; i < 4 && host && !nx; i++, host = host.parentElement) { nx = $('.swiper-btn-next', host); pv = $('.swiper-btn-prev', host); }
      swipers.push(newSwiper(coll, { loop: true, speed: 300, slidesPerView: 2, spaceBetween: 0, threshold: 2, navigation: { nextEl: nx, prevEl: pv },
        breakpoints: { 1024: { slidesPerView: 4, spaceBetween: 0 }, 1280: { slidesPerView: 4, spaceBetween: 0 } } }));
    }
  }

  /* --- A1. cookie banner: any choice dismisses it, as on the original --- */
  var cookie = $('.cky-consent-container');
  var revisit = $('.cky-btn-revisit-wrapper');
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.cky-btn-accept, .cky-btn-reject');
    if (b && cookie) { cookie.style.display = 'none'; if (revisit) revisit.classList.remove('cky-revisit-hide'); }
    var rv = e.target.closest && e.target.closest('.cky-btn-revisit-wrapper');
    if (rv && cookie) { cookie.style.display = ''; revisit.classList.add('cky-revisit-hide'); }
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
      if (el === popupRoot || el === cookie || el.contains(cookie) || el.contains(popupRoot) || el.classList.contains('axiom-demo-banner')) return;
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      el.setAttribute('inert', ''); inerted.push(el);
    });
    /* B3. keyboard focus moves into the dialog */
    lastFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : null;
    dlg.setAttribute('tabindex', '-1');
    dlg.focus({ preventScroll: true });
  }
  var popupEl = popupRoot, popupOpen = !!popupRoot, tab = null, usingKeyboard = false;
  document.addEventListener('keydown', function () { usingKeyboard = true; }, true);
  document.addEventListener('pointerdown', function () { usingKeyboard = false; }, true);
  function closePopup() {
    if (!popupOpen) return;
    popupEl.style.display = 'none'; popupOpen = false;
    document.body.classList.remove('klaviyo-prevent-body-scrolling');
    if (on) {
      inerted.forEach(function (el) { el.removeAttribute('inert'); }); inerted = [];
      var target = lastFocus && document.contains(lastFocus) ? lastFocus : $('a.skip-to-content-link, a[href^="#MainContent"]');
      /* focus is returned only for keyboard users; a mouse user does not need the skip link to pop up */
      if (usingKeyboard && target && target.focus) target.focus({ preventScroll: true });
    }
    /* like the original, a small "€5 korting" tab stays on the right edge and re-opens the popup */
    if (!tab) {
      tab = document.createElement('button'); tab.type = 'button'; tab.className = 'axiom-teaser'; tab.setAttribute('lang', 'nl'); tab.textContent = '€5 korting';
      tab.setAttribute('aria-haspopup', 'dialog'); document.body.appendChild(tab);
      tab.addEventListener('click', function () {
        tab.style.display = 'none'; popupEl.style.display = 'flex'; popupOpen = true; document.body.classList.add('klaviyo-prevent-body-scrolling');
        if (on) openPopupFixes();
      });
    }
    tab.style.display = '';
  }
  if (dlg) {
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[aria-label="Close dialog"]') && popupOpen && popupEl.contains(e.target)) closePopup(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && popupOpen) closePopup(); });
    if (on) openPopupFixes();
  }

  /* ===================== A4. Instagram strip: responsive sizing and the slow auto-scroll (the third-party script is removed) ===================== */
  (function () {
    var wrap = $('.instafeed-new-layout-wrapper'); var box = $('.instafeed-new-layout-container');
    if (!wrap || !box) return;
    var items = $$('.instafeed-new-layout-item', wrap);
    /* keep the tiles that had loaded on the live page and repeat them to fill the row (the others use signed third-party URLs) */
    var good = items.filter(function (it) { return it.classList.contains('image-loaded'); });
    if (good.length) { items.forEach(function (it) { if (good.indexOf(it) < 0) it.parentNode.removeChild(it); }); items = good.slice(); for (var k = 0; items.length < 14; k++) { var cl = good[k % good.length].cloneNode(true); wrap.appendChild(cl); items.push(cl); } }
    var cycle = Math.max(1, Math.floor(items.length / 3)); var pos = 0, iw = 0, gap = 2.277, n = 6;
    function layout() {
      var W = box.parentElement.clientWidth; n = Math.max(2, Math.round(W / 236)); iw = (W - gap * (n - 1)) / n;
      box.style.width = W + 'px'; box.style.height = (iw * 4 / 3) + 'px'; wrap.style.gap = gap + 'px';
      items.forEach(function (it) { it.style.width = iw + 'px'; it.style.height = (iw * 4 / 3) + 'px'; it.removeAttribute('inert'); it.removeAttribute('aria-hidden'); it.classList.add('image-loaded'); });
      wrap.style.transition = 'none'; wrap.style.transform = 'translateX(' + (-pos * (iw + gap)) + 'px)';
    }
    function step() {
      pos++; wrap.style.transition = 'transform 6s linear'; wrap.style.transform = 'translateX(' + (-pos * (iw + gap)) + 'px)';
      setTimeout(function () { if (pos >= cycle) { pos -= cycle; wrap.style.transition = 'none'; wrap.style.transform = 'translateX(' + (-pos * (iw + gap)) + 'px)'; } step(); }, 6000);
    }
    layout(); window.addEventListener('resize', layout); /* shown as a static row: the live widget's scrolling marquee relied on the removed third-party script */
  })();

  /* --- B4. other Dutch text on the English page gets its language tag (3.1.2) --- */
  if (on) {
    var dutch = /^(Babycadeaus|Kidscadeaus|Zwangerschapscadeaus|Cadeaukaart)$/i;
    $$('header a, header summary').forEach(function (el) { if (dutch.test((el.textContent || '').replace(/\s+/g, ' ').trim())) el.setAttribute('lang', 'nl'); });
  }

  /* ===================== A3. mega menu ===================== */
  /* Opens on hover or keyboard focus like the original details-mega element. The original sets visibility on the container and a class
     on <body> when it opens; this reproduces that. A short grace delay keeps the panel open while the pointer travels from the
     heading down to the sub-menu, so it no longer vanishes before you can click. */
  var megas = $$('header details[is="details-mega"]');
  function setMega(d, openIt) {
    var c = d.querySelector('.mega-menu__container'); var m = d.querySelector('.mega-menu');
    d.open = openIt;
    if (m) { m.classList.toggle('needs-reverse', openIt); m.toggleAttribute('open', openIt); } /* theme CSS: .mega-menu[open]{pointer-events:auto} */
    if (c) { c.style.visibility = openIt ? 'visible' : ''; c.style.transform = openIt ? 'translateY(0px)' : ''; }
    document.body.classList.toggle('has-dropdown-menu', megas.some(function (m) { return m.open; }));
  }
  megas.forEach(function (d) {
    var closeOthers = function () { megas.forEach(function (o) { if (o !== d && o.open) { clearTimeout(o._t); setMega(o, false); } }); };
    var openNow = function () { clearTimeout(d._t); closeOthers(); setMega(d, true); };
    var closeSoon = function () { clearTimeout(d._t); d._t = setTimeout(function () { setMega(d, false); }, 320); };
    d.addEventListener('mouseenter', openNow);
    d.addEventListener('mouseleave', closeSoon);
    d.addEventListener('focusin', openNow);
    d.addEventListener('focusout', function (e) { if (!e.relatedTarget || !d.contains(e.relatedTarget)) { clearTimeout(d._t); setMega(d, false); } });
    var s = d.querySelector('summary');
    if (s) s.addEventListener('click', function (e) { e.preventDefault(); var l = s.getAttribute('data-link'); if (l) window.location.href = new URL(l, 'https://naifcare.com').href; });
  });
})();
