{
const $ = (s, r = document) => r.querySelector(s), S = window.SITE, A = window.Account;
document.querySelectorAll('[data-name]').forEach(e => e.textContent = S.name);
document.title = `${S.name}: ${S.tagline}`;
if (S.contact) { const m = $('#mailto'); m.hidden = false; m.href = 'mailto:' + S.contact; }

// what each answer is worth: 0 light, 1 middle, 2 strong
const PC = {
  os: ['Operating system', [['Windows 11'], ['Windows 10'], ['Windows 8 or 7', 'old'], ['macOS', 'web'], ['Linux', 'linux']]],
  cpu: ['Processor', [['Intel Celeron, Pentium or Atom', 0], ['Intel Core m3, m5, m7', 0], ['Intel Core i3', 0], ['Intel Core i5, up to 7th generation', 1], ['Intel Core i5, 8th generation or newer', 2], ['Intel Core i7 or i9', 2], ['Intel Core Ultra', 2], ['AMD A series or Athlon', 0], ['AMD Ryzen 3', 1], ['AMD Ryzen 5, 7 or 9', 2]]],
  ram: ['Memory (RAM)', [['4 GB', 0], ['6 GB', 0], ['8 GB', 1], ['12 GB', 1], ['16 GB', 2], ['32 GB or more', 2]]],
  gpu: ['Graphics', [['Intel HD Graphics', 0], ['Intel UHD Graphics', 0], ['Intel Iris Xe or Arc', 1], ['AMD Radeon Vega or integrated', 1], ['NVIDIA GT 710 to GT 1030', 0], ['NVIDIA GTX 750 to GTX 1050 Ti', 1], ['NVIDIA GTX 1060 or better', 2], ['NVIDIA RTX, any', 2], ['AMD RX 460 to RX 560', 1], ['AMD RX 570 or better', 2], ['I do not know', 0]]],
  vram: ['Graphics memory', [['Shared with the system', 0], ['1 or 2 GB', 1], ['3 or 4 GB', 2], ['6 GB or more', 2], ['I do not know', 1]]],
  disk: ['Free space', [['Less than 1 GB', 'full'], ['1 to 5 GB', 2], ['More than 5 GB', 2]]]
};
const MO = {
  os: ['Phone or tablet', [['Android 13 or newer'], ['Android 10 to 12'], ['Android 8 or 9'], ['Older Android', 'web'], ['iPhone or iPad', 'web']]],
  brand: ['Make', [['Samsung'], ['Xiaomi, Redmi or Poco'], ['Vivo or iQOO'], ['Oppo, Realme or OnePlus'], ['Infinix or Tecno'], ['Huawei or Honor'], ['Google Pixel'], ['Apple'], ['Another make']]],
  cpu: ['Processor', [['Snapdragon 8 series', 2], ['Snapdragon 7 series', 1], ['Snapdragon 4 or 6 series', 0], ['Dimensity 8000 or 9000', 2], ['Dimensity 700 to 7000', 1], ['Helio G or P series', 0], ['Exynos', 1], ['Google Tensor', 2], ['Apple A or M chip', 2], ['I do not know', 0]]],
  ram: ['Memory (RAM)', [['3 GB or less', 'small'], ['4 GB', 0], ['6 GB', 1], ['8 GB', 2], ['12 GB or more', 2]]],
  disk: ['Free space', [['Less than 1 GB', 'full'], ['1 to 5 GB', 2], ['More than 5 GB', 2]]]
};
const B = {
  high: ['High, for Windows', ['Full reflections and shadows', 'Full size textures', 'Unzip it, then open LastCity.exe']],
  medium: ['Medium, for Windows', ['Shadows and light reflections', 'Lowers itself when the frame rate drops', 'Unzip it, then open LastCity.exe']],
  low: ['Light, for Windows', ['Made for laptops with Intel graphics', 'More detail: rougher walls, leafy trees, shinier cars', 'Unzip it, then open LastCity.exe'], 'light'],
  classic: ['Classic, for Windows', ['Simple, clean graphics, like the open-world games of twenty years ago', 'About half the triangles of the Light version, so it runs the smoothest', 'The same cities, missions, cars and online play'], 'classic'],
  linux: ['Linux', ['64-bit, like the Medium version', 'Unzip it, then open LastCity.x86_64']],
  android: ['Android', ['Buttons on the screen', 'Shadows on', 'Allow installs from your browser when the phone asks']],
  androidLite: ['Android light', ['Buttons on the screen', 'More detail, for phones with 4 GB of memory', 'Allow installs from your browser when the phone asks'], 'light'],
  androidClassic: ['Classic, for Android', ['Simple, clean graphics, like the open-world games of twenty years ago', 'About half the triangles of the Light version, for small and older phones', 'Allow installs from your browser when the phone asks'], 'classic'],
  play: ['Browser version', ['Nothing to install', 'Works in Chrome, Edge and Safari']]
};
function choose(kind, a) {
  const T = kind === 'pc' ? PC : MO;
  const v = Object.fromEntries(Object.keys(a).map(k => [k, T[k][1].find(o => o[0] === a[k])[1]]));
  if (Object.values(v).includes('full')) return { stop: 'The game needs 1 GB of free space. Delete something, then come back.' };
  if (v.os === 'web') return { b: 'play', why: `There is no download for ${a.os} yet, but the game runs in its browser.` };
  if (v.os === 'old') return { b: 'play', why: 'The download needs Windows 10. The browser version may still work.' };
  if (v.os === 'linux') return { b: 'linux', why: 'One build for every 64-bit Linux. It lowers its own graphics when it has to.' };
  if (kind === 'pc') {
    // the weakest part decides, and graphics count most
    const s = Math.min(v.gpu, v.cpu + 1, v.ram + 1, v.vram + 1);
    const b = s >= 2 && v.ram >= 1 && v.cpu >= 1 ? 'high' : s >= 1 && v.cpu >= 1 ? 'medium' : 'low';
    if (b === 'low') return { b: 'classic', also: 'low', why: `${a.gpu} is a light graphics chip. These two are made for it. Start with Classic, it is the smoothest. Light shows more detail.` };
    return { b, why: b === 'high' ? `${a.gpu} can carry everything the game has.` : 'Your PC sits in the middle: good graphics without the heaviest effects.' };
  }
  if (v.ram === 'small') return { b: 'androidClassic', why: 'With 3 GB of memory the Classic version has the best chance. If the app closes by itself, play in the browser.' };
  const b = Math.min(v.cpu, v.ram) >= 1 ? 'android' : 'androidLite';
  if (b === 'androidLite') return { b: 'androidClassic', also: 'androidLite', why: 'These two are made for phones like yours. Start with Classic, it is the smoothest. Light shows more detail.' };
  return { b, why: 'Your phone is strong enough for shadows.' };
}

// what the browser already knows, so that people have less to look up
function guess(kind) {
  const g = {}, ua = navigator.userAgent, m = navigator.deviceMemory || 0;
  if (kind === 'pc') {
    if (/Windows/.test(ua)) g.os = 'Windows 10'; else if (/Mac OS/.test(ua)) g.os = 'macOS'; else if (/Linux/.test(ua)) g.os = 'Linux';
    let r = '';
    try { const c = document.createElement('canvas').getContext('webgl'), e = c.getExtension('WEBGL_debug_renderer_info'); r = c.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : c.RENDERER); } catch {}
    for (const [k, x] of [[/RTX/, 'NVIDIA RTX, any'], [/GTX 1(0[678]|6)/, 'NVIDIA GTX 1060 or better'], [/GTX/, 'NVIDIA GTX 750 to GTX 1050 Ti'], [/GT \d/, 'NVIDIA GT 710 to GT 1030'], [/Iris|Arc/, 'Intel Iris Xe or Arc'], [/UHD/, 'Intel UHD Graphics'], [/HD Graphics|Intel/, 'Intel HD Graphics'], [/RX (5[7-9]|[6-9])/, 'AMD RX 570 or better'], [/RX/, 'AMD RX 460 to RX 560'], [/Radeon|Vega/, 'AMD Radeon Vega or integrated']]) if (k.test(r)) { g.gpu = x; break; }
    if (/Intel/.test(g.gpu || '')) g.vram = 'Shared with the system';
    if (m && m < 8) g.ram = '4 GB'; else if (m === 8) g.ram = '8 GB';
  } else {
    const v = /Android (\d+)/.exec(ua);
    if (v) g.os = +v[1] >= 13 ? 'Android 13 or newer' : +v[1] >= 10 ? 'Android 10 to 12' : +v[1] >= 8 ? 'Android 8 or 9' : 'Older Android';
    if (/iPhone|iPad/.test(ua)) { g.os = 'iPhone or iPad'; g.brand = 'Apple'; g.cpu = 'Apple A or M chip'; }
    if (/SM-/.test(ua)) g.brand = 'Samsung';
    if (m) g.ram = m <= 2 ? '3 GB or less' : m <= 4 ? '4 GB' : '8 GB';
  }
  return g;
}

// ------------------------------------------------------------ the counter: sign up, PC or phone, the form, the file
const desk = $('#desk');
let me = null, kind = '', saved = null;
const el = (t, p = {}, ...c) => { const e = Object.assign(document.createElement(t), p); e.append(...c); return e; };
const show = (...n) => desk.replaceChildren(...n);
function step() {
  if (!me && A.ready) {
    const b = el('button', { className: 'exit', type: 'button', textContent: 'Create your account', onclick: () => door(true) });
    show(el('h3', { textContent: 'First, an account' }), el('p', { textContent: 'It keeps your device and your download in one place. It takes a name, an email and a password.' }), b);
    return;
  }
  if (!kind) {
    const mk = (k, t, s) => el('button', { type: 'button', onclick: () => { kind = k; step(); } }, t, el('small', { textContent: s }));
    show(el('h3', { textContent: 'What do you play on?' }), el('div', { className: 'pick' }, mk('pc', 'PC or laptop', 'Keyboard, mouse or gamepad'), mk('mobile', 'Mobile', 'Buttons on the screen')));
    if (saved) desk.append(el('p', { className: 'note' }, 'Your last download was for: ' + saved));
    return;
  }
  const T = kind === 'pc' ? PC : MO, g = guess(kind), f = el('form'), box = el('div', { className: 'fields' });
  for (const [k, [t, o]] of Object.entries(T)) {
    const s = el('select', { name: k, required: true }, el('option', { value: '', textContent: 'Choose' }), ...o.map(x => el('option', { textContent: x[0], selected: x[0] === g[k] })));
    box.append(el('label', {}, t, s));
  }
  f.append(box, el('div', { className: 'row' }, el('button', { className: 'exit', textContent: 'Find my version' }), el('button', { type: 'button', className: 'plain', textContent: 'Back', onclick: () => { kind = ''; step(); } })));
  f.onsubmit = e => { e.preventDefault(); give(Object.fromEntries(new FormData(f))); };
  show(el('h3', { textContent: kind === 'pc' ? 'Your PC' : 'Your phone or tablet' }), el('p', { textContent: Object.keys(g).length ? 'We filled in what the browser could tell. Check it, and choose the rest.' : 'Choose what fits best.' }), f);
  desk.querySelector('select').focus({ preventScroll: true });
}
// GitHub takes no file above 100 MB, so the big ones lie there in parts: fetch them all, hand over one file
let joining = false;
async function joined(parts, k) {
  if (joining) return;
  joining = true;
  const word = k.textContent, name = parts[0].split('/').pop().replace(/\.\d+$/, '');
  try {
    const all = [];
    let got = 0;
    for (const u of parts) {
      const r = await fetch(u);
      if (!r.ok) throw new Error(u + ' ' + r.status);
            const full = SIZE[k.dataset.b] ? SIZE[k.dataset.b] * 1e6 : 0, rd = r.body.getReader(), bits = [];
      for (let n = 0; ;) {
        const { done, value } = await rd.read();
        if (done) break;
        bits.push(value); got += value.length;
        if (++n % 20 === 0) k.textContent = full ? Math.min(99, Math.round(got / full * 100)) + ' %' : Math.round(got / 1e6) + ' MB';
      }
      all.push(new Blob(bits));
    }
    const a = el('a', { href: URL.createObjectURL(new Blob(all, { type: 'application/octet-stream' })), download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 120000);
    k.textContent = 'Saved';
    setTimeout(() => { k.textContent = word; }, 6000);
  } catch (e) { console.warn(e); k.textContent = 'Try again'; }
  joining = false;
}
// a link to the file, or, where the page carries the file itself (config.js: grab), a button that puts it together
function fetchKey(b, url, cls) {
  const word = b === 'play' ? 'Play now' : 'Download';
  if (b !== 'play' && S.grab) { const k = el('button', { className: cls, type: 'button', textContent: word }); k.onclick = () => S.grab(b, k); return k; }
  if (Array.isArray(url)) { const k = el('button', { className: cls, type: 'button', textContent: word }); k.dataset.b = b; k.onclick = () => joined(url, k); return k; }
  return url ? el('a', { className: cls, href: url, textContent: word }) : el('button', { className: cls, type: 'button', disabled: true, textContent: 'Coming soon' });
}
const WHO = { high: ['Windows, High', 'Gaming PC: GTX 1060 or better, 16 GB'], medium: ['Windows, Medium', 'Normal PC: Core i5, Ryzen 3, Iris Xe'], classic: ['Windows, Classic', 'Small laptop: Core m3, Celeron, Intel HD graphics. The smoothest'], low: ['Windows, Light', 'Laptop: Core i3 or m3, Intel HD or UHD graphics'], linux: ['Linux', 'Any 64-bit desktop'], android: ['Android', '6 GB of memory or more'], androidLite: ['Android, Light', '4 GB of memory'], androidClassic: ['Android, Classic', '3 or 4 GB of memory, or an older phone. The smoothest'], play: ['Browser', 'iPhone, iPad, Mac, or nothing to install'] };
const SIZE = S.sizes || {};
$('#list').append(...Object.entries(WHO).map(([b, [t, w]]) => el('div', { className: 'file' }, el('div', {}, el('b', { textContent: t }), el('span', { textContent: w })), el('span', { className: 'mb', textContent: SIZE[b] ? SIZE[b] + ' MB' : '' }), fetchKey(b, S.files[b], 'exit small'))));

// the two for small machines, side by side on the page itself
for (const n of document.querySelectorAll('[data-get]')) n.replaceWith((() => { const k = fetchKey(n.dataset.get, S.files[n.dataset.get], 'exit small'); if (!k.disabled) k.textContent = n.textContent; else k.textContent = n.textContent + ', coming soon'; return k; })());

async function give(a) {
  const r = choose(kind, a);
  if (r.stop) { show(el('h3', { textContent: 'Not enough space' }), el('p', { textContent: r.stop }), el('button', { className: 'exit', type: 'button', textContent: 'Change my answers', onclick: step })); return; }
  // not uploaded yet: hand over the best one that is
  const near = { high: 'low', medium: 'low', androidLite: 'androidClassic' }[r.b];
  if (near && !S.files[r.b] && S.files[near]) { r.why = `Your device can run ${B[r.b][0]}, which is coming soon. Until then this one works on it.`; r.b = near; }
  if (me) A.save('users/' + me.uid, { name: (me.displayName || 'Player').slice(0, 40), at: Date.now(), device: { kind, ...a, build: r.b } }).catch(e => console.warn(e));
  const card = b => {
    const [t, l, pic] = B[b], c = el('div', { className: 'result' });
    if (pic) c.append(el('img', { src: `img/${pic}.jpg`, width: 960, height: 540, alt: '' }));
    c.append(el('h3', { textContent: t }), ...(r.also ? [] : [el('p', { textContent: r.why })]), el('ul', {}, ...l.map(x => el('li', { textContent: x }))), fetchKey(b, S.files[b], 'exit'));
    c.dataset.build = b;
    return c;
  };
  const c = r.also ? el('div', {}, el('h3', { textContent: 'Two versions fit your device' }), el('p', { textContent: r.why }), el('div', { className: 'pair' }, card(r.b), card(r.also))) : card(r.b);
  const more = el('p', { className: 'note' }, el('button', { type: 'button', className: 'plain', textContent: 'Change my answers', onclick: step }));
  if (r.b !== 'play' && S.files.play) more.append(' ', el('a', { href: S.files.play, textContent: 'or play in the browser' }));
  show(c, more);
}

// ------------------------------------------------------------ account
const dlg = $('#door'), form = $('#sign');
let fresh = true;
function door(create) {
  fresh = create;
  $('#dh').textContent = $('#go').textContent = create ? 'Create account' : 'Sign in';
  $('#swap').textContent = create ? 'I already have an account' : 'Create an account';
  $('#lname').hidden = !create; $('#lost').hidden = create;
  form.pass.autocomplete = create ? 'new-password' : 'current-password';
  $('#err').textContent = '';
  if (!dlg.open) dlg.showModal();
}
const WHY = { 'auth/email-already-in-use': 'This email already has an account. Sign in instead.', 'auth/invalid-email': 'Check the email address.', 'auth/weak-password': 'Use at least 6 characters for the password.', 'auth/invalid-credential': 'Email or password is wrong.', 'auth/too-many-requests': 'Too many tries. Wait a few minutes.', 'auth/network-request-failed': 'No connection. Check your internet.', 'auth/operation-not-allowed': 'Sign-up with email is not switched on in Firebase yet.' };
form.onsubmit = async e => {
  e.preventDefault();
  const mail = form.mail.value.trim(), pass = form.pass.value, name = form.name.value.trim();
  if (fresh && !name) { $('#err').textContent = 'Choose a player name.'; form.name.focus(); return; }
  if (!mail || pass.length < 6) { $('#err').textContent = !mail ? 'Enter your email.' : WHY['auth/weak-password']; return; }
  $('#go').disabled = true;
  try { if (fresh) await A.signUp(name, mail, pass); else await A.signIn(mail, pass); dlg.close(); form.reset(); entered(A.user()); $('#get').scrollIntoView(); }
  catch (x) { $('#err').textContent = WHY[x.code] || 'That did not work. Try again.'; }
  $('#go').disabled = false;
};
$('#swap').onclick = () => door(!fresh);
$('#lost').onclick = async () => { const m = form.mail.value.trim(); if (!m) { $('#err').textContent = 'Enter your email first.'; return; } try { await A.reset(m); } catch {} $('#err').textContent = 'If this email has an account, a reset link is on its way.'; };
$('#who').onclick = () => me ? A.leave() : A.ready ? door(false) : ($('#get').scrollIntoView());
async function entered(u) {
  me = u && !u.isAnonymous ? u : null;
  $('#who').textContent = me ? `Sign out, ${me.displayName || 'player'}` : A.ready ? 'Sign in' : 'Get the game';
  saved = null;
  if (me) { const d = await A.load('users/' + me.uid).catch(() => null); if (d && d.device && B[d.device.build]) saved = B[d.device.build][0]; }
  step();
}
A.onUser(entered);

if (S.adsense) {
  document.head.append(el('script', { async: true, crossOrigin: 'anonymous', src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + S.adsense }));
}
window.LC = { choose, PC, MO };
}
