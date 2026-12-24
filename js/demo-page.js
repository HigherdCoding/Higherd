/* Higherd demo pages (24 Dec 2026)
   1. The use case video takes the place of the main picture, the photos below swap it.
   2. ?demo=1 is the demo on its own page. It starts with the assignment. */
(function () {
  var D = document, root = D.documentElement, de = root.lang === 'de';
  function L(en, d) { return de ? d : en; }

  // ---------- links to the demo keep the chosen language ----------
  if (de) D.querySelectorAll('a[href$="?demo=1"]').forEach(function (a) { a.href += '&lang=de'; });

  // ---------- video in the gallery ----------
  var fig = D.querySelector('[data-hero-video]');
  if (fig) {
    var row = D.querySelector('.g9-gallery__thumbs, .uc-gallery__thumbs');
    var thumbs = [].slice.call(row.querySelectorAll('button'));
    var cap = D.getElementById('g9-cap');
    var v = D.createElement('video');
    v.controls = true; v.playsInline = true; v.preload = 'none';
    v.poster = fig.getAttribute('data-poster'); v.src = fig.getAttribute('data-hero-video');
    v.setAttribute('aria-label', 'Video: ' + D.getElementById('uc-title').innerText.replace(/\s+/g, ' '));
    fig.appendChild(v);
    var b = D.createElement('button');
    b.type = 'button'; b.className = thumbs[0].className + ' dm-thumb';
    b.setAttribute('aria-label', 'Show the video');
    b.innerHTML = '<img src="' + v.poster + '" alt=""><span aria-hidden="true"></span>';
    if (row.tagName === 'UL') { var li = D.createElement('li'); li.appendChild(b); row.insertBefore(li, row.firstChild); } else row.insertBefore(b, row.firstChild);
    var video = function () {
      fig.classList.add('is-video');
      thumbs.forEach(function (t) { t.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      if (cap) cap.textContent = 'Demo video · Sample data';
    };
    b.addEventListener('click', video);
    // runs before the gallery's own handler, which then shows the photo
    row.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t || t === b) return;
      v.pause(); fig.classList.remove('is-video'); b.setAttribute('aria-pressed', 'false');
    }, true);
    video();
  }

  // ---------- the demo on its own page ----------
  if (!root.classList.contains('demo-only')) return;
  var here = location.pathname, lang = de ? '?lang=de' : '';
  var journey = D.getElementById('journey');
  D.title = 'Demo · ' + D.title;
  D.querySelectorAll('[data-lang]').forEach(function (a) { a.href = '?demo=1&lang=' + a.getAttribute('data-lang'); });
  // parts that are only on the use case page
  D.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var id = a.getAttribute('href').slice(1), t = id && D.getElementById(id);
    if (!t || !journey.contains(t)) a.href = here + lang + '#' + id;
  });
  if (journey.querySelector('[data-g9-tabs]')) return; // use case 09 has its own assignment screen

  var role = D.querySelector('.uc-role');
  if (!role) {
    role = D.createElement('section');
    role.className = 'uc-section uc-role';
    role.innerHTML = '<div class="uc-wrap uc-wrap--wide uc-split uc-split--media uc-split--media-end"><div><h2 class="uc-title"></h2><p class="uc-copy"></p></div><img class="dm-photo" alt="" src="/assets/img/uc07/team.webp"></div>';
    role.querySelector('h2').textContent = D.getElementById('uc-title').textContent;
    role.querySelector('p').textContent = D.querySelector('.r7-hero__lead').textContent;
    journey.parentNode.insertBefore(role, journey);
  }
  var box = role.querySelector('h2').parentNode;
  box.insertAdjacentHTML('afterbegin', '<p class="uc-eyebrow">' + L('Your assignment', 'Ihre Aufgabe') + '</p>');
  box.querySelectorAll('.uc-btn, .uc-live-wrap').forEach(function (x) { x.remove(); });
  var start = D.createElement('button');
  start.type = 'button'; start.className = 'uc-btn dm-go'; start.textContent = L('Start the demo', 'Demo starten');
  box.appendChild(start);
  var back = D.createElement('button');
  back.type = 'button'; back.className = 'dm-back'; back.textContent = L('← Your assignment', '← Ihre Aufgabe');
  journey.insertBefore(back, journey.firstChild);
  function show(demo) {
    role.hidden = demo; journey.hidden = !demo;
    scrollTo(0, 0);
    (demo ? back : start).focus({ preventScroll: true });
  }
  start.addEventListener('click', function () { show(true); });
  back.addEventListener('click', function () { show(false); });
  role.classList.add('is-first'); journey.hidden = true;
})();
