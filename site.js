/* Theme switch + shared page bits. Runs on every page. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('themeToggle');
  var meta = document.querySelector('meta[name="theme-color"]');

  function labelFor(dark) {
    var M = window.MM_LABELS || {};
    return dark ? (M.toLight || 'Switch to light theme') : (M.toDark || 'Switch to dark theme');
  }

  function apply(theme) {
    var dark = theme === 'dark';
    if (dark) { root.setAttribute('data-theme', 'dark'); } else { root.removeAttribute('data-theme'); }
    if (btn) {
      var l = labelFor(dark);
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', l);
      btn.setAttribute('title', l);
    }
    if (meta) { meta.setAttribute('content', dark ? '#12111a' : '#f6f3ee'); }
  }

  var saved = null;
  try { saved = localStorage.getItem('mm-theme'); } catch (e) {}
  apply(saved === 'dark' ? 'dark' : 'light');

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem('mm-theme', next); } catch (e) {}
    });
  }

  window.MM_applyTheme = apply;
})();
