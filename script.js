/* Tema: ikut sistem, tapi bisa ditimpa manual dan diingat. */
(function () {
  var key = 'tema';
  var root = document.documentElement;
  var btn = document.getElementById('tema');
  var saved = null;

  try { saved = localStorage.getItem(key); } catch (e) { saved = null; }
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  function isDark() {
    if (root.dataset.theme === 'dark') return true;
    if (root.dataset.theme === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function sync() {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(isDark()));
    btn.setAttribute('aria-label', isDark() ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
  }

  if (btn) {
    btn.addEventListener('click', function () {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      try { localStorage.setItem(key, root.dataset.theme); } catch (e) {}
      sync();
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync);
  sync();

  /* Menu mobile */
  var menu = document.getElementById('menu');
  var nav = document.getElementById('nav');

  if (menu && nav) {
    menu.addEventListener('click', function () {
      var open = nav.dataset.open === 'true';
      nav.dataset.open = String(!open);
      menu.setAttribute('aria-expanded', String(!open));
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.dataset.open = 'false';
        menu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Tahun berjalan di footer */
  var tahun = document.getElementById('tahun');
  if (tahun) tahun.textContent = new Date().getFullYear();
})();
