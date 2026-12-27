(function () {
  window.qxjReady = true;
  var root = document.documentElement;
  var KEY = 'qxj.theme';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canObserve = 'IntersectionObserver' in window;

  var demo = document.querySelector('.wanxiang-preview-video');
  var demoToggle = document.querySelector('.wanxiang-preview-toggle');
  if (demo && demoToggle) {
    var userPaused = !!(still || (navigator.connection && navigator.connection.saveData));
    var demoVisible = false, demoLoading = false, english = root.lang === 'en';
    demoToggle.hidden = false;
    var labelDemo = function () { demoToggle.textContent = demo.paused && !(demoLoading && !userPaused) ? (english ? 'Play demo' : '播放演示') : (english ? 'Pause demo' : '暂停演示'); };
    var showDemo = function () { if (demoVisible && !userPaused && !document.hidden) demo.play().then(function () { demo.classList.add('is-playing'); }).catch(function () { userPaused = true; labelDemo(); }); };
    var loadDemo = function () {
      if (demo.src) { showDemo(); return; }
      if (demoLoading) return;
      demoLoading = true; labelDemo();
      fetch(demo.dataset.src).then(function (r) { if (!r.ok) throw new Error('demo unavailable'); return r.blob(); }).then(function (blob) { demoLoading = false; demo.src = URL.createObjectURL(blob); showDemo(); labelDemo(); }).catch(function () { demoLoading = false; userPaused = true; labelDemo(); });
    };
    demo.addEventListener('play', labelDemo);
    demo.addEventListener('pause', labelDemo);
    demoToggle.addEventListener('click', function () { userPaused = !userPaused; if (userPaused) { demo.pause(); labelDemo(); } else { demoVisible = true; loadDemo(); } });
    document.addEventListener('visibilitychange', function () { if (document.hidden) demo.pause(); else if (!userPaused) loadDemo(); });
    if (!canObserve) { demoVisible = true; if (!userPaused) loadDemo(); }
    if (canObserve) {
    new IntersectionObserver(function (entries) {
      demoVisible = entries[0].isIntersecting;
      if (!demoVisible) { demo.pause(); return; }
      if (!userPaused) loadDemo();
    }, { threshold: 0.25 }).observe(demo);
    }
  }

  // Theme
  var toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#000000' : '#ffffff');
    });
  }
  try {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var follow = function (e) {
      var stored = null;
      try { stored = localStorage.getItem(KEY); } catch (err) {}
      if (!stored) root.dataset.theme = e.matches ? 'dark' : 'light';
    };
    if (mq.addEventListener) mq.addEventListener('change', follow);
  } catch (e) {}

  // Only a complete issue or a dated correction can replace the built card.
  var sc = document.querySelector('.signal-card[data-date]');
  if (sc && location.protocol === 'https:' && window.fetch) {
    fetch(location.hostname === 'qinxujunai.github.io' ? '/ai-signal/latest.json' : 'https://qinxujunai.github.io/ai-signal/latest.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var n = d ? [d.number, d.scanned, d.picked, d.minutes] : [];
        var zh = function (v) { return typeof v === 'string' && /[一-鿿]/.test(v); };
        var t = d && d.tldr;
        if (!d || d.degraded !== false || !/^\d{4}-\d\d-\d\d$/.test(d.date) || d.date < sc.dataset.date ||
            (d.date === sc.dataset.date ? d.corrected !== true || n[0] !== +sc.dataset.number : n[0] <= +sc.dataset.number) || d.date > new Date(Date.now() + 28800000).toISOString().slice(0, 10) ||
            new Date(d.date).toISOString().slice(0, 10) !== d.date || d.url !== 'https://qinxujunai.github.io/ai-signal/archive/' + d.date + '.html' ||
            !n.every(function (x) { return Number.isSafeInteger(x) && x > 0; }) || n[1] < n[2] ||
            !zh(d.headline) || !zh(d.intro) || !Array.isArray(t) || t.length !== 3 || !t.every(zh) ||
            new Set(t.map(function (x) { return x.trim(); })).size !== 3) return;
        var m = d.date.split('-');
        var put = function (k, t) { var el = sc.querySelector('.sc-' + k); if (el) { el.textContent = t || ''; el.hidden = !t; } };
        put('when', '第 ' + n[0] + ' 期 · ' + m[0] + ' 年 ' + +m[1] + ' 月 ' + +m[2] + ' 日 周' + '日一二三四五六'[new Date(Date.UTC(+m[0], m[1] - 1, +m[2])).getUTCDay()]);
        put('head', d.headline);
        put('intro', d.intro);
        put('meta', '从 ' + n[1] + ' 条新内容里选了 ' + n[2] + ' 条 · 约 ' + n[3] + ' 分钟读完');
        var items = sc.querySelectorAll('.sc-item');
        for (var i = 0; i < items.length; i++) items[i].lastChild.textContent = t[i];
        sc.dataset.date = d.date;
        sc.dataset.number = n[0];
      })['catch'](function () {});
  }

  // Pre-layout deferred sections during idle time.
  if ('contentVisibility' in root.style) {
    var later = [].slice.call(document.querySelectorAll('.home .show, .home main > .tile:not(.hero)'));
    var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 200); };
    var layOut = function () { var el = later.shift(); if (!el) return; el.style.contentVisibility = 'visible'; idle(layOut, { timeout: 800 }); };
    idle(layOut, { timeout: 800 });
    // A jump within the page needs every section's real height first, or it lands short or long.
    var layAll = function () { var any = later.length; while (later.length) later.shift().style.contentVisibility = 'visible'; return any; };
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (a) layAll(); }, true);
    window.addEventListener('hashchange', function () { var t = document.getElementById(location.hash.slice(1)); if (layAll() && t) t.scrollIntoView(); });
    if (location.hash) layAll();
  }

  // Contact: WeChat can long-press the image; other phones save it and scan from the album.
  var ua = navigator.userAgent;
  var where = /MicroMessenger/i.test(ua) ? 'wechat' : /Android|iPhone|iPad|iPod|Mobile/i.test(ua) ? 'phone' : 'desktop';
  var target = document.querySelector('[data-qr-hint]');
  var text = target && target.getAttribute('data-hint-' + where);
  if (target && text !== null) { target.textContent = text; target.hidden = !text; } // phones: no hint until a tap
  var save = document.querySelector('[data-qr-save]');
  if (save && where !== 'phone') save.hidden = true;
  var copy = document.querySelector('[data-wechat-id]');
  if (copy && where !== 'wechat') {
    copy.hidden = false;
    copy.textContent = copy.getAttribute('data-label-' + where);
    if (where === 'desktop') copy.className = 'more-link';
    copy.addEventListener('click', function () {
      var id = copy.getAttribute('data-wechat-id');
      var done = function () { if (target) { target.textContent = copy.getAttribute('data-copied'); target.hidden = false; } if (where === 'phone') window.location.href = 'weixin://'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(id).then(done, done);
      else done();
    });
  }

  // Save the return location in this tab (docs/back-link.md).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="' + location.origin + '/"]');
    if (!a || a.target) return;
    var spot = a.closest('[id]:not(#film)');
    try { sessionStorage.setItem('qxj.back', location.origin + location.pathname + (spot ? '#' + spot.id : '')); } catch (err) {}
  });

  // Name card: a slight tilt toward the pointer on desktop.
  var card = document.querySelector('[data-tilt]');
  if (card && !still && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
      card.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', function () {
      card.style.removeProperty('--ry');
      card.style.removeProperty('--rx');
    });
  }

  // A creator card is one link: a tap anywhere on it goes to their Douyin, unless the reader is selecting text.
  document.querySelectorAll('.person').forEach(function (card) {
    var link = card.querySelector('.person-go a');
    if (!link) return;
    card.addEventListener('click', function (e) {
      if (e.target.closest('a') || String(window.getSelection && window.getSelection())) return;
      link.click();
    });
  });

  var typed = document.querySelector('.typed');
  if (typed && !still && canObserve) {
    var lines = [];
    try { lines = JSON.parse(typed.getAttribute('data-lines')) || []; } catch (e) {}
    var capsule = typed.parentNode, demoBox = capsule.parentNode;
    var pasted = demoBox.querySelector('.demo-paste');
    var measure = document.createElement('canvas').getContext('2d');
    var line = 0, pos = 0, timer = null, running = false;
    var startCapsule = function () { demoBox.classList.add('is-starting'); pos = 0; if (pasted) pasted.textContent = ''; capsule.classList.remove('is-delivered'); typed.textContent = ''; capsule.style.width = '86px'; timer = setTimeout(step, 550); };
    // Hold to talk (v0.3.12): F2 goes down at the start, stays down while the capsule writes, and comes up at the end.
    var step = function () {
      var chars = Array.from(lines[line]);
      if (pos <= chars.length) {
        var shown = chars.slice(0, pos);
        if (measure) { measure.font = getComputedStyle(typed).font; while (shown.length && measure.measureText(shown.join('')).width > 250) shown.shift(); capsule.style.width = Math.min(312, demoBox.clientWidth, Math.max(86, measure.measureText(shown.join('')).width + 62)) + 'px'; }
        typed.textContent = shown.join('');
        typed.scrollLeft = typed.scrollWidth;
        typed.classList.toggle('long', shown.length < Math.min(pos, chars.length));
        capsule.classList.add('listening');
        pos++;
        timer = setTimeout(step, Math.max(17, 48 - Math.min(31, (chars.length - pos) * 2)));
      } else {
        capsule.classList.remove('listening'); demoBox.classList.remove('is-starting');
        timer = setTimeout(function () { capsule.classList.add('is-delivered'); if (pasted) pasted.textContent = lines[line]; timer = setTimeout(function () { line = (line + 1) % lines.length; startCapsule(); }, 1800); }, 650);
      }
    };
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (visible && !running) { running = true; startCapsule(); }
      if (!visible && running) { running = false; clearTimeout(timer); }
    }, { threshold: 0.4 }).observe(capsule);
  }

  var reveals = document.querySelectorAll('.reveal');
  if (!canObserve) {
    root.classList.remove('motion');
    for (var r = 0; r < reveals.length; r++) reveals[r].classList.add('in');
    return;
  }

  var revealObserver = new IntersectionObserver(function (entries) {
    for (var e = 0; e < entries.length; e++) {
      if (entries[e].isIntersecting) {
        entries[e].target.classList.add('in');
        revealObserver.unobserve(entries[e].target);
      }
    }
  }, { rootMargin: '0px 0px 40px 0px' });
  for (var q = 0; q < reveals.length; q++) revealObserver.observe(reveals[q]);

  // Numbers count up once when they come into view. The real value is already in the HTML.
  var counters = document.querySelectorAll('[data-count]');
  if (!still) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
        var el = entry.target;
        var to = Number(el.getAttribute('data-count'));
        var start = null;
        var tick = function (t) {
          if (start === null) start = t;
          var p = Math.min(1, (t - start) / 1400);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(to * eased).toLocaleString('en-US');
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    for (var n = 0; n < counters.length; n++) countObserver.observe(counters[n]);
  }

  // The statement lights up, character by character, as it scrolls through the middle of the screen.
  var statement = document.querySelector('[data-statement]');
  if (statement) {
    var chars = statement.querySelectorAll('.pull span:not(.clause)');
    var lit = -1;
    var paint = function () {
      var r = statement.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = (vh * 0.85 - r.top) / (vh * 0.55);
      var count = still ? chars.length : Math.max(0, Math.min(chars.length, Math.round(p * chars.length)));
      if (count === lit) return;
      lit = count;
      for (var i = 0; i < chars.length; i++) chars[i].classList.toggle('lit', i < count);
    };
    var queued = false;
    window.addEventListener('scroll', function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; paint(); });
    }, { passive: true });
    window.addEventListener('resize', paint);
    paint();
  }

  // Home: once the big signature scrolls away, the small one in the nav fades in.
  var heroSig = document.querySelector('.home .hero .sig');
  if (heroSig) {
    new IntersectionObserver(function (entries) {
      root.classList.toggle('sig-docked', !entries[0].isIntersecting);
    }, { rootMargin: '-52px 0px 0px 0px' }).observe(heroSig);
  }

  // The nav turns dark while a black tile is under it.
  // At the contact section the card is the way to add him; the nav button would be a second one.
  var contactEl = document.getElementById('contact');
  if (contactEl && canObserve) {
    new IntersectionObserver(function (entries) {
      root.classList.toggle('at-contact', entries[0].isIntersecting);
    }, { rootMargin: '0px 0px -30% 0px' }).observe(contactEl);
  }

  var darks = [].slice.call(document.querySelectorAll('main .dark'));
  if (canObserve) {
    var darkWatch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.under = e.isIntersecting; });
      root.classList.toggle('nav-dark', darks.some(function (d) { return d.under; }));
    }, { rootMargin: '0px 0px -94% 0px' });
    darks.forEach(function (el) { darkWatch.observe(el); });
  }

  // His film in the first screen: the cover shows until Play. One file, his 4K web version, on two hosts.
  var film = document.getElementById('film');
  var filmCover = document.querySelector('[data-film-play]');
  if (film && filmCover) {
    filmCover.hidden = false;
    var hideCover = function () { filmCover.hidden = true; };
    var setLoad = function (on) { film.parentNode.classList.toggle('is-loading', on); };
    film.addEventListener('play', hideCover);
    film.addEventListener('waiting', function () { setLoad(true); });
    film.addEventListener('playing', function () { setLoad(false); });
    film.addEventListener('ended', function () { setLoad(false); });
    // The active host is on src (WeChat's player reads only src, v27.18), the other follows it in data-sources
    // (src/film-hosts.json). The other is used only when the active one cannot be reached at all: an error, or nothing
    // at all (not even the file's header) within 10 s of Play. A slow host is never switched away from (his rule,
    // 2026-10-25). The switch resumes from the same second. scripts/test-player.cjs checks each case.
    var sources = (film.getAttribute('data-sources') || '').split(' ').filter(Boolean);
    var at = 0, guard = 0;
    var last = function () { return at >= sources.length - 1; };
    // Armed by every 'play' (the cover, the native controls) while nothing has arrived; cleared as soon as any bytes
    // arrive ('progress': a slow host is not a dead one), by the file's header and by a pause.
    var arrived = false;
    var arm = function () {
      if (film.readyState > 0 || arrived || last()) return;
      clearTimeout(guard);
      guard = setTimeout(function () { if (film.readyState === 0 && !arrived) next(); }, 10000);
    };
    var next = function () {
      clearTimeout(guard);
      if (last()) { setLoad(false); return; }
      var t = film.currentTime || 0;
      arrived = false;
      film.src = sources[++at];
      film.load();
      if (t) film.addEventListener('loadedmetadata', function () { film.currentTime = t; }, { once: true });
      start();
    };
    var start = function () {
      setLoad(true);
      var p = film.play();
      if (p && p.catch) p.catch(function () { setLoad(false); });
    };
    var loadPlayer = function () {
      if (window.qxjPlayerReady || /MicroMessenger/i.test(navigator.userAgent)) return;
      film.controls = false;
      var s = document.createElement('script');
      s.src = '/assets/player.js?v=2';
      s.async = true;
      s.onerror = function () { film.controls = true; };
      document.head.appendChild(s);
    };
    film.addEventListener('play', arm);
    film.addEventListener('play', loadPlayer, { once: true });
    film.addEventListener('error', next);
    film.addEventListener('progress', function () { arrived = true; clearTimeout(guard); });
    film.addEventListener('loadedmetadata', function () { clearTimeout(guard); });
    film.addEventListener('pause', function () { clearTimeout(guard); setLoad(false); });
    filmCover.addEventListener('click', function () {
      hideCover();
      loadPlayer();
      start();
    });
  }

  // Section tracking for the nav.
  var navLinks = document.querySelectorAll('[data-nav]');
  var current = null;
  var setCurrent = function (id) {
    if (id === current) return;
    current = id;
    for (var k = 0; k < navLinks.length; k++) {
      if (navLinks[k].getAttribute('data-nav') === id) navLinks[k].setAttribute('aria-current', 'true');
      else navLinks[k].removeAttribute('aria-current');
    }
  };
  var sectionObserver = new IntersectionObserver(function (entries) {
    for (var e = 0; e < entries.length; e++) if (entries[e].isIntersecting) setCurrent(entries[e].target.id);
  }, { rootMargin: '-40% 0px -55% 0px' });
  // Home: the nav's sections. Case pages: the sections in the product bar.
  var tracked = ['top', 'work', 'share', 'books', 'contact'];
  for (var n = 0; n < navLinks.length; n++) tracked.push(navLinks[n].getAttribute('data-nav'));
  tracked.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  // 书架: the covers are tabs; one book open at a time. Arrow keys move between covers (WAI-ARIA tabs).
  var shelf = document.querySelector('[data-shelf]');
  if (shelf) {
    var covers = shelf.querySelectorAll('[role="tab"]');
    var openBook = function (i, focus, animate) {
      for (var b = 0; b < covers.length; b++) {
        var on = b === i;
        covers[b].setAttribute('aria-selected', on ? 'true' : 'false');
        covers[b].tabIndex = on ? 0 : -1;
        var panel = document.getElementById(covers[b].getAttribute('aria-controls'));
        panel.hidden = !on;
        panel.classList.remove('opening');
        if (on && animate) {
          void panel.offsetWidth; // restart the cover animation
          panel.classList.add('opening');
        }
      }
      if (focus) { covers[i].focus(); if (covers[i].scrollIntoView) covers[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    };
    for (var bk = 0; bk < covers.length; bk++) {
      (function (i) {
        covers[i].addEventListener('click', function () {
          openBook(i, false, true);
          var still = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
          // Keep the tapped cover in the shelf's view (phones scroll the shelf sideways).
          shelf.scrollTo({ left: covers[i].offsetLeft - (shelf.clientWidth - covers[i].offsetWidth) / 2, behavior: still });
        });
        covers[i].addEventListener('keydown', function (ev) {
          var d = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
          if (ev.key === 'Home') { ev.preventDefault(); openBook(0, true, true); }
          else if (ev.key === 'End') { ev.preventDefault(); openBook(covers.length - 1, true, true); }
          else if (d) { ev.preventDefault(); openBook((i + d + covers.length) % covers.length, true, true); }
        });
      })(bk);
    }
    openBook(0, false);
  }
})();
