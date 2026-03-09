'use strict';

/* ═══════════════════════════════════════════════════════════════
   COPY BUTTON — Mintlify-exact approach
   ALL styles injected inline on the element so no CSS cascade
   can override visibility, position, or opacity.
   ═══════════════════════════════════════════════════════════════ */

var COPY_SVG =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" ' +
  'stroke="#4b5563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
  'style="pointer-events:none;overflow:visible;flex-shrink:0;display:block!important;' +
  'width:14px!important;height:14px!important;min-width:14px!important;min-height:14px!important;' +
  'fill:none!important;stroke:#4b5563!important;">' +
  '<rect x="9" y="9" width="13" height="13" rx="2" fill="none" stroke="#4b5563"></rect>' +
  '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" fill="none" stroke="#4b5563"></path>' +
  '</svg>';

var CHECK_SVG =
  '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" ' +
  'stroke="#0d9488" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" ' +
  'style="pointer-events:none;overflow:visible;flex-shrink:0;display:block!important;' +
  'width:14px!important;height:14px!important;min-width:14px!important;min-height:14px!important;' +
  'fill:none!important;stroke:#0d9488!important;">' +
  '<polyline points="20 6 9 17 4 12" fill="none" stroke="#0d9488"></polyline>' +
  '</svg>';

var BTN_STYLE = [
  'position:absolute!important',
  'top:8px!important',
  'right:8px!important',
  'width:28px!important',
  'height:28px!important',
  'padding:0!important',
  'margin:0!important',
  'border:none!important',
  'outline:none!important',
  'box-shadow:none!important',
  'border-radius:5px!important',
  'cursor:pointer!important',
  'display:inline-flex!important',
  'align-items:center!important',
  'justify-content:center!important',
  'z-index:999!important',
  'background:rgba(0,0,0,0.06)!important',
  'opacity:1!important',
  'visibility:visible!important',
  'overflow:visible!important',
].join(';');

function injectCopyButtons() {
  document.querySelectorAll('.highlight').forEach(function (block) {
    if (block.querySelector('.sr-copy')) return;

    /* ensure the block can contain absolute children */
    var pos = window.getComputedStyle(block).position;
    if (pos === 'static') {
      block.style.setProperty('position', 'relative', 'important');
    }

    var codeEl = block.querySelector('pre code') || block.querySelector('pre');
    if (!codeEl) return;

    var btn = document.createElement('button');
    btn.className = 'sr-copy';
    btn.setAttribute('type', 'button');
    btn.setAttribute('aria-label', 'Copy code');
    btn.setAttribute('style', BTN_STYLE);
    btn.innerHTML = COPY_SVG;

    btn.addEventListener('mouseenter', function () {
      btn.style.setProperty('background', 'rgba(0,0,0,0.12)', 'important');
    });
    btn.addEventListener('mouseleave', function () {
      if (!btn._copied) {
        btn.style.setProperty('background', 'rgba(0,0,0,0.06)', 'important');
      }
    });

    btn.addEventListener('click', function () {
      var text = (codeEl.innerText || codeEl.textContent || '').replace(/\n$/, '');

      var p = navigator.clipboard
        ? navigator.clipboard.writeText(text)
        : Promise.resolve(document.execCommand('copy', false, text));
      p.catch(function () {});

      btn._copied = true;
      btn.innerHTML = CHECK_SVG;
      btn.style.setProperty('background', 'rgba(13,148,136,0.1)', 'important');

      clearTimeout(btn._t);
      btn._t = setTimeout(function () {
        btn._copied = false;
        btn.innerHTML = COPY_SVG;
        btn.style.setProperty('background', 'rgba(0,0,0,0.06)', 'important');
      }, 2000);
    });

    block.appendChild(btn);
  });
}

/* ═══════════════════════════════════════════════════════════════
   NAV ICON INJECTION
   Two strategies — label-text matching AND href matching — so
   icons always appear regardless of Material's render timing.
   ═══════════════════════════════════════════════════════════════ */

/* Label-text → FA icon class */
var NAV_ICON_MAP = {
  'home':         'fa-solid fa-house',
  'get started':  'fa-solid fa-rocket',
  'core engine':  'fa-solid fa-microchip',
  'runtime':      'fa-solid fa-server',
  'enterprise':   'fa-solid fa-building',
  'integrations': 'fa-solid fa-plug',
  'production':   'fa-solid fa-shield-halved',
  'advanced':     'fa-solid fa-code',
  'reference':    'fa-solid fa-book',
  'community':    'fa-solid fa-users',
};

/* href keyword → FA icon class (primary strategy — immune to label-text issues) */
var NAV_HREF_MAP = [
  ['getting-started', 'fa-solid fa-rocket'],
  ['enterprise',      'fa-solid fa-building'],
  ['integrations',    'fa-solid fa-plug'],
  ['production',      'fa-solid fa-shield-halved'],
  ['advanced',        'fa-solid fa-code'],
  ['reference',       'fa-solid fa-book'],
  ['community',       'fa-solid fa-users'],
  ['runtime',         'fa-solid fa-server'],
  ['core',            'fa-solid fa-microchip'],
];

function getNavLabel(el) {
  var span = el.querySelector('span.md-ellipsis');
  var raw;
  if (span) {
    var clone = span.cloneNode(true);
    clone.querySelectorAll('svg, img, .twemoji').forEach(function (n) { n.remove(); });
    raw = clone.textContent;
  } else {
    raw = '';
    el.childNodes.forEach(function (n) {
      if (n.nodeType === 3) raw += n.textContent;
    });
  }
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function makeIcon(classes) {
  var i = document.createElement('i');
  classes.split(' ').forEach(function (c) { i.classList.add(c); });
  i.classList.add('sr-nav-icon');
  i.setAttribute('aria-hidden', 'true');
  i.style.cssText = [
    'font-size:0.72rem',
    'line-height:1',
    'flex-shrink:0',
    'margin-right:0.35rem',
    'opacity:0.65',
    'vertical-align:middle',
  ].join(';');
  return i;
}

/* Resolve icon class for an element — href-first, then label-text fallback */
function resolveIcon(el) {
  /* 1. href-based (reliable — works with navigation.indexes anchor links) */
  var href = (el.getAttribute('href') || '').toLowerCase();
  if (href) {
    for (var j = 0; j < NAV_HREF_MAP.length; j++) {
      if (href.indexOf(NAV_HREF_MAP[j][0]) !== -1) return NAV_HREF_MAP[j][1];
    }
  }
  /* 2. label-text fallback (works for <label> elements without href) */
  var key = getNavLabel(el);
  return NAV_ICON_MAP[key] || null;
}

function injectNavIcons() {
  /* ── Tab bar ── */
  document.querySelectorAll('.md-tabs__link').forEach(function (link) {
    if (link.querySelector('.sr-nav-icon')) return;
    var icon = resolveIcon(link);
    if (icon) link.insertBefore(makeIcon(icon), link.firstChild);
  });

  /* ── Left sidebar: section header links (navigation.indexes → <a>) ── */
  document.querySelectorAll('.md-nav__item--section > a.md-nav__link').forEach(function (el) {
    if (el.querySelector('.sr-nav-icon')) return;
    var icon = resolveIcon(el);
    if (icon) el.insertBefore(makeIcon(icon), el.firstChild);
  });

  /* ── Left sidebar: collapsible section labels (no index → <label>) ── */
  document.querySelectorAll('.md-nav__item--section > label.md-nav__link,
                             .md-nav__item--section > label').forEach(function (el) {
    if (el.querySelector('.sr-nav-icon')) return;
    var icon = resolveIcon(el);
    if (icon) el.insertBefore(makeIcon(icon), el.firstChild);
  });

  /* ── Drawer (mobile hamburger): all primary nav section items ── */
  document.querySelectorAll(
    '.md-nav--primary .md-nav__item--section > .md-nav__link,
     .md-nav--primary .md-nav__item--section > label'
  ).forEach(function (el) {
    if (el.querySelector('.sr-nav-icon')) return;
    var icon = resolveIcon(el);
    if (icon) el.insertBefore(makeIcon(icon), el.firstChild);
  });
}

/* ═══════════════════════════════════════════════════════════════
   GITHUB HOVER — deep dark, inline override
   ═══════════════════════════════════════════════════════════════ */
function patchGitHubHover() {
  var src = document.querySelector('.md-source');
  if (!src || src._patched) return;
  src._patched = true;
  src.addEventListener('mouseenter', function () {
    src.style.setProperty('background', '#111111', 'important');
    src.style.setProperty('border-color', '#111111', 'important');
    src.style.setProperty('color', '#ffffff', 'important');
    src.style.setProperty('opacity', '1', 'important');
  });
  src.addEventListener('mouseleave', function () {
    src.style.removeProperty('background');
    src.style.removeProperty('border-color');
    src.style.removeProperty('color');
    src.style.removeProperty('opacity');
  });
}

/* ═══════════════════════════════════════════════════════════════
   BOOTSTRAP
   ═══════════════════════════════════════════════════════════════ */
(function () {
  function run() {
    injectCopyButtons();
    injectNavIcons();
    patchGitHubHover();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }

  /* Material instant navigation — run at 80ms, 300ms, 800ms to catch slow renders */
  if (typeof document$ !== 'undefined') {
    document$.subscribe(function () {
      setTimeout(run,  80);
      setTimeout(run, 300);
      setTimeout(run, 800);
    });
  }

  /* MutationObserver — watches sidebar + code blocks for dynamic content */
  function observeDOM() {
    var navTimer = null;
    var obs = new MutationObserver(function (muts) {
      var needsCopy = false;
      var needsNav  = false;
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (n) {
          if (n.nodeType !== 1) return;
          if (n.classList && n.classList.contains('highlight')) needsCopy = true;
          else if (n.querySelector && n.querySelector('.highlight'))  needsCopy = true;
          /* Detect sidebar / drawer re-renders */
          if (n.classList && (n.classList.contains('md-nav') ||
              n.classList.contains('md-sidebar') ||
              n.classList.contains('md-drawer')))  needsNav = true;
          else if (n.querySelector && n.querySelector('.md-nav__item--section')) needsNav = true;
        });
      });
      if (needsCopy) injectCopyButtons();
      if (needsNav) {
        /* Debounce — avoid firing dozens of times during a single nav render */
        clearTimeout(navTimer);
        navTimer = setTimeout(injectNavIcons, 120);
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeDOM);
  } else {
    observeDOM();
  }
})();
