'use strict';

/* ═══════════════════════════════════════════════════════════════
   COPY BUTTON
   Material's content.code.copy is DISABLED in mkdocs.yml.
   We inject our own <button> into every .highlight block and
   own the full click → checkmark → reset lifecycle ourselves.
   No competing listeners. No flicker. Ever.
   ═══════════════════════════════════════════════════════════════ */

var SR_COPY_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" ' +
  'style="width:0.9rem;height:0.9rem;display:block;pointer-events:none">' +
  '<rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>' +
  '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>' +
  '</svg>';

var SR_CHECK_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.5" ' +
  'stroke-linecap="round" stroke-linejoin="round" ' +
  'style="width:0.9rem;height:0.9rem;display:block;pointer-events:none">' +
  '<polyline points="20 6 9 17 4 12"></polyline>' +
  '</svg>';

/* Nuke Material's native copy button — belt AND suspenders.
   content.code.copy may still inject .md-clipboard in some Material versions. */
function removeNativeCopyButtons() {
  document.querySelectorAll('.md-clipboard, .md-code__nav').forEach(function (el) {
    el.style.cssText = 'display:none!important;visibility:hidden!important;pointer-events:none!important;opacity:0!important;width:0!important;height:0!important;overflow:hidden!important;position:absolute!important;z-index:-1!important';
  });
}

function injectCopyButtons() {
  /* First, nuke any native buttons that snuck in */
  removeNativeCopyButtons();

  document.querySelectorAll('.highlight').forEach(function (block) {
    if (block.querySelector('.sr-copy-btn')) return; /* already done */

    var code = block.querySelector('code');
    if (!code) return;

    var btn = document.createElement('button');
    btn.className = 'sr-copy-btn';
    btn.setAttribute('aria-label', 'Copy code');
    btn.setAttribute('title', 'Copy');
    btn.innerHTML = SR_COPY_SVG;

    btn.addEventListener('click', function () {
      var text = (code.innerText || code.textContent || '').trimEnd();

      /* Write to clipboard */
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
      } else {
        try {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (_) {}
      }

      /* Mintlify pattern: strip ALL children, then add ONLY the checkmark */
      while (btn.firstChild) btn.removeChild(btn.firstChild);
      btn.insertAdjacentHTML('afterbegin', SR_CHECK_SVG);
      btn.classList.add('sr-copy-btn--copied');

      clearTimeout(btn._srTimer);
      btn._srTimer = setTimeout(function () {
        while (btn.firstChild) btn.removeChild(btn.firstChild);
        btn.insertAdjacentHTML('afterbegin', SR_COPY_SVG);
        btn.classList.remove('sr-copy-btn--copied');
      }, 2000);
    });

    block.appendChild(btn);
  });
}

/* ═══════════════════════════════════════════════════════════════
   NAV ICON INJECTION
   ═══════════════════════════════════════════════════════════════ */

var NAV_SECTION_MAP = {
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
  'about':        'fa-solid fa-circle-info',
};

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
  ['about',           'fa-solid fa-circle-info'],
];

var NAV_PAGE_MAP = {
  'installation':           'fa-solid fa-download',
  'quickstart':             'fa-solid fa-play',
  'first router':           'fa-solid fa-code',
  'core concepts':          'fa-solid fa-lightbulb',
  'concepts':               'fa-solid fa-lightbulb',
  'configuration':          'fa-solid fa-sliders',
  'enterprise guide':       'fa-solid fa-building',
  'faq':                    'fa-solid fa-circle-question',
  'overview':               'fa-solid fa-gauge',
  'routing engine':         'fa-solid fa-route',
  'hnsw index':             'fa-solid fa-diagram-project',
  'algorithms':             'fa-solid fa-flask',
  'performance':            'fa-solid fa-bolt',
  'python api':             'fa-brands fa-python',
  'rust api':               'fa-solid fa-gear',
  'examples':               'fa-solid fa-file-code',
  'advanced features':      'fa-solid fa-wand-magic-sparkles',
  'benchmarks':             'fa-solid fa-chart-column',
  'bridge':                 'fa-solid fa-bridge',
  'execution engine':       'fa-solid fa-microchip',
  'provider clients':       'fa-solid fa-plug',
  'clients':                'fa-solid fa-plug',
  'caching':                'fa-solid fa-database',
  'batch processing':       'fa-solid fa-layer-group',
  'batch':                  'fa-solid fa-layer-group',
  'state management':       'fa-solid fa-circle-nodes',
  'state':                  'fa-solid fa-circle-nodes',
  'observability':          'fa-solid fa-chart-line',
  'routing':                'fa-solid fa-route',
  'limits':                 'fa-solid fa-gauge-simple-high',
  'storage':                'fa-solid fa-hard-drive',
  'contracts':              'fa-solid fa-file-contract',
  'tcfp':                   'fa-solid fa-diagram-predecessor',
  'architecture':           'fa-solid fa-sitemap',
  'security':               'fa-solid fa-shield-halved',
  'authentication':         'fa-solid fa-key',
  'rbac':                   'fa-solid fa-users-gear',
  'compliance':             'fa-solid fa-clipboard-check',
  'multi-tenancy':          'fa-solid fa-building-columns',
  'governance':             'fa-solid fa-gavel',
  'policies':               'fa-solid fa-file-shield',
  'audit':                  'fa-solid fa-magnifying-glass-chart',
  'high availability':      'fa-solid fa-server',
  'consensus engine':       'fa-solid fa-handshake',
  'consensus':              'fa-solid fa-handshake',
  'idempotency':            'fa-solid fa-repeat',
  'transaction log':        'fa-solid fa-receipt',
  'pricing':                'fa-solid fa-tag',
  'support':                'fa-solid fa-headset',
  'migration':              'fa-solid fa-arrow-right-arrow-left',
  'deployment':             'fa-solid fa-rocket',
  'best practices':         'fa-solid fa-star',
  'langchain':              'fa-solid fa-link',
  'langgraph':              'fa-solid fa-diagram-successor',
  'crewai':                 'fa-solid fa-users',
  'autogen':                'fa-solid fa-robot',
  'openai':                 'fa-solid fa-wand-magic-sparkles',
  'google':                 'fa-brands fa-google',
  'custom':                 'fa-solid fa-puzzle-piece',
  'monitoring':             'fa-solid fa-eye',
  'scaling':                'fa-solid fa-arrow-up-right-dots',
  'tuning':                 'fa-solid fa-wrench',
  'troubleshooting':        'fa-solid fa-triangle-exclamation',
  'disaster recovery':      'fa-solid fa-life-ring',
  'advanced caching':       'fa-solid fa-database',
  'latency optimization':   'fa-solid fa-stopwatch',
  'performance tuning':     'fa-solid fa-gauge-high',
  'cost optimization':      'fa-solid fa-coins',
  'custom encoders':        'fa-solid fa-code-fork',
  'policy engine':          'fa-solid fa-shield',
  'multi-model routing':    'fa-solid fa-shuffle',
  'metrics & monitoring':   'fa-solid fa-chart-bar',
  'plugin system':          'fa-solid fa-cubes',
  'edge cases':             'fa-solid fa-triangle-exclamation',
  'framework integration':  'fa-solid fa-puzzle-piece',
  'api gateway':            'fa-solid fa-door-open',
  'latency':                'fa-solid fa-stopwatch',
  'metrics':                'fa-solid fa-chart-bar',
  'plugins':                'fa-solid fa-cubes',
  'policy':                 'fa-solid fa-shield',
  'multi-model':            'fa-solid fa-shuffle',
  'python sdk':             'fa-brands fa-python',
  'rust crate':             'fa-solid fa-gear',
  'rest api':               'fa-solid fa-wifi',
  'grpc api':               'fa-solid fa-bolt',
  'cli':                    'fa-solid fa-terminal',
  'environment variables':  'fa-solid fa-leaf',
  'error codes':            'fa-solid fa-circle-xmark',
  'errors':                 'fa-solid fa-circle-xmark',
  'changelog':              'fa-solid fa-clock-rotate-left',
  'roadmap':                'fa-solid fa-map',
  'contributing':           'fa-solid fa-code-pull-request',
  'code of conduct':        'fa-solid fa-heart',
  'success stories':        'fa-solid fa-trophy',
  'hall of fame':           'fa-solid fa-medal',
  'events':                 'fa-solid fa-calendar',
  'blog':                   'fa-solid fa-newspaper',
  'why stratarouter':       'fa-solid fa-star-shooting',
  'comparisons':            'fa-solid fa-scale-balanced',
  'use cases':              'fa-solid fa-bullseye',
  'index':                  'fa-solid fa-house',
  'guide':                  'fa-solid fa-book-open',
  'introduction':           'fa-solid fa-circle-info',
};

function getNavLabelText(el) {
  var span = el.querySelector('span.md-ellipsis');
  var raw;
  if (span) {
    var clone = span.cloneNode(true);
    clone.querySelectorAll('svg, img, .twemoji, .sr-nav-icon').forEach(function (n) { n.remove(); });
    raw = clone.textContent;
  } else {
    raw = '';
    el.childNodes.forEach(function (n) {
      if (n.nodeType === 3) raw += n.textContent;
    });
  }
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

function makeNavIcon(classes) {
  var i = document.createElement('i');
  classes.split(' ').forEach(function (c) { if (c) i.classList.add(c); });
  i.classList.add('sr-nav-icon');
  i.setAttribute('aria-hidden', 'true');
  return i;
}

function resolveIconForEl(el, usePageMap) {
  var href = (el.getAttribute('href') || '').toLowerCase();
  if (usePageMap) {
    var label = getNavLabelText(el);
    if (NAV_PAGE_MAP[label]) return NAV_PAGE_MAP[label];
  }
  var labelSec = getNavLabelText(el);
  if (NAV_SECTION_MAP[labelSec]) return NAV_SECTION_MAP[labelSec];
  if (href) {
    for (var j = 0; j < NAV_HREF_MAP.length; j++) {
      if (href.indexOf(NAV_HREF_MAP[j][0]) !== -1) return NAV_HREF_MAP[j][1];
    }
  }
  return null;
}

function injectIconIntoLink(el, icon) {
  if (el.querySelector('.sr-nav-icon')) return;
  var iconEl = makeNavIcon(icon);
  var span = el.querySelector('span.md-ellipsis');
  if (span) { el.insertBefore(iconEl, span); }
  else { el.insertBefore(iconEl, el.firstChild); }
}

function injectNavIcons() {
  /* Top nav tabs — icons are fine here */
  document.querySelectorAll('.md-tabs__link').forEach(function (link) {
    var icon = resolveIconForEl(link, false);
    if (icon) injectIconIntoLink(link, icon);
  });
  /* IMPORTANT: Do NOT inject icons into section group labels
     (.md-nav__item--section > label/a) — those uppercase labels
     (ARCHITECTURE, RELIABILITY, …) clip their first character
     when an icon <i> element is inserted, even if display:none.
     Only inject into top-level non-section items in the tab pane. */
  document.querySelectorAll(
    '.md-nav--primary > .md-nav__list > .md-nav__item:not(.md-nav__item--section) > .md-nav__link'
  ).forEach(function (el) {
    var icon = resolveIconForEl(el, false);
    if (icon) injectIconIntoLink(el, icon);
  });
  /* Depth-2 page links inside sections */
  document.querySelectorAll(
    '.md-sidebar--primary .md-nav--primary .md-nav .md-nav__item:not(.md-nav__item--section) > a.md-nav__link'
  ).forEach(function (el) {
    var icon = resolveIconForEl(el, true);
    if (icon) injectIconIntoLink(el, icon);
  });
}

/* ═══════════════════════════════════════════════════════════════
   GITHUB HOVER
   ═══════════════════════════════════════════════════════════════ */
function patchGitHubHover() {
  var src = document.querySelector('.md-source');
  if (!src || src._patched) return;
  src._patched = true;
  src.addEventListener('mouseenter', function () {
    src.style.setProperty('background', '#111111', 'important');
    src.style.setProperty('color', '#ffffff', 'important');
  });
  src.addEventListener('mouseleave', function () {
    src.style.removeProperty('background');
    src.style.removeProperty('color');
  });
}

/* ═══════════════════════════════════════════════════════════════
   TABLE ENHANCEMENT
   ═══════════════════════════════════════════════════════════════ */
var POS_EXACT = ['✓','✔','✅','yes','yes*','supported','available','active','enabled','included','ok','pass','passed','allowed','compliant','built-in'];
var NEG_EXACT = ['✗','✘','❌','no','none','not supported','unavailable','disabled','excluded','n/a','na','not included','not available'];
var NEU_STARTS = ['partial','limited','optional','beta','coming soon','planned','roadmap','in progress','soon','experimental'];
var METRIC_RE = /^(\d+[x×\-–—+]|<\s*\d|~\d|\d+%|\+\d|\d+\.\d+ms)/i;
var METRIC_WORDS_RE = /\b(faster|higher|lower|less memory|improvement|reduction|more|\d+x)\b/i;

function classifyCell(td) {
  if (td.classList.contains('sr-cell-positive') || td.classList.contains('sr-cell-negative') ||
      td.classList.contains('sr-cell-neutral')  || td.classList.contains('sr-cell-metric')) return;
  var raw = td.textContent.trim();
  var low = raw.toLowerCase();
  if (POS_EXACT.indexOf(low) >= 0 || /^[✓✔]/.test(raw)) {
    td.classList.add('sr-cell-positive');
    if (raw === '✓' || raw === '✔') td.innerHTML = '<span aria-label="Yes" style="font-size:1rem;">✓</span>';
    return;
  }
  if (NEG_EXACT.indexOf(low) >= 0 || /^[✗✘]/.test(raw)) {
    td.classList.add('sr-cell-negative');
    if (raw === '✗' || raw === '✘') td.innerHTML = '<span aria-label="No" style="font-size:1rem;">✗</span>';
    return;
  }
  for (var i = 0; i < NEU_STARTS.length; i++) {
    if (low.startsWith(NEU_STARTS[i])) { td.classList.add('sr-cell-neutral'); return; }
  }
  if (METRIC_RE.test(raw) || METRIC_WORDS_RE.test(raw)) td.classList.add('sr-cell-metric');
}

function enhanceTables() {
  document.querySelectorAll('.md-typeset table').forEach(function (table) {
    if (table.dataset.srEnhanced === '1') return;
    table.dataset.srEnhanced = '1';
    table.querySelectorAll('tbody td').forEach(classifyCell);
    if (table.querySelector('td.sr-cell-positive') || table.querySelector('td.sr-cell-negative')) {
      table.classList.add('sr-table-comparison');
    }
  });
}

/* ═══════════════════════════════════════════════════════════════
   BOOTSTRAP
   ═══════════════════════════════════════════════════════════════ */
function runAll() {
  removeNativeCopyButtons();
  injectCopyButtons();
  injectNavIcons();
  patchGitHubHover();
  enhanceTables();
  /* Schedule another nuke pass — Material injects its button async */
  setTimeout(removeNativeCopyButtons, 200);
  setTimeout(removeNativeCopyButtons, 800);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', runAll);
} else {
  runAll();
}

if (typeof document$ !== 'undefined') {
  document$.subscribe(function () {
    setTimeout(runAll, 80);
    setTimeout(runAll, 400);
  });
}

(function () {
  var timer = null;
  function startObserver() {
    var obs = new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(runAll, 150);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) { startObserver(); }
  else { document.addEventListener('DOMContentLoaded', startObserver); }
})();
