/* tufte.hugo — header controls: light/dark theme toggle and collapsed menu. */
(function () {
  var STORAGE_KEY = 'tufte-theme';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function effectiveTheme() {
    var attr = root.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
    return mq && mq.matches ? 'dark' : 'light';
  }

  function syncToggle(btn) {
    var dark = effectiveTheme() === 'dark';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
  }

  var toggle = document.querySelector('[data-tufte-theme-toggle]');
  if (toggle) {
    syncToggle(toggle);
    toggle.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      syncToggle(toggle);
    });
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function () { syncToggle(toggle); });
    }
  }

  var menu = document.querySelector('[data-tufte-nav-menu]');
  if (menu) {
    var summary = menu.querySelector('summary');
    document.addEventListener('click', function (e) {
      if (menu.open && !menu.contains(e.target)) {
        menu.open = false;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        if (summary) summary.focus();
      }
    });
  }
})();
