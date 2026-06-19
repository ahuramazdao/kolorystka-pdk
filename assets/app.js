/* Katalog Kolorów — Programy dla Klubów */
(function () {
  'use strict';

  var FRAMES = [
    ['Czarny', 'frame-czarny', '#1a1a1a'],
    ['Biały', 'frame-bialy', '#f2f2f2'],
    ['Srebrny', 'frame-srebrny', '#b9bfc4'],
    ['Czerwony', 'frame-czerwony', '#c01722'],
    ['Zielony', 'frame-zielony', '#1f7a34'],
    ['Żółty', 'frame-zolty', '#f2c200'],
    ['Pomarańczowy', 'frame-pomaranczowy', '#e8631a'],
  ];
  var GRID_A = [
    ['Orzech Dragon', 's4-r1c1'],
    ['Sosna szkocka', 's4-r2c1'],
    ['Sosna czerwona', 's4-r2c2'],
    ['Sosna — duże sęki', 's4-r2c3'],
    ['Struktura drewna ZX3D', 's4-r2c4'],
    ['Jasne drewno', 's4-r4c3'],
    ['Czarny orzech', 's4-r1c3'],
    ['Drewno sosnowe 11', 's5-drewno-sosnowe11'],
    ['Kamień — wzór wodny', 's4-r1c2'],
    ['Marmur punktowy', 's4-r1c4'],
    ['Czerwony marmur ziarnisty', 's4-r4c1'],
    ['Biały — skórka pomarańczy', 's4-r3c3'],
  ];
  var GRID_B = [
    ['Ceglasta czerwień', 's5-ceglasta-czerwien'],
    ['Czekoladowa czerwień', 's4-r4c4'],
    ['Błękit morski', 's5-blekit-morski'],
    ['Zieleń trawy', 's5-zielen-trawy'],
    ['Cyfrowy kamuflaż', 's4-r4c2'],
    ['Kamuflaż', 's5-kamuflaz'],
    ['Ciemny szary', 's4-r3c1'],
    ['Ciemny szary (mat)', 's5-ciemny-szary-mat'],
    ['Srebrny szary 7001', 's4-r3c2'],
    ['Srebrny szary', 's5-srebrny-szary'],
    ['Jasny szary (mat)', 's5-jasny-szary-mat'],
    ['Piaskowy żółty', 's4-r3c4'],
  ];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function fcard(item) {
    var nm = esc(item[0]), file = item[1], sw = item[2];
    return '<div class="fcard"><div class="pic"><img loading="lazy" src="assets/img/' + file + '.webp" alt="Rama konstrukcji — kolor ' + nm + '"></div>' +
      '<div class="cap"><span class="sw" style="background:' + sw + '"></span><span class="nm">' + nm + '</span></div></div>';
  }
  function pat(item) {
    var nm = esc(item[0]), file = item[1];
    return '<div class="pat"><div class="ph"><img loading="lazy" src="assets/img/' + file + '.webp" alt="Blacha powlekana — wzór ' + nm + '"></div>' +
      '<div class="lb"><span class="dot"></span><span class="nm">' + nm + '</span></div></div>';
  }

  function fill(id, items, fn) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = items.map(fn).join('');
  }
  fill('frame-grid', FRAMES, fcard);
  fill('grid-a', GRID_A, pat);
  fill('grid-b', GRID_B, pat);

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Mobile menu toggle
  var menuToggle = document.querySelector('.tb-menu-toggle');
  var topbar = document.getElementById('topbar');
  if (menuToggle && topbar) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !expanded);
      topbar.classList.toggle('menu-open');
    });

    var navLinks = topbar.querySelectorAll('.tb-nav a');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        topbar.classList.remove('menu-open');
      });
    }
  }

  // to-top button visibility
  var toTop = document.getElementById('toTop');
  if (toTop) {
    var onScroll = function () {
      if (window.scrollY > 600) toTop.classList.add('show');
      else toTop.classList.remove('show');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
