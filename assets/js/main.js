/* Brannons — interactions: reveal-on-scroll, mobile nav, before/after sliders */
(function () {
  // reveal
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // mobile nav
  var nav = document.getElementById('mobileNav');
  document.querySelectorAll('.nav-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      nav.setAttribute('aria-hidden', String(!open));
      document.querySelector('.site-header .nav-toggle').setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
  });
  nav && nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); document.body.style.overflow = ''; });
  });

  // scroll hero — slide per scroll segment (any page with a .shero)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.shero').forEach(function (shero) {
      var slides = shero.querySelectorAll('.slide');
      var rails = shero.querySelectorAll('.rail span');
      var words = shero.querySelectorAll('.caption .word');
      var tags = shero.querySelectorAll('.caption .tag');
      var current = -1;
      function setSlide(i) {
        if (i === current) return;
        current = i;
        slides.forEach(function (s, k) { s.classList.toggle('active', k === i); });
        rails.forEach(function (r, k) {
          r.classList.toggle('done', k < i);
          r.classList.toggle('now', k === i);
          if (k > i) r.classList.remove('done', 'now');
        });
        words.forEach(function (w, k) { w.style.display = k === i ? 'block' : 'none'; });
        tags.forEach(function (t, k) { t.style.display = k === i ? 'block' : 'none'; });
      }
      function onScroll() {
        var rect = shero.getBoundingClientRect();
        var total = shero.offsetHeight - window.innerHeight;
        var progress = Math.min(1, Math.max(0, -rect.top / total));
        var i = Math.min(slides.length - 1, Math.floor(progress * slides.length));
        setSlide(i);
        var cue = shero.querySelector('.scrollcue');
        if (cue) cue.style.opacity = progress > 0.85 ? '0' : '';
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    });
  }

  // before / after slider
  document.querySelectorAll('.ba').forEach(function (ba) {
    function setSplit(clientX) {
      var r = ba.getBoundingClientRect();
      var pct = Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100));
      ba.style.setProperty('--split', pct + '%');
    }
    ba.addEventListener('pointerdown', function (e) {
      ba.setPointerCapture(e.pointerId); setSplit(e.clientX);
      function move(ev) { setSplit(ev.clientX); }
      function up() { ba.removeEventListener('pointermove', move); ba.removeEventListener('pointerup', up); }
      ba.addEventListener('pointermove', move);
      ba.addEventListener('pointerup', up);
    });
  });
})();
