// The page's side of online play on our own site: the same Firebase database that the downloads use.
{
  const S = window.SITE, A = window.Account;
  const tell = (...a) => window.indusHear && window.indusHear(...a.map(String));
  const base = () => S.firebase.databaseURL.replace(/\/$/, '');
  const ears = {}, out = {}, turn = {};
  let up = false, n = Math.floor(Math.random() * 1e6), busy = 0;
  const claim = async () => {
    const u = A.user(), id = window.indusMe;
    if (!u || !id) return false;
    const r = await fetch(`${base()}/ids/${id}.json?auth=${await A.token()}`, { method: 'PUT', body: JSON.stringify(u.uid) });
    if (r.ok) return true;
    if (r.status === 401 || r.status === 403) { tell('taken'); await new Promise(f => setTimeout(f, 300)); return claim(); }
    return false;
  };
  const take = (c, path, d) => {
    const p = path.split('/').filter(Boolean);
    if (p.length === 2 && typeof d === 'string') {
      if (p[1] === window.indusMe) return;
      try { const v = JSON.parse(d); tell('msg', c, p[1], p[0].split('~')[0], JSON.stringify(v[1] ?? null)); } catch {}
    } else if (p.length < 2 && d && typeof d === 'object') for (const k in d) take(c, `${path}/${k}`, d[k]);
  };
  const listen = async c => {
    if (!ears[c]) return;
    const es = new EventSource(`${base()}/ch/${c}.json?auth=${await A.token()}`);
    if (!ears[c]) { es.close(); return; }
    ears[c].es = es;
    let first = true;
    const got = e => { const m = JSON.parse(e.data); if (!m) return; if (first && m.path === '/') { first = false; return; } first = false; take(c, m.path, m.data); };
    es.addEventListener('put', got);
    es.addEventListener('patch', got);
    const again = () => { es.close(); if (ears[c]) setTimeout(() => listen(c), 1500); };
    es.addEventListener('cancel', again);
    es.addEventListener('auth_revoked', again);
    es.onerror = again;
  };
  window.indusRoom = async () => {
    if (!A.ready || up) return;
    const go = async () => {
      if (up) return;
      try { if (await claim()) { up = true; tell('up', 1, 'fire'); } else setTimeout(go, 5000); } catch { setTimeout(go, 5000); }
    };
    let asked = false;
    A.onUser(u => { if (u) go(); else if (!asked) { asked = true; A.guest().catch(() => {}); } });
  };
  window.indusSend = (f, c, topic, json) => {
    if (f === 'join') { if (!ears[c]) { ears[c] = {}; listen(c); } }
    else if (f === 'leave') { ears[c] && ears[c].es && ears[c].es.close(); delete ears[c]; }
    else if (f === 'del') (out[c] = out[c] || {})[`${topic}/${window.indusMe}`] = null;
    else {
      let slot = topic;
      if ('vcdk'.includes(topic)) slot += '~' + (turn[topic] = ((turn[topic] || 0) + 1) % 4);
      (out[c] = out[c] || {})[`${slot}/${window.indusMe}`] = `[${++n},${json}]`;
    }
  };
  // whatever piled up goes out together, a few times a second
  setInterval(async () => {
    if (!up || busy > 2) return;
    for (const c of Object.keys(out)) {
      const v = out[c]; delete out[c]; busy++;
      try { await fetch(`${base()}/ch/${c}.json?print=silent&auth=${await A.token()}`, { method: 'PATCH', body: JSON.stringify(v), signal: AbortSignal.timeout(5000) }); } catch { if (ears[c]) out[c] = { ...v, ...(out[c] || {}) }; }
      busy--;
    }
  }, 70);
  // invitations are fetched as well, so they come in time even when the open line has died unnoticed
  setInterval(async () => {
    if (!up || !window.indusMe) return;
    try {
      const c = 'id-' + window.indusMe.toLowerCase();
      const r = await fetch(`${base()}/ch/${c}/call.json?auth=${await A.token()}`, { signal: AbortSignal.timeout(4000) });
      const d = r.ok && await r.json();
      if (d) take(c, 'call', d);
    } catch {}
  }, 3000);

  // rewarded ads through Google's Ad Placement API, only when an AdSense account is set
  if (S.adsense && S.gameAds) {
        const s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous'; s.dataset.adFrequencyHint = '30s';
    if (S.adsTest) s.dataset.adbreakTest = 'on';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + S.adsense;
    let scriptErr = false, activeEnd = null;
    s.onerror = () => { scriptErr = true; if (activeEnd) activeEnd(false); };
    document.head.append(s);
    window.adsbygoogle = window.adsbygoogle || [];
    const push = o => window.adsbygoogle.push(o);
    push({ preloadAdBreaks: 'on', sound: 'on' });
    window.indusAd = name => {
      let done = false, currentEnd = null;
      const end = ok => {
        if (!done) {
          done = true;
          if (activeEnd === end) activeEnd = null;
          window.indusAdDone && window.indusAdDone(ok ? '1' : '0');
        }
      };
      activeEnd = end;
      if (scriptErr) { setTimeout(() => end(false), 0); return true; }
      const t = setTimeout(() => { if (!currentEnd) end(false); }, 12000);
      push({
        type: 'reward',
        name,
        beforeAd() {
          clearTimeout(t);
          try { document.exitPointerLock(); } catch {}
        },
        afterAd() {},
        beforeReward(show) { show(); },
        adDismissed() { currentEnd = true; end(false); },
        adViewed() { currentEnd = true; end(true); },
        adBreakDone() { currentEnd = true; end(false); }
      });
      return true;
    };
    
  }
  // the $5 pass: a code belongs to the first account that enters it
  window.indusPass = async code => {
    let ok = false;
    try {
      const u = A.user(), at = `${base()}/passes/${encodeURIComponent(code)}.json?auth=${await A.token()}`;
      const g = await fetch(at);
      ok = g.ok && (await g.json()) === u.uid;
      if (!ok) ok = (await fetch(at, { method: 'PUT', body: JSON.stringify(u.uid) })).ok;
    } catch {}
    tell('pass', ok ? 1 : 0);
  };
  let stream = null, ctx = null, node = null;
  const voice = (...a) => window.indusVoice && window.indusVoice(...a);
  window.indusMic = async on => {
    if (!on) {
      node && node.disconnect(); stream && stream.getTracks().forEach(t => t.stop()); ctx && ctx.close();
      stream = ctx = node = null;
      return;
    }
    if (stream) return;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
    catch { voice('no', ''); return; }
    ctx = new AudioContext();
    const src = ctx.createMediaStreamSource(stream), step = ctx.sampleRate / 8000;
    node = ctx.createScriptProcessor(4096, 1, 1);
    let acc = 0, n = 0, pos = 0;
    node.onaudioprocess = e => {
      const x = e.inputBuffer.getChannelData(0), out = [];
      for (let i = 0; i < x.length; i++) {
        acc += x[i]; n++; pos++;
        if (pos >= step) { pos -= step; out.push(Math.max(-1, Math.min(1, acc / n)) * 32767 | 0); acc = 0; n = 0; }
      }
      const b = new Uint8Array(new Int16Array(out).buffer);
      let s = '';
      for (const v of b) s += String.fromCharCode(v);
      voice('pcm', btoa(s));
    };
    src.connect(node);
    node.connect(ctx.destination);
  };
}
