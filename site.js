/* HOSPRO v2 site behaviour. Each block only runs when its elements are on the page. */
(function () {
  'use strict';
  var d = document, w = window;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header: solid after scrolling, light or dark to match what is under it ---------- */
  var hdr = $('.hdr');
  function hdrState() {
    if (!hdr) return;
    hdr.classList.toggle('solid', w.scrollY > 20);
    var dark = false, el;
    hdr.style.pointerEvents = 'none';
    el = d.elementFromPoint(20, 60);
    hdr.style.pointerEvents = '';
    while (el && el !== d.body) {
      if (el.classList && (el.classList.contains('dark') || el.classList.contains('navy'))) { dark = true; break; }
      if (el.tagName === 'SECTION' || el.tagName === 'FOOTER') break;
      el = el.parentNode;
    }
    if (el && el.tagName === 'FOOTER') dark = true;
    if (d.documentElement.classList.contains('menu-open')) dark = true;
    hdr.classList.toggle('on-dark', dark);
  }
  w.addEventListener('scroll', hdrState, { passive: true });
  w.addEventListener('resize', hdrState);
  hdrState();
  var burger = $('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = d.documentElement.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    d.body.style.overflow = open ? 'hidden' : '';
    hdrState();
  });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { d.documentElement.classList.remove('menu-open'); d.body.style.overflow = ''; }); });

  /* ---------- reveal on scroll ---------- */
  if ('IntersectionObserver' in w && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-r]').forEach(function (el) { io.observe(el); });
  } else { $$('[data-r]').forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- count up ---------- */
  function fmt(n, dec) { return n.toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec }); }
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count')), dec = (el.getAttribute('data-count').split('.')[1] || '').length, t0 = null, dur = 1400;
    if (reduce) { el.textContent = fmt(to, dec); return; }
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(to * e, dec); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in w) {
    var co = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); } }); }, { threshold: 0.4 });
    $$('[data-count]').forEach(function (el) { co.observe(el); });
  }

  /* ---------- sub navigation highlights the section in view ---------- */
  var sub = $$('.subnav a');
  if (sub.length && 'IntersectionObserver' in w) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) sub.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + e.target.id;
          a.classList.toggle('on', on);
          if (on && a.scrollIntoView && a.parentNode.scrollWidth > a.parentNode.clientWidth) a.parentNode.scrollTo({ left: a.offsetLeft - 20, behavior: 'smooth' });
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sub.forEach(function (a) { var t = $(a.getAttribute('href')); if (t) so.observe(t); });
  }

  /* ---------- Ask Host demo ---------- */
  $$('[data-ask]').forEach(function (box) {
    var chat = $('.ah-chat', box), chips = $$('.ah-q', box), busy = false, auto = box.hasAttribute('data-auto'), idx = 0, timer;
    var data = JSON.parse($('script[type="application/json"]', box).textContent);
    function bubble(cls, html) { var b = d.createElement('div'); b.className = 'ah-msg ' + cls; b.innerHTML = html; chat.appendChild(b); chat.scrollTop = chat.scrollHeight; return b; }
    function ask(i) {
      if (busy) return; busy = true; idx = i;
      chips.forEach(function (c, k) { c.classList.toggle('on', k === i); });
      var item = data[i];
      chat.innerHTML = '';
      bubble('me', item.q);
      var t = bubble('bot typing', '<span></span><span></span><span></span>');
      setTimeout(function () {
        t.className = 'ah-msg bot'; t.innerHTML = '';
        var full = item.a, pos = 0, tmp = d.createElement('div');
        if (reduce) { t.innerHTML = full; done(); return; }
        (function type() {
          pos += 3;
          // type through text, jumping over tags whole
          while (pos < full.length && full.lastIndexOf('<', pos) > full.lastIndexOf('>', pos)) pos++;
          t.innerHTML = full.slice(0, pos);
          chat.scrollTop = chat.scrollHeight;
          if (pos < full.length) setTimeout(type, 14); else done();
        })();
        function done() { busy = false; if (item.x) { var x = d.createElement('div'); x.className = 'ah-extra'; x.innerHTML = item.x; t.appendChild(x); chat.scrollTop = chat.scrollHeight; } if (auto) { clearTimeout(timer); timer = setTimeout(function () { ask((idx + 1) % data.length); }, 5200); } }
      }, reduce ? 0 : 900);
    }
    chips.forEach(function (c, k) { c.addEventListener('click', function () { auto = false; clearTimeout(timer); ask(k); }); });
    if ('IntersectionObserver' in w) {
      var started = false, ao = new IntersectionObserver(function (es) { if (es[0].isIntersecting && !started) { started = true; ask(0); } }, { threshold: 0.3 });
      ao.observe(box);
    } else ask(0);
  });

  /* ---------- Life of a fault stepper ---------- */
  $$('[data-flow]').forEach(function (f) {
    var steps = $$('.fl-step', f), cap = $('.fl-cap', f), cur = -1, play = $('.fl-play', f), timer;
    function go(i) {
      cur = Math.max(-1, Math.min(steps.length - 1, i));
      steps.forEach(function (s, k) { s.classList.toggle('done', k < cur); s.classList.toggle('now', k === cur); });
      cap.innerHTML = cur < 0 ? 'Press play, or tap a step.' : '<b>' + (cur + 1) + ' of ' + steps.length + '</b> · ' + steps[cur].getAttribute('data-say');
      f.style.setProperty('--p', ((cur + 1) / steps.length));
    }
    function run() { clearInterval(timer); if (cur >= steps.length - 1) go(-1); play.textContent = 'Pause'; timer = setInterval(function () { if (cur >= steps.length - 1) { clearInterval(timer); play.textContent = 'Replay'; return; } go(cur + 1); }, 1500); }
    play.addEventListener('click', function () { if (play.textContent === 'Pause') { clearInterval(timer); play.textContent = 'Play'; } else run(); });
    $('.fl-prev', f).addEventListener('click', function () { clearInterval(timer); play.textContent = 'Play'; go(cur - 1); });
    $('.fl-next', f).addEventListener('click', function () { clearInterval(timer); play.textContent = 'Play'; go(cur + 1); });
    steps.forEach(function (s, k) { s.addEventListener('click', function () { clearInterval(timer); play.textContent = 'Play'; go(k); }); });
    go(-1);
    if ('IntersectionObserver' in w && !reduce) { var fo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { run(); fo.disconnect(); } }, { threshold: 0.5 }); fo.observe(f); }
  });

  /* ---------- Module explorer ---------- */
  var mx = $('[data-modules]');
  if (mx) {
    var cards = $$('.mod', mx), tabs = $$('.mtab', mx), panel = $('#mpanel'), pbody = $('.mp-body', panel);
    tabs.forEach(function (t) { t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
      var g = t.getAttribute('data-g');
      cards.forEach(function (c) { c.classList.toggle('hide', g !== 'all' && c.getAttribute('data-g') !== g); });
    }); });
    function openMod(c) {
      pbody.innerHTML = $('.mod-more', c).innerHTML;
      panel.classList.add('open'); d.body.style.overflow = 'hidden';
      history.replaceState(null, '', '#' + c.id);
      $('.mp-close', panel).focus();
    }
    function closeMod() { panel.classList.remove('open'); d.body.style.overflow = ''; history.replaceState(null, '', location.pathname); }
    cards.forEach(function (c) { c.addEventListener('click', function () { openMod(c); }); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMod(c); } }); });
    $('.mp-close', panel).addEventListener('click', closeMod);
    $('.mp-bg', panel).addEventListener('click', closeMod);
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) closeMod(); });
    if (location.hash) { var hit = $(location.hash + '.mod'); if (hit) setTimeout(function () { hit.scrollIntoView({ block: 'center' }); openMod(hit); }, 300); }
  }

  /* ---------- Try it: AI proposes, you decide ---------- */
  $$('[data-try]').forEach(function (b) {
    var tabs = $$('.try-tab', b), panes = $$('.try-pane', b);
    tabs.forEach(function (t, k) { t.addEventListener('click', function () {
      tabs.forEach(function (x, j) { x.classList.toggle('on', j === k); }); panes.forEach(function (p, j) { p.classList.toggle('on', j === k); });
    }); });
    panes.forEach(function (p) {
      var rec = $('.try-rec', p);
      $$('[data-act]', p).forEach(function (btn) { btn.addEventListener('click', function () {
        $$('[data-act]', p).forEach(function (x) { x.classList.toggle('on', x === btn); });
        rec.innerHTML = btn.getAttribute('data-rec'); rec.classList.remove('pop'); void rec.offsetWidth; rec.classList.add('pop');
      }); });
    });
  });

  /* ---------- Opportunity calculator (illustrative) ---------- */
  var calc = $('[data-calc]');
  if (calc) {
    var ins = $$('input[type=range]', calc);
    function money(n) { return '£' + Math.round(n / 1000).toLocaleString('en-GB') + 'k'; }
    function upd() {
      var v = {}; ins.forEach(function (i) { v[i.name] = +i.value; var o = $('[data-out="' + i.name + '"]', calc); if (o) o.textContent = i.name === 'adr' ? '£' + i.value : i.name === 'occ' ? i.value + '%' : i.value; i.style.setProperty('--f', ((i.value - i.min) / (i.max - i.min) * 100) + '%'); });
      var roomsRev = v.rooms * v.adr * (v.occ / 100) * 365;
      var scale = v.rooms / 120;
      var lev = {
        rev: roomsRev * 0.02,
        ops: v.staff * 5000,
        admin: 26000,
        labour: 22000 * scale,
        guest: 18000 * scale,
        mkt: 20000 * scale
      };
      var tot = 0; Object.keys(lev).forEach(function (k) { tot += lev[k]; var o = $('[data-l="' + k + '"]', calc); if (o) o.textContent = money(lev[k]); var bar = $('[data-b="' + k + '"]', calc); if (bar) bar.style.width = Math.min(100, lev[k] / 900) + '%'; });
      $('[data-total]', calc).textContent = money(tot);
      $('[data-roomsrev]', calc).textContent = '£' + (roomsRev / 1e6).toFixed(2) + 'm';
    }
    ins.forEach(function (i) { i.addEventListener('input', upd); });
    upd();
  }

  /* ---------- Sticky phone that changes screen as you scroll ---------- */
  var sp = $('[data-scrollphone]');
  if (sp && 'IntersectionObserver' in w) {
    var shots = $$('.sp-shot', sp), items = $$('.sp-item', sp);
    var po = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var k = items.indexOf(e.target); items.forEach(function (x, j) { x.classList.toggle('on', j === k); }); shots.forEach(function (s, j) { s.classList.toggle('on', j === k); }); } });
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.forEach(function (i) { po.observe(i); });
  }

  /* ---------- Day timeline progress ---------- */
  var day = $('[data-day]');
  if (day) {
    var rows = $$('.day-row', day), bar = $('.day-fill', day);
    function dayUpd() {
      var r = day.getBoundingClientRect(), vh = w.innerHeight, p = Math.max(0, Math.min(1, (vh * 0.55 - r.top) / r.height));
      bar.style.height = (p * 100) + '%';
      rows.forEach(function (row) { var rr = row.getBoundingClientRect(); row.classList.toggle('lit', rr.top < vh * 0.6); });
    }
    w.addEventListener('scroll', dayUpd, { passive: true }); dayUpd();
  }

  /* ---------- Contact form: opens an email to HOSPRO with the details filled in ---------- */
  var form = $('#enquiry');
  if (form) {
    $$('.chip', form).forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('on'); c.setAttribute('aria-pressed', c.classList.contains('on')); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, interests = $$('.chip.on', form).map(function (c) { return c.textContent; }).join(', ') || 'Not specified';
      var body = 'Name: ' + f.name.value + '\nHotel or venue: ' + f.venue.value + '\nRooms: ' + (f.rooms.value || '-') + '\nEmail: ' + f.email.value + '\nPhone: ' + (f.phone.value || '-') + '\nInterested in: ' + interests + '\n\n' + f.msg.value;
      location.href = 'mailto:hello@hospro.co.uk?subject=' + encodeURIComponent('Enquiry from ' + (f.venue.value || f.name.value)) + '&body=' + encodeURIComponent(body);
      $('.form-ok', form).hidden = false;
    });
  }
})();
