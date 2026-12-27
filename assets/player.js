/* Minimalist Apple TV+-style controls for the hero film (#film-watch / #film).
 * Loaded lazily on first play (non-WeChat) so first-screen bytes stay unchanged.
 */
(function () {
  if (window.qxjPlayerReady) return;
  var wrap = document.getElementById('film-watch');
  var film = document.getElementById('film');
  if (!wrap || !film) return;
  window.qxjPlayerReady = true;

  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var L = en
    ? { play: 'Play', pause: 'Pause', mute: 'Mute', unmute: 'Unmute', vol: 'Volume', seek: 'Seek', fs: 'Enter fullscreen', exitFs: 'Exit fullscreen' }
    : { play: '播放', pause: '暂停', mute: '静音', unmute: '取消静音', vol: '音量', seek: '播放进度', fs: '全屏', exitFs: '退出全屏' };

  var CSS = [
    '#film-watch{outline:none;user-select:none;-webkit-user-select:none}',
    '#film-watch:fullscreen{width:100%;height:100%;max-width:none;border-radius:0;background:#000}',
    '#film-watch:-webkit-full-screen{width:100%;height:100%;max-width:none;border-radius:0;background:#000}',
    '#film-watch:fullscreen video{width:100%;height:100%;object-fit:contain}',
    '#film-watch:-webkit-full-screen video{width:100%;height:100%;object-fit:contain}',
    '#film-watch.is-fs.is-idle,#film-watch.is-fs.is-idle video{cursor:none}',
    '#film-watch.is-fs .vp-bar{padding:48px 28px 22px}',
    '.vp-bar{position:absolute;left:0;right:0;bottom:0;z-index:4;padding:34px 16px 12px;background:linear-gradient(transparent,rgba(0,0,0,.78));color:#fff;font:500 12px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC",sans-serif;opacity:1;transition:opacity .25s ease}',
    '#film-watch.is-idle .vp-bar{opacity:0;pointer-events:none}',
    '.vp-seek{position:relative;height:20px;display:flex;align-items:center;cursor:pointer;touch-action:none}',
    '.vp-rail{position:relative;width:100%;height:3px;border-radius:99px;background:rgba(255,255,255,.28);transition:height .15s ease}',
    '.vp-seek:hover .vp-rail,.vp-seek.dragging .vp-rail{height:5px}',
    '.vp-buf,.vp-prog{position:absolute;left:0;top:0;bottom:0;border-radius:99px;pointer-events:none}',
    '.vp-buf{background:rgba(255,255,255,.32);width:0}',
    '.vp-prog{background:#fff;width:0}',
    '.vp-thumb{position:absolute;top:50%;left:0;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.45);transform:translate(-50%,-50%) scale(0);transition:transform .15s ease;pointer-events:none}',
    '.vp-seek:hover .vp-thumb,.vp-seek.dragging .vp-thumb{transform:translate(-50%,-50%) scale(1)}',
    '.vp-tip{position:absolute;bottom:22px;left:0;padding:3px 7px;border-radius:6px;background:rgba(20,20,22,.88);color:#fff;font-size:11px;font-variant-numeric:tabular-nums;transform:translateX(-50%);pointer-events:none;opacity:0;transition:opacity .12s ease;white-space:nowrap}',
    '.vp-seek:hover .vp-tip,.vp-seek.dragging .vp-tip{opacity:1}',
    '.vp-row{display:flex;align-items:center;gap:6px;margin-top:4px}',
    '.vp-btn{appearance:none;border:0;background:transparent;color:#fff;width:32px;height:32px;padding:0;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;opacity:.92;transition:opacity .15s ease,background .15s ease}',
    '.vp-btn:hover{opacity:1;background:rgba(255,255,255,.14)}',
    '.vp-btn:focus-visible{outline:2px solid rgba(255,255,255,.75);outline-offset:1px}',
    '.vp-btn svg{width:18px;height:18px;display:block}',
    '.vp-vol{appearance:none;-webkit-appearance:none;width:68px;height:24px;margin:0 2px 0 -2px;background:transparent;cursor:pointer}',
    '.vp-vol::-webkit-slider-runnable-track{height:3px;border-radius:99px;background:rgba(255,255,255,.32)}',
    '.vp-vol::-webkit-slider-thumb{-webkit-appearance:none;width:11px;height:11px;margin-top:-4px;border-radius:50%;background:#fff}',
    '.vp-vol::-moz-range-track{height:3px;border-radius:99px;background:rgba(255,255,255,.32)}',
    '.vp-vol::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:#fff}',
    '.vp-time{margin-left:4px;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.92);letter-spacing:.01em}',
    '.vp-sp{flex:1}',
    '@media (max-width:600px){.vp-vol{display:none}.vp-bar{padding:28px 10px 8px}}',
    '@media (hover:none){.vp-vol,.vp-tip{display:none}}'
  ].join('');

  if (!document.getElementById('qxj-player-css')) {
    var st = document.createElement('style');
    st.id = 'qxj-player-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  var ICON = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.2v13.6a.8.8 0 0 0 1.22.68l10.6-6.8a.8.8 0 0 0 0-1.36L8.22 4.52A.8.8 0 0 0 7 5.2Z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>',
    vol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 9.5H8l4.5-4v13L8 14.5H4.5z" fill="currentColor" stroke="none"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.8 6.5a8.2 8.2 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 9.5H8l4.5-4v13L8 14.5H4.5z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
    fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/></svg>',
    exitFs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v3.5A1.5 1.5 0 0 1 7.5 9H4M20 9h-3.5A1.5 1.5 0 0 1 15 7.5V4M15 20v-3.5a1.5 1.5 0 0 1 1.5-1.5H20M4 15h3.5A1.5 1.5 0 0 1 9 16.5V20"/></svg>'
  };

  function el(tag, cls, attrs) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (attrs) for (var k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  }
  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    var s = Math.floor(sec), m = Math.floor(s / 60);
    s = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function isFs() {
    var fe = document.fullscreenElement || document.webkitFullscreenElement;
    return fe === wrap || fe === film;
  }

  film.controls = false;
  film.removeAttribute('controls');
  if (!wrap.hasAttribute('tabindex')) wrap.setAttribute('tabindex', '0');

  var bar = el('div', 'vp-bar');
  var seek = el('div', 'vp-seek', { role: 'slider', 'aria-label': L.seek, 'aria-valuemin': '0', 'aria-valuemax': '0', 'aria-valuenow': '0', tabindex: '0' });
  var rail = el('div', 'vp-rail');
  var buf = el('div', 'vp-buf');
  var prog = el('div', 'vp-prog');
  var thumb = el('div', 'vp-thumb');
  var tip = el('div', 'vp-tip');
  tip.textContent = '00:00';
  rail.appendChild(buf); rail.appendChild(prog); rail.appendChild(thumb);
  seek.appendChild(rail); seek.appendChild(tip);

  var row = el('div', 'vp-row');
  var bPlay = el('button', 'vp-btn', { type: 'button', 'aria-label': L.play });
  var bMute = el('button', 'vp-btn', { type: 'button', 'aria-label': L.mute });
  var vol = el('input', 'vp-vol', { type: 'range', min: '0', max: '1', step: '0.02', value: String(film.muted ? 0 : film.volume), 'aria-label': L.vol });
  var time = el('span', 'vp-time');
  var sp = el('span', 'vp-sp');
  var bFs = el('button', 'vp-btn', { type: 'button', 'aria-label': L.fs });

  row.appendChild(bPlay); row.appendChild(bMute); row.appendChild(vol);
  row.appendChild(time); row.appendChild(sp); row.appendChild(bFs);
  bar.appendChild(seek); bar.appendChild(row);
  wrap.appendChild(bar);

  var idleTimer = 0, dragging = false, overBar = false, touchHide = 3000;

  function setIdle(on) { wrap.classList.toggle('is-idle', !!on); }
  function clearIdle() { clearTimeout(idleTimer); idleTimer = 0; }
  function scheduleHide(delay) {
    clearIdle();
    if (film.paused || film.ended || dragging) return;
    idleTimer = setTimeout(function () {
      if (film.paused || film.ended || dragging) return;
      if (isFs() || !overBar) setIdle(true);
    }, delay);
  }
  function wake(delay) {
    setIdle(false);
    scheduleHide(delay || 2200);
  }

  function syncPlay() {
    var paused = film.paused || film.ended;
    bPlay.innerHTML = paused ? ICON.play : ICON.pause;
    bPlay.setAttribute('aria-label', paused ? L.play : L.pause);
    if (paused) { clearIdle(); setIdle(false); }
    else scheduleHide(2200);
  }
  function syncVol() {
    var muted = film.muted || film.volume === 0;
    bMute.innerHTML = muted ? ICON.mute : ICON.vol;
    bMute.setAttribute('aria-label', muted ? L.unmute : L.mute);
    vol.value = muted ? '0' : String(film.volume);
  }
  function syncFs() {
    var on = isFs();
    wrap.classList.toggle('is-fs', on);
    bFs.innerHTML = on ? ICON.exitFs : ICON.fs;
    bFs.setAttribute('aria-label', on ? L.exitFs : L.fs);
    if (!film.paused && !film.ended) wake(2200);
  }
  function syncTime() {
    var dur = isFinite(film.duration) && film.duration > 0 ? film.duration : 0;
    var cur = film.currentTime || 0;
    var pct = dur ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    if (!dragging) {
      prog.style.width = pct + '%';
      thumb.style.left = pct + '%';
    }
    time.textContent = fmt(cur) + ' / ' + fmt(dur);
    seek.setAttribute('aria-valuemax', String(Math.round(dur)));
    seek.setAttribute('aria-valuenow', String(Math.round(cur)));
    if (dur && film.buffered && film.buffered.length) {
      var end = film.buffered.end(film.buffered.length - 1);
      buf.style.width = Math.min(100, Math.max(0, (end / dur) * 100)) + '%';
    }
  }

  function togglePlay() {
    if (film.paused || film.ended) {
      var p = film.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      film.pause();
    }
  }
  function toggleMute() {
    if (film.muted || film.volume === 0) {
      film.muted = false;
      if (film.volume === 0) film.volume = 0.8;
    } else {
      film.muted = true;
    }
    syncVol();
  }
  function toggleFs() {
    if (isFs()) {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      return;
    }
    if (wrap.requestFullscreen) {
      var p = wrap.requestFullscreen();
      if (p && p.catch) p.catch(function () { if (film.webkitEnterFullscreen) film.webkitEnterFullscreen(); });
    } else if (wrap.webkitRequestFullscreen) {
      wrap.webkitRequestFullscreen();
    } else if (film.webkitEnterFullscreen) {
      film.webkitEnterFullscreen();
    }
  }

  function ratioFromEvent(ev) {
    var rect = rail.getBoundingClientRect();
    if (!rect.width) return 0;
    return Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
  }
  function applySeek(r, commit) {
    var dur = isFinite(film.duration) && film.duration > 0 ? film.duration : 0;
    var pct = r * 100;
    prog.style.width = pct + '%';
    thumb.style.left = pct + '%';
    tip.style.left = pct + '%';
    tip.textContent = fmt(r * dur);
    if (commit && dur) film.currentTime = r * dur;
  }

  bPlay.addEventListener('click', function (ev) { ev.stopPropagation(); togglePlay(); wake(2200); });
  bMute.addEventListener('click', function (ev) { ev.stopPropagation(); toggleMute(); wake(2200); });
  bFs.addEventListener('click', function (ev) { ev.stopPropagation(); toggleFs(); wake(2200); });
  vol.addEventListener('input', function () {
    var v = Number(vol.value);
    film.volume = v;
    film.muted = v === 0;
    syncVol();
    wake(2200);
  });

  bar.addEventListener('pointerenter', function () { overBar = true; });
  bar.addEventListener('pointerleave', function () { overBar = false; if (!film.paused && !film.ended) scheduleHide(2200); });

  seek.addEventListener('pointerdown', function (ev) {
    ev.stopPropagation();
    dragging = true;
    seek.classList.add('dragging');
    if (seek.setPointerCapture) seek.setPointerCapture(ev.pointerId);
    clearIdle();
    setIdle(false);
    applySeek(ratioFromEvent(ev), true);
  });
  seek.addEventListener('pointermove', function (ev) {
    var r = ratioFromEvent(ev);
    var dur = isFinite(film.duration) && film.duration > 0 ? film.duration : 0;
    tip.style.left = (r * 100) + '%';
    tip.textContent = fmt(r * dur);
    if (dragging) applySeek(r, true);
  });
  var endDrag = function (ev) {
    if (!dragging) return;
    dragging = false;
    seek.classList.remove('dragging');
    applySeek(ratioFromEvent(ev), true);
    scheduleHide(2200);
  };
  seek.addEventListener('pointerup', endDrag);
  seek.addEventListener('pointercancel', endDrag);

  wrap.addEventListener('pointermove', function (ev) {
    if (ev.pointerType === 'touch') return;
    wake(2200);
  });
  wrap.addEventListener('pointerleave', function (ev) {
    if (ev.pointerType === 'touch') return;
    overBar = false;
    if (!film.paused && !film.ended && !dragging) {
      clearIdle();
      setIdle(true);
    }
  });
  wrap.addEventListener('pointerdown', function (ev) {
    if (bar.contains(ev.target)) { wake(2200); return; }
    if (ev.pointerType === 'touch') {
      if (wrap.classList.contains('is-idle')) wake(touchHide);
      else if (!film.paused && !film.ended) { clearIdle(); setIdle(true); }
      return;
    }
    wake(2200);
  });
  film.addEventListener('click', function (ev) {
    if (ev.pointerType === 'touch') return;
    togglePlay();
  });
  film.addEventListener('dblclick', function (ev) {
    ev.preventDefault();
    toggleFs();
  });

  wrap.addEventListener('keydown', function (ev) {
    var k = ev.key;
    if (k === ' ' || k === 'k' || k === 'K') { ev.preventDefault(); togglePlay(); wake(2200); }
    else if (k === 'ArrowLeft') { ev.preventDefault(); film.currentTime = Math.max(0, (film.currentTime || 0) - 5); syncTime(); wake(2200); }
    else if (k === 'ArrowRight') { ev.preventDefault(); var d = isFinite(film.duration) ? film.duration : 1e9; film.currentTime = Math.min(d, (film.currentTime || 0) + 5); syncTime(); wake(2200); }
    else if (k === 'f' || k === 'F') { ev.preventDefault(); toggleFs(); }
    else if (k === 'm' || k === 'M') { ev.preventDefault(); toggleMute(); wake(2200); }
  });

  film.addEventListener('play', syncPlay);
  film.addEventListener('pause', syncPlay);
  film.addEventListener('ended', syncPlay);
  film.addEventListener('timeupdate', syncTime);
  film.addEventListener('progress', syncTime);
  film.addEventListener('loadedmetadata', syncTime);
  film.addEventListener('durationchange', syncTime);
  film.addEventListener('volumechange', syncVol);
  document.addEventListener('fullscreenchange', syncFs);
  document.addEventListener('webkitfullscreenchange', syncFs);

  syncVol();
  syncTime();
  syncFs();
  syncPlay();
})();
