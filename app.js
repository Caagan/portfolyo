'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let en = false;
try { en = localStorage.getItem('lang') === 'en'; } catch (e) {}
{ const q = new URLSearchParams(location.search).get('lang'); if (q) en = q === 'en'; }
const t = (tr, eng) => en ? eng : tr;
const p2 = a => a[en ? 1 : 0];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const baslik = s => esc(s).replace(/ (\([^)]*\))$/, ' <span class="altad">$1</span>');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAIL = 'cagan3410@gmail.com', GIT = 'https://github.com/Caagan', CVAD = () => `CV_${en ? 'ENG' : 'TR'}_ÇağanErdemÜstündağ.pdf`, CV = () => 'docs/' + encodeURIComponent(CVAD());
const OLD = { yazilim: 'projelerim', arastirma: 'tezler', projeler: 'oyunlar' };
const framed = (() => { try { return self !== top; } catch (e) { return true; } })();
const MAILTO = `mailto:${MAIL}`, mailAttr = framed ? ' target="_blank" rel="noopener"' : '';
const WKEYS = Object.keys(WORLDS);
let world = 'games';

const lib = () => DATA[en ? 'en' : 'tr'];
const kindOf = id => WKEYS.find(k => DATA.tr[k].some(p => p.id === id));
const find = id => { const k = kindOf(id); return k && lib()[k].find(p => p.id === id); };
const vars = th => th ? `--bg:${th.bg};--ink:${th.ink};--hot:${th.hot};--soft:${th.soft};--on:${th.on}` : '';
const loop = (src, poster = '') => `<video data-loop muted loop playsinline preload="none" src="media/${src}"${poster ? ` poster="media/${poster}"` : ''} aria-hidden="true"></video>`;
const ext = u => /^https?:|\.pdf$|docs\//.test(u) ? ' target="_blank" rel="noopener"' : '';

/* ---------- Üst menü ---------- */
const CIZGI = {
  games: '<path d="M7 8h10a4.5 4.5 0 0 1 4.4 5.4l-.7 3.4a2.2 2.2 0 0 1-3.9.9L15 15.500H9l-1.800 2.200a2.200 2.200 0 0 1-3.900-.900l-.700-3.400A4.500 4.500 0 0 1 7 8Z"/><path d="M8 10.200v3M6.500 11.700h3M15.500 11.700h.010M17.500 11.700h.010"/>',
  code: '<path d="m8.500 8-4.500 4 4.500 4M15.500 8l4.500 4-4.500 4M13.200 6l-2.400 12"/>',
  research: '<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.300 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.300-6 0-8 1.500ZM12 6.500v13"/>',
  voice: '<rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
  cv: '<path d="M6 3.500h8l4 4v13H6ZM14 3.500v4h4M9 12h6M9 15.500h6"/>',
  posta: '<rect x="3.500" y="5.500" width="17" height="13" rx="1.500"/><path d="m4 7 8 6 8-6"/>',
  dal: '<circle cx="7" cy="5.500" r="2"/><circle cx="7" cy="18.500" r="2"/><circle cx="17" cy="8" r="2"/><path d="M7 7.500v9M17 10c0 4-6 2.500-9.500 6.500"/>',
  nota: '<path d="M9 17.500V6l10-2v11.500"/><circle cx="6.500" cy="17.500" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/><path class="sus" d="M4 4l16 16"/>',
  geri: '<path d="M20 12H5M11 5.500 4.500 12l6.500 6.500"/>'
};
Object.assign(CIZGI, EKSIMGE);
const simge = k => `<svg class="sim" viewBox="0 0 24 24" aria-hidden="true">${CIZGI[k]}</svg>`;
function chrome() {
  document.documentElement.lang = en ? 'en' : 'tr';
  $('.skip').textContent = t('İçeriğe geç', 'Skip to content');
  $('#top').innerHTML = `<div class="bar"><a class="brand" href="#giris">Çağan <br>Üstündağ</a><button id="menu" aria-expanded="false" aria-controls="yan">${t('Menü', 'Menu')}</button>
    <div id="yan"><nav aria-label="${t('Bölümler', 'Sections')}">${WKEYS.map(k => `<a href="#${WORLDS[k].slug}" data-k="${k}">${simge(k)}${p2(WORLDS[k].name)}</a>`).join('')}</nav>
    <div class="alt"><a class="btn main" href="#cv" data-k="cv">${simge('cv')}CV</a><a class="btn" href="#iletisim" data-k="contact">${simge('posta')}${t('İletişim', 'Contact')}</a><a class="btn" href="${GIT}" target="_blank" rel="noopener">${simge('dal')}GitHub</a></div>
    <div class="ayar"><button id="muz" data-muz aria-pressed="false">${simge('nota')}<span></span></button><div class="dil" role="group" aria-label="${t('Dil', 'Language')}"><button data-dil="tr" lang="tr" aria-pressed="${!en}">Türkçe</button><button data-dil="en" lang="en" aria-pressed="${en}">English</button></div></div></div></div>`;
  $('#foot').innerHTML = `<div class="wrap"><p>${t('Neden mi bu kadar çok alanla ilgileniyorum? Çünkü', 'Why am I interested in so many fields? Because')} <q>${t('teknoloji tek başına yeterli değildir', 'technology alone is not enough')}</q>. <cite>Steve Jobs, 2011</cite></p></div>`;
  $$('[data-dil]').forEach(b => b.onclick = () => { if (en === (b.dataset.dil === 'en')) return; en = !en; try { localStorage.setItem('lang', en ? 'en' : 'tr'); } catch (e) {} const y = scrollY; chrome(); route(true); scrollTo(0, y); });
  $$('[data-muz]').forEach(b => b.onclick = () => { touched = true; wantMusic = b.getAttribute('aria-pressed') !== 'true'; try { localStorage.setItem('muzik2', wantMusic ? 'acik' : 'kapali'); } catch (e) {} music(); });
  $('#menu').onclick = () => { const o = $('#top').classList.toggle('acik'); $('#menu').setAttribute('aria-expanded', o); };
  $$('#yan a').forEach(l => l.addEventListener('click', () => { $('#top').classList.remove('acik'); $('#menu').setAttribute('aria-expanded', false); }));
  music();
}

/* Tarayıcılar dokunulmadan ses çalmaya izin vermez: müzik ilk dokunuşta başlar, başka ses açılınca susar. */
let wantMusic = true, touched = false;
try { wantMusic = localStorage.getItem('muzik2') !== 'kapali'; } catch (e) {} const bgm = new Audio(); bgm.preload = 'none'; bgm.src = 'media/gece-vardiyasi.mp3'; bgm.loop = true; bgm.volume = .18;
const wake = e => { if (touched || e.target.closest?.('[data-muz]')) return; if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; touched = true; music(); };
for (const n of ['pointerdown', 'pointerup', 'click', 'touchend', 'keydown']) addEventListener(n, wake);
const busy = () => $$('video:not([data-loop]),audio').some(m => !m.paused && !m.ended) || (snd && !snd.paused);
function music() {
  const on = wantMusic; const b = $('#muz'); if (b) { b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? t('Müzik açık', 'Music on') : t('Müzik kapalı', 'Music off'); }
  if (on && !busy() && !document.hidden) bgm.play().then(() => { touched = true; }).catch(() => {}); else bgm.pause();
}
document.addEventListener('play', e => { if (e.target.dataset?.loop === undefined) { $$('video:not([data-loop])').forEach(v => v !== e.target && v.pause()); if (snd) stopSound(); music(); } }, true);
for (const n of ['pause', 'ended']) document.addEventListener(n, e => { if (e.target.dataset?.loop === undefined) setTimeout(music, 60); }, true);
document.addEventListener('visibilitychange', music);

/* Tek tuşla çalan kısa sesler */
let snd = null, sndBtn = null;
function stopSound() { snd?.pause(); sndBtn?.classList.remove('on'); sndBtn?.setAttribute('aria-pressed', 'false'); snd = sndBtn = null; }
function playSound(btn, src, tick) {
  const same = sndBtn === btn; stopSound(); if (same) { music(); return; }
  $$('video:not([data-loop])').forEach(v => v.pause());
  snd = new Audio('media/' + src); sndBtn = btn; btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true');
  snd.onended = () => { stopSound(); tick?.(0); music(); };
  if (tick) snd.ontimeupdate = () => snd && tick(snd.currentTime / snd.duration);
  music(); snd.play().catch(stopSound);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-snd]'); if (b) playSound(b, b.dataset.snd); });
const soundBtns = list => `<div class="sounds">${list.map(([n, f]) => `<button class="sound" aria-pressed="false" data-snd="${f}.mp3">${esc(n)}</button>`).join('')}</div>`;

/* Döngü videoları ekrandayken oynar. Tarayıcı izin vermezse yerine hareketli görsel gelir. */
let motion = !calm;
function swap(v) {
  if (v.dataset.sw || !v.isConnected) return; v.dataset.sw = 1;
  const im = new Image(); im.className = 'loopimg'; im.alt = '';
  im.onload = () => { v.pause(); v.replaceWith(im); }; im.src = 'media/l/' + v.getAttribute('src').split('/').pop().replace('.mp4', '.webp');
}
function start(v) {
  v.muted = v.defaultMuted = true; v.loop = true;
  clearTimeout(v.wd); v.wd = setTimeout(() => { if (v.readyState < 2 && v.dataset.vis) swap(v); }, 8000);
  v.play()?.catch(e => { if (e.name !== 'AbortError') swap(v); });
}
const eye = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { v.dataset.vis = 1; if (motion) start(v); } else { delete v.dataset.vis; v.pause(); } }), { threshold: .2 });
function watch() {
  eye.disconnect(); const vs = $$('video[data-loop]'); vs.forEach(v => { if (!motion) v.preload = 'metadata'; v.onerror = () => swap(v); eye.observe(v); });
  $('#oynat')?.remove();
  if (!motion && vs.length) { const b = document.createElement('button'); b.id = 'oynat'; b.className = 'btn main'; b.textContent = t('Görüntüleri oynat', 'Play the clips'); b.onclick = () => { motion = true; watch(); }; document.body.append(b); }
}
/* Fragman doğrudan açılamazsa bir kez de tamamını indirerek dener. */
document.addEventListener('error', async e => { const son = e.target, v = son.tagName === 'SOURCE' ? son.parentNode : son; if (v.tagName !== 'VIDEO' || v.dataset.loop !== undefined || v.dataset.re || (son.tagName === 'SOURCE' && son.nextElementSibling)) return; v.dataset.re = 1; const u = $('source', v)?.src || v.src; try { const r = await fetch(u); if (!r.ok) throw 0; v.src = URL.createObjectURL(await r.blob()); } catch (x) {} v.insertAdjacentHTML('afterend', `<p class="kucuknot">${t('Video açılmadıysa', 'If the video does not play,')} <a href="${u}" target="_blank" rel="noopener">${t('doğrudan izlemek için tıklayınız', 'click to watch it directly')}</a>.</p>`); }, true);

/* ---------- Ana sayfa ---------- */
const cta = `<div class="row">`;
const ROL = { 'kiyamet-z': ['Parra', 'Parra'], spidey: ['Karakter seslendirme', 'Character voice'], 'barbershop-2': ['Üç karakter', 'Three characters'], doomsday: ['Kalabalık sesleri', 'Crowd voices'], 'angry-birds-3': ['Domuz karakteri', 'A pig'] };
const rol = id => ROL[id] ? p2(ROL[id]) : '';
function layer(k, giris) {
  const w = WORLDS[k];
  const pic = {
    games: `<video data-loop muted loop playsinline poster="media/poster-synthetic-trailer.jpg" src="media/reel.mp4" aria-hidden="true"></video>`,
    code: `<div class="pic phones" aria-hidden="true">${(en ? ['sz-agac-y-en', 'sz-menu-en', 'sz-soz-en'] : ['sz-agac', 'sz-menu', 'sz-soz']).map(m => `<img src="media/${m}.webp" alt="">`).join('')}</div>`,
    research: `<div class="pic veri">${TEZ_KAPAK()}</div>`,
    voice: `<div class="pic credits" aria-hidden="true"><div>${[0, 1].map(() => lib().voice.map(p => `<p><b>${esc(p.title)}</b><span>${esc(rol(p.id))}</span></p>`).join('')).join('')}</div></div>`
  }[k];
  return `${pic}<div class="say"><h1>${giris ? 'Çağan <br>Üstündağ' : p2(w.name)}</h1><p>${p2(giris ? GIRIS : w.line)}</p>${!giris && w.sub ? `<p class="altyazi">${p2(w.sub)}</p>` : ''}${giris ? `<div class="row"><a class="btn main" href="#cv">${t('CV’mi görüntülemek için tıklayınız', 'Click to view my CV')}</a><a class="btn" href="${CV()}" download="${CVAD()}">${t('CV’mi indirmek için tıklayınız', 'Click to download my CV')}</a></div>` : ''}</div>`;
}
function home(k, giris) {
  world = k; document.body.dataset.world = k; document.body.style.cssText = '';
  $('#main').innerHTML = `<section class="stage" aria-label="${p2(WORLDS[k].name)}"><div class="layer ${k}">${layer(k, giris)}</div></section>${!giris && k === 'games' ? `<div class="wrap ustbant">${tersBant()}</div>` : !giris && k === 'code' ? `<div class="wrap ustbant">${sozBant()}</div>` : ''}<div id="work"></div><div class="wrap">${katki(k)}</div>`;
  if (k === 'games') { const g = document.createElement('button'); g.className = 'gizli'; g.setAttribute('aria-label', t('Kovboy Kedi', 'Cowboy Cat')); g.innerHTML = '<img src="media/pa-kovboy.webp" alt="">'; g.onclick = gizliDuello; $('.stage').append(g); }
  work(k, giris); watch(); mark(k); sozDurum();
}
addEventListener('keydown', e => {
  if (!$('.stage') || $('#acilis') || e.ctrlKey || e.metaKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
  const k = WKEYS.find(x => WORLDS[x].key === e.key); if (!k) return;
  const r = $(`#yan [data-k=${k}]`).getBoundingClientRect(); nokta = [r.right, r.top + r.height / 2]; location.hash = WORLDS[k].slug;
});
const facts = p => [p.role, find2(p.id).team, p.year].filter(Boolean).join(', ');
function work(k, giris) {
  const w = WORLDS[k], items = lib()[k];
  let h = giris ? `<div class="wrap head" id="liste"><h2>${p2(w.head)}</h2><p>${p2(w.sub)}</p></div>` : '<div id="liste"></div>';
  if (k === 'games') {
    h += LEAD.map((id, i) => { const p = find(id), x = EXTRA[id]; return `<article class="band ${i % 2 ? 'flip' : ''}" style="${vars(THEMES[id])}"><a href="#${id}"><div class="shot">${loop(x.loop, p.poster)}</div><div class="txt"><h3>${baslik(p.title)}</h3><p class="hook">${esc(p.headline)}</p><small>${esc(facts(p))}</small><span class="go">${t('Oyunu incelemek için tıklayınız', 'Click to see the game')}</span></div></a></article>`; }).join('');
    h += `<div class="more"><div class="wrap"><h2>${t('Diğer oyunlar ve tasarım çalışmaları', 'Other games and design work')}</h2><div class="grid two">${items.filter(p => !LEAD.includes(p.id)).map(tile).join('')}</div></div></div>`;
  } else {
    h += `<div class="wrap" style="padding-bottom:88px"><div class="grid two">${items.map(tile).join('')}</div></div>`;
  }
  $('#work').innerHTML = h;
}
const FIT = ['akbank'];
const kapak = p => KAPAK[p.id] ? KAPAK[p.id]() : `<img loading="lazy" src="media/${p.poster || p.image}" alt="">`;
function tile(p) {
  const x = EXTRA[p.id], fit = FIT.includes(p.id);
  return `<a class="tile" href="#${p.id}"><div class="shot ${fit ? 'fit' : ''}">${x?.loop ? loop(x.loop, p.poster) : kapak(p)}</div><h3>${esc(p.title)}</h3><p>${esc(p.headline || p.summary)}</p><small class="meta">${esc([p.type || p.tag, p.year].filter(Boolean).join(', ').replaceAll(' · ', ', '))}</small><span class="go">${t('İncelemek için tıklayınız', 'Click to see more')}</span></a>`;
}
const turretSounds = () => [[t('Tavla masasında', 'At the backgammon board'), 'tavla-masa'], [t('Lazer değince', 'Hit by a laser'), 'tavla-lazer'], [t('Havaya kaldırılınca', 'Picked up'), 'tavla-elde'], [t('Devrilince', 'Knocked over'), 'tavla-devrilme'], [t('Hedef ararken', 'Searching'), 'tavla-arama']];
const short = s => s.startsWith('From Prediction') ? t('Dijital öz düzenleme makalesi', 'Digital self-regulation paper') : s;

/* ---------- Kaç dakikan var? ---------- */
const mineOf = p => { const x = EXTRA[p.id]; return BLOK[p.id] ? p.headline : x?.did && x.me ? p2(x.me) : p.role && typeof p.contribution === 'string' ? p.contribution : typeof p.contribution === 'string' ? p.contribution.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.') : p.summary; };
const minName = n => n + ' ' + t('dakika', n === 1 ? 'minute' : 'minutes');
let soz = null;
function promise(n, btn, kal) {
  soz = { n, at: Date.now(), done: false, kal: !!kal };
  const go = () => { if (kal) sozDurum(); else location.hash = n === 10 ? 'hepsi' : n + 'dk'; pill(); };
  if (calm) return go();
  const r = btn.getBoundingClientRect(), o = document.createElement('div'); o.className = 'saat'; o.setAttribute('aria-hidden', 'true');
  o.style.setProperty('--x', r.left + r.width / 2 + 'px'); o.style.setProperty('--y', r.top + r.height / 2 + 'px');
  o.innerHTML = `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88"/><circle class="tur" cx="100" cy="100" r="88" pathLength="1" transform="rotate(-90 100 100)"/><line x1="100" y1="100" x2="100" y2="34"/></svg><b>${minName(n)}</b>`;
  document.body.append(o);
  setTimeout(() => { go(); o.classList.add('git'); }, 950); setTimeout(() => o.remove(), 1500);
}
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function pill() {
  let el = $('#soz'); if (!soz) { el?.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'soz'; document.body.append(el); }
  const left = soz.n * 60 - (Date.now() - soz.at) / 1000;
  const txt = soz.done ? t('Sözünüzü tuttunuz', 'You kept your promise') : left > 0 ? `${t('Kalan', 'Left')} ${clock(left)}` : t('Süre doldu, kalıp kalmamak size kalmış', 'Time is up, staying is up to you');
  if (!el.firstChild) { el.innerHTML = `<span></span><button aria-label="${t('Sayacı kapat', 'Close the timer')}">×</button>`; $('button', el).onclick = () => { soz = null; pill(); }; }
  $('span', el).textContent = txt; const say = $('#sozsay'); if (say) { const kal = Math.max(0, left); say.textContent = clock(kal); $('#sozdol').style.strokeDasharray = kal / (soz.n * 60) + ' 1'; }
}
setInterval(() => soz && !soz.done && pill(), 1000);
function endOf(n) {
  const el = $('#son'); if (!el) return;
  new IntersectionObserver((es, io) => { if (!es[0].isIntersecting) return; io.disconnect(); if (!soz || soz.n !== n || soz.done || soz.kal) return;
    const s = (Date.now() - soz.at) / 1000, kept = s <= n * 60; soz.done = kept; pill();
    $('h2', el).textContent = kept ? t('Sözünüzü tuttunuz', 'You kept your promise') : t('Süreyi biraz aştınız', 'You went a little over');
    $('.sozac', el).innerHTML = `<b>${t('Sözünüz', 'You promised')} ${clock(n * 60)}</b><b>${t('Geçen süre', 'You took')} ${clock(s)}</b>`; $('.sozac', el).hidden = false;
  }, { threshold: .6 }).observe(el);
}
/* Sinemadaki gibi ışıklar kararır, soru yazılır. */
function intro() {
  if ($('#acilis')) return;
  const q = t('Portfolyoyu incelemek için kaç dakikanız var?', 'How many minutes do you have to explore this portfolio?');
  let i = 0; const typed = q.split(' ').map(w => `<span class="ke">${[...w].map(c => `<i style="--i:${i++}">${c}</i>`).join('')}</span>`).join(' ');
  const o = document.createElement('div'); o.id = 'acilis'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', q); o.style.setProperty('--n', i);
  o.innerHTML = `<h2 aria-hidden="true">${typed}</h2><div class="sure">${[1, 3, 10].map(n => `<button data-min="${n}"><b>${n}</b>${t('dakika', n === 1 ? 'minute' : 'minutes')}</button>`).join('')}</div><button class="tum">${t('Bütün portfolyoyu görüntülemek için tıklayınız', 'Click here to view the whole portfolio')}</button>`;
  document.body.append(o); document.body.classList.add('karanlik'); for (const x of ['#top', '#main', '#foot']) $(x).inert = true;
  const close = () => { document.body.classList.remove('karanlik'); for (const x of ['#top', '#main', '#foot']) $(x).inert = false; o.classList.add('kapan'); o.inert = true; setTimeout(() => o.remove(), calm ? 0 : 700); removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); }; addEventListener('keydown', key);
  $$('[data-min]', o).forEach(b => b.onclick = () => { if (b.dataset.min === '10') return close(); promise(+b.dataset.min, b); setTimeout(close, calm ? 0 : 900); });
  $('.tum', o).onclick = close; o.tabIndex = -1; o.focus({ preventScroll: true });
}
function brief(n) {
  document.body.dataset.world = world; document.body.style.cssText = '';
  const head = n === 1 ? t('Bir dakikada ben', 'Me in one minute') : t('Üç dakikada ben', 'Me in three minutes');
  $('#main').innerHTML = `<article class="wrap page ozet"><header class="title"><h1 tabindex="-1" aria-label="${head}">${head.split(' ').map((w, i) => `<span class="kel"><i style="--i:${i}">${w}</i></span>`).join(' ')}</h1><p>${t('Oyun yapıyor, yazılım geliştiriyor, araştırıyor ve seslendiriyorum. Her alandan örneklerimi burada inceleyebilirsiniz.', 'I make games, build software, do research and act with my voice. Here you can explore examples of my work from each field.')}</p></header>
    <div class="oz oz${n}">${BRIEF[n].map((id, i) => { const p = find(id), x = EXTRA[id], w = WORLDS[kindOf(id)]; return `<a href="#${id}" style="--i:${i}"><div class="shot ${FIT.includes(id) ? 'fit' : ''}">${n === 3 && x?.loop ? loop(x.loop, p.poster) : kapak(p)}</div><div><small>${p2(w.name)}</small><h2>${esc(short(p.title))}</h2><p>${esc(n === 3 ? mineOf(p) : p.headline || p.summary)}</p></div></a>`; }).join('')}</div>
    ${tersBant()}
    <section class="sec" id="son"><h2>${t('Hepsi bu kadar', 'That is it')}</h2><div class="sozac" hidden></div><p>${t('Başta size kaç dakikanız olduğunu sormamın bir nedeni var. Bu fikir, geliştirdiğim SözümSöz uygulamasından geliyor. Bir uygulamayı açmadan önce kendinize bir süre sözü veriyorsunuz, çıkarken de sözünüzle gerçekte geçen süreyi yan yana görüyorsunuz. Az önce siz de tam olarak bunu denediniz.', 'There is a reason I asked how many minutes you had. The idea comes from SözümSöz, an app I developed. Before opening an app you promise yourself a time, and when you leave you see your promise next to the time you really spent. You have just tried exactly that.')} <a href="#sozumsoz">${t('SözümSöz’ü incelemek için tıklayınız', 'Click to see SözümSöz')}</a></p><div class="row" style="margin-top:22px"><a class="btn main" href="#cv">${t('CV’mi görüntülemek için tıklayınız', 'Click to view my CV')}</a><a class="btn" href="${MAILTO}"${mailAttr}>${t('Bana e-posta göndermek için tıklayınız', 'Click to email me')}</a><a class="btn" href="#hepsi">${t('Bütün içerikler için tıklayınız', 'Click to see everything')}</a></div></section></article>`;
  watch(); mark(''); endOf(n);
}
function everything() {
  document.body.dataset.world = world; document.body.style.cssText = '';
  $('#main').innerHTML = `<article class="wrap page"><header class="title"><h1 tabindex="-1">${t('Bütün içerikler', 'Everything')}</h1><p>${t('Yaptığım her şey tek sayfada.', 'All my work on one page.')}</p></header>${WKEYS.map(k => sec(p2(WORLDS[k].head), `<div class="hep">${lib()[k].map(p => `<a href="#${p.id}"><div class="shot ${FIT.includes(p.id) ? 'fit' : ''}">${kapak(p)}</div><b>${esc(short(p.title))}</b></a>`).join('')}</div>`)).join('')}${sec(t('CV ve iletişim', 'CV and contact'), `<div class="row"><a class="btn main" href="#cv">${t('CV’mi görüntülemek için tıklayınız', 'Click to view my CV')}</a><a class="btn" href="${MAILTO}"${mailAttr}>${MAIL}</a></div>`)}</article>`;
  watch(); mark('');
}

/* ---------- Proje sayfası ---------- */
/* Her tarayıcı kendi açabildiği biçimi seçer: önce MP4, olmazsa WebM. */
const kaynaklar = f => `<source src="media/${f}" type="video/mp4"><source src="media/${f.replace(/\.mp4$/, '.webm')}" type="video/webm">`;
const sec = (h, body, id = '') => `<section class="sec"${id ? ` id="${id}"` : ''}><h2>${h}</h2>${body}</section>`;
const acc = (h, body, open) => `<details${open ? ' open' : ''}><summary>${h}</summary><div>${body}</div></details>`;
function project(id) {
  const k = kindOf(id), p = find(id), x = EXTRA[id] || {}, list = lib()[k], i = list.indexOf(p), next = list[(i + 1) % list.length], prev = list[(i - 1 + list.length) % list.length];
  world = k; document.body.dataset.world = k; document.body.style.cssText = vars(THEMES[id]);
  const game = k === 'games', src = (p.links || []).filter(l => !l[1].startsWith('docs/'));
  const role = p.role ? t('Rolüm', 'My role') : k === 'voice' ? t('Durum', 'Status') : t('Kapsam', 'Context');
  const tools = k === 'voice' ? t('Yapım', 'Production') : ['ito', 'egitim', 'makale'].includes(id) ? t('Kurum', 'Organisation') : t('Araçlar', 'Tools');
  const meta = [[role, p.role || p.credit], [t('Ekip', 'Team'), find2(id).team], [tools, p.tag], [t('Yıl', 'Year'), p.year]].filter(m => m[1]);
  const acts = (DUGME[id] || []).map(([a, b, u], n) => u === 'gdd' ? `<button class="btn ${n ? '' : 'main'}" id="gddac">${t(a, b)}</button>` : u[0] === '@' ? `<button class="btn" data-git="${u.slice(1)}">${t(a, b)}</button>` : `<a class="btn ${n ? '' : 'main'}" href="${esc(ekle(u))}" target="_blank" rel="noopener">${t(a, b)}</a>`);
  let h = `<article class="wrap page"><div class="geribar"><a class="geritus" href="#${WORLDS[k].slug}">${simge('geri')}${p2(GERI[k])}</a></div>
  <header class="title"><h1 tabindex="-1" class="${p.title.replace(/ \(.*/, '').length > 44 ? 'long' : ''}">${baslik(p.title)}</h1><p>${esc(p.headline || p.summary)}</p>${acts.length ? `<div class="row dugme">${acts.join('')}</div>` : ''}${id === 'sozumsoz' ? `<div class="qr"><img src="media/sozumsoz-demo-qr.png" alt="${t('Uygulamanın QR kodu', 'QR code of the app')}"><div><h2>${t('Telefonunuzda deneyin', 'Try it on your phone')}</h2><p class="hik">${t('Kodu telefonunuzun kamerasıyla okutun, uygulama tarayıcınızda açılsın. Kurulum ya da hesap gerekmiyor. Sağ üstteki “Öğretici” düğmesi size uygulamayı tanıtır.', 'Scan the code with your phone’s camera and the app opens in your browser. There is nothing to install and no account. The “Walkthrough” button at the top right shows you around.')}</p></div></div>` : ''}${NOT[id] ? `<p class="kucuknot">${p2(NOT[id])}</p>` : ''}${en && DILNOT[id] ? `<p class="kucuknot">${DILNOT[id]}</p>` : ''}</header>`;
  if (id === 'synthetic') h += tersBant('oyun'); if (id === 'sozumsoz') h += sozBant(true); if (MINI[id]) h += MINI[id].ciz();
  h += p.video ? `<video class="player" id="film" controls playsinline preload="metadata" poster="media/${p.poster}" aria-label="${esc(p.title)} ${t('videosu', 'video')}">${kaynaklar(p.video)}</video>` : x.noCover ? '' : KAPAK[id] ? `<div class="cover kapakli">${KAPAK[id]()}</div>` : `<img class="cover" src="media/${p.image}" alt="${esc(p.imageLabel || p.title)}">`;
  h += `<div class="under"><dl class="meta">${meta.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b.replaceAll(' · ', ', '))}</dd></div>`).join('')}</dl></div>`;
  if (BLOK[id]) { h += BLOK[id]().join(''); if (x.dec) h += kararlar(k, x, p); return bitir(h, k, p, prev, next, game, id); }
  if (game && p.story) h += sec(t('Hikâye', 'Story'), `<p class="hik">${esc(p.story)}</p>`);
  if (x.stats) h += `<section class="sec"><div class="stats" style="margin:0">${x.stats.map(s => `<div><strong>${t(s[0], s[1])}</strong><p>${t(s[2], s[3])}</p></div>`).join('')}</div></section>`;
  if (x.steps) h += sec(t('Bir soru nasıl yanıtlanıyor?', 'How a question gets answered'), `<ol class="adim">${x.steps.map(s => `<li><h3>${t(s[0], s[1])}</h3><p>${t(s[2], s[3])}</p></li>`).join('')}</ol>`);
  const screens = p.demoScreens ? sec(t('Uygulamanın içinden', 'Inside the app'), `<div class="shots">${p.demoScreens.map(([a, b, c]) => `<figure><img loading="lazy" src="media/${b}" alt="${esc(a)}"><figcaption><strong>${esc(a)}.</strong> ${esc(c)}</figcaption></figure>`).join('')}</div>`) : '';
  if (x.screensFirst) h += screens;
  // Kendi ağzımdan ve yaptığım iş
  const did = x.did ? x.did.map(d => [t(d[0], d[1]), t(d[2], d[3])]) : Array.isArray(p.contribution) ? p.contribution : [];
  if (x.me || did.length) h += `<section class="sec">${x.me && !game ? `<p class="quote">${p2(x.me)}</p>` : `<h2>${t('Bu projede ne yaptım?', 'What did I do in this project?')}</h2>${x.me && id !== 'synthetic' ? `<p class="hik">${p2(x.me)}</p>` : ''}`}<div class="did">${did.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div></section>`;
  if (k !== 'games' && (p.detail || typeof p.contribution === 'string')) h += sec(esc(p.storyLabel || t('Çalışma hakkında', 'About the work')), `<p>${esc(p.detail || p.summary)}</p>${typeof p.contribution === 'string' ? `<p><strong>${t('Benim payım:', 'My part:')}</strong> ${esc(p.contribution)}</p>` : ''}`);
  if (p.story && !game) h += sec(t('Hikâye', 'Story'), `<p style="font-size:19px">${esc(p.story)}</p>`);
  if (id === 'tavlaportal') h += EK[id]().join('');
  h += SPECIAL[x.special]?.(p) || '';
  if (EK[id] && id !== 'tavlaportal') h += EK[id]().join('');
  if (x.mech) h += sec(t('Oynanış mekanikleri', 'Gameplay mechanics'), `<div class="mech">${x.mech.map(m => `<div>${loop(m[0])}<h3>${t(m[1], m[2])}</h3><p>${t(m[3], m[4])}</p></div>`).join('')}</div>${id === 'synthetic' ? synAll() : ''}`);
  if (!x.screensFirst) h += screens;
  if (p.examples) h += sec(t('Üç çalışma', 'Three projects'), `<div class="mech">${p.examples.map(e => `<div><img loading="lazy" src="media/${e.image}" alt="${esc(e.caption)}" style="aspect-ratio:16/9;object-fit:contain;background:#fff;width:100%;margin-bottom:14px"><h3>${esc(e.title)}</h3><p>${esc(e.description)}</p><p style="margin-top:8px">${e.links.map(([a, u]) => `<a href="${esc(u)}"${ext(u)}>${esc(a)}</a>`).join('<br>')}</p></div>`).join('')}</div>`);
  if (p.gallery?.length) h += gallery(game ? t('Oyundan kareler', 'From the game') : t('Görseller', 'Images'), p.gallery, p.captions);
  if (p.productionGallery) h += gallery(t('Üretimden çizimler', 'Production art'), p.productionGallery.images, p.productionGallery.captions);
  if (p.samples) h += sec(t('Oyunun sesleri', 'Sounds of the game'), soundBtns(p.samples));
  h += kararlar(k, x, p);
  if (p.linkGroups) h += p.linkGroups.map(([a, ls]) => sec(esc(a), `<ul class="links">${ls.map(([b, u, d]) => `<li><a href="${esc(u)}"${ext(u)}>${esc(b)}</a><br>${esc(d)}</li>`).join('')}</ul>`)).join('');
  const son = x.spoil ? p2(x.spoil) : id === 'restrain' ? p.spoiler[1] : '';
  if (son) h += `<section class="sec sonu"><h2>${id === 'restrain' ? t('Galerinin şifreleri', 'The gallery codes') : t('Hikâye nasıl bitiyor?', 'How does the story end?')}</h2><p>${id === 'restrain' ? t('Oyunu oynamayı düşünüyorsanız bu bölümü açmayın, bütün şifreler burada.', 'Do not open this if you plan to play. All the codes are here.') : t('Bu kısım oyunun sonunu anlatıyor.', 'This part gives away the ending.')}</p><button class="btn main" id="spac" aria-expanded="false">${t('Okumak için tıklayınız', 'Click to read')}</button><p class="hik" id="sptx" hidden>${esc(son)}</p></section>`;
  if (false) h += sec(t('Bağlantılar', 'Links'), `<ul class="links">${src.slice(2).map(([a, u]) => `<li><a href="${esc(u)}"${ext(u)}>${esc(a.replace(/ ?↗/, ''))}</a></li>`).join('')}</ul>`);
  bitir(h, k, p, prev, next, game, id);
}
const kararlar = (k, x, p) => { const notes = x.dec ? x.dec.map(d => [t(d[0], d[1]), t(d[2], d[3])]) : [...(p.process || []), ...(p.designNotes || [])];
  return notes.length ? sec(k === 'games' ? t('Tasarım Kararları', 'Design Decisions') : esc(p.processTitle || t('Nasıl çalışıyor', 'How it works')), notes.map(([a, b], n) => acc(esc(a), `<p>${esc(b)}</p>`, n === 0)).join('')) : ''; };
/* Sayfa sonu: yalnızca yazıyla önceki ve sonraki */
function bitir(h, k, p, prev, next, game, id) {
  const ad = { games: [['Önceki oyunu incelemek için tıklayınız', 'Click for the previous game'], ['Sonraki oyunu incelemek için tıklayınız', 'Click for the next game']], code: [['Önceki projeyi incelemek için tıklayınız', 'Click for the previous project'], ['Sonraki projeyi incelemek için tıklayınız', 'Click for the next project']], research: [['Önceki çalışmayı incelemek için tıklayınız', 'Click for the previous work'], ['Sonraki çalışmayı incelemek için tıklayınız', 'Click for the next work']], voice: [['Önceki yapımı incelemek için tıklayınız', 'Click for the previous title'], ['Sonraki yapımı incelemek için tıklayınız', 'Click for the next title']] }[k];
  const git = (q, lab, c) => `<a class="${c}" href="#${q.id}"><small>${p2(lab)}</small><b>${esc(short(q.title))}</b></a>`;
  h += `<nav class="next" aria-label="${t('Diğer işler', 'Other work')}">${prev === next ? '<span></span>' : git(prev, ad[0], 'onc')}${git(next, ad[1], 'sonr')}</nav></article>`;
  $('#main').innerHTML = h; bindPage(id); watch(); mark(k);
}
const find2 = id => { const p = DATA.tr[kindOf(id)].find(q => q.id === id), m = /^(.*?)\s*\((\d+) kişi\)$/.exec(p.team || ''); return { team: m ? t(`${m[1].replace('Studio', 'Stüdyo')} ekibi (${m[2]} kişilik)`, `${m[1]} team (${m[2]} people)`).replaceAll(' ', '\u00a0') : p.team }; };
const gallery = (title, imgs, caps = []) => sec(title, `<div class="gal" role="group" aria-label="${title}"><div class="buyuk"><button class="ac" aria-label="${t('Görseli büyüt', 'Enlarge the image')}"><img src="media/${imgs[0]}" alt="${esc(caps[0] || '')}"></button>${imgs.length > 1 ? `<button class="ok geri" aria-label="${t('Önceki görsel', 'Previous image')}"></button><button class="ok ileri" aria-label="${t('Sonraki görsel', 'Next image')}"></button>` : ''}</div><p class="alty" aria-live="polite"><span>${esc(caps[0] || '')}</span><b>1 / ${imgs.length}</b></p>${imgs.length > 1 ? `<div class="kucuk">${imgs.map((m, i) => `<button data-i="${i}" data-c="${esc(caps[i] || '')}" aria-label="${esc(caps[i] || i + 1)}" aria-pressed="${!i}"><img loading="lazy" src="media/${m}" alt=""></button>`).join('')}</div>` : ''}</div>`);

function bindPage(id) {
  sozDurum(); if (MINI[id]) miniBitir = MINI[id].bas($('#mini')) || null;
  $('.geritus').onclick = e => { if (listeden) { e.preventDefault(); history.back(); } };
  $$('[data-git]').forEach(b => b.onclick = () => $('#' + b.dataset.git)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }));
  $$('.gal').forEach(g => { const th = $$('.kucuk button', g), im = $('.ac img', g); let n = 0;
    const go = i => { n = (i + th.length) % th.length; const b = th[n]; im.src = $('img', b).src; im.alt = b.dataset.c; if (!calm) im.animate([{ opacity: .2 }, { opacity: 1 }], 260); $('.alty span', g).textContent = b.dataset.c; $('.alty b', g).textContent = `${n + 1} / ${th.length}`; th.forEach((q, j) => q.setAttribute('aria-pressed', j === n)); };
    th.forEach((b, i) => b.onclick = () => go(i)); if (th.length) { $('.geri', g).onclick = () => go(n - 1); $('.ileri', g).onclick = () => go(n + 1); g.onkeydown = e => { if (e.key === 'ArrowLeft') go(n - 1); if (e.key === 'ArrowRight') go(n + 1); }; }
    $('.ac', g).onclick = () => { const d = document.createElement('dialog'); d.innerHTML = `<img src="${im.src}" alt="${esc(im.alt)}"><form method="dialog"><span>${esc(im.alt)}</span><button class="btn">${t('Kapat', 'Close')}</button></form>`; document.body.append(d); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); d.showModal(); }; });
  $$('.tek img,.mech img,.shots img,.mahalle img,.gecis img').forEach(im => { im.classList.add('buyur'); im.tabIndex = 0; im.setAttribute('role', 'button'); const ac = () => { const d = document.createElement('dialog'), y = im.closest('figure,li,div')?.querySelector('figcaption,h3')?.textContent || im.alt; d.innerHTML = `<img src="${im.src}" alt="${esc(im.alt)}"><form method="dialog"><span>${esc(y)}</span><button class="btn">${t('Kapat', 'Close')}</button></form>`; document.body.append(d); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); d.showModal(); }; im.onclick = ac; im.onkeydown = e => { if (e.key === 'Enter') ac(); }; });
  if ($('#gddac')) $('#gddac').onclick = () => { const d = document.createElement('dialog'), x = EXTRA[id]; d.className = 'okuma'; d.style.cssText = vars(THEMES[id]); d.innerHTML = `<form method="dialog"><b>${esc(find(id).title)} GDD</b>${GDDPDF[id] ? `<a class="btn" href="${ekle(GDDPDF[id])}" target="_blank" rel="noopener">${t('PDF olarak açmak için tıklayınız', 'Click to open as PDF')}</a>` : ''}<button class="btn main">${t('Kapat', 'Close')}</button></form><div class="gdd" tabindex="0">${x.gdd === 'syn' ? `<p><b>${t('Bu belge hikâyenin sonunu da anlatıyor.', 'This document gives away the ending.')}</b></p>` : ''}${GDD[x.gdd + (en ? '_en' : '_tr')]}</div>`; document.body.append(d); d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); d.showModal(); };
  if ($('#spac')) $('#spac').onclick = e => { const x = $('#sptx'); x.hidden = !x.hidden; e.target.setAttribute('aria-expanded', !x.hidden); e.target.textContent = x.hidden ? t('Okumak için tıklayınız', 'Click to read') : t('Gizlemek için tıklayınız', 'Click to hide'); if (!x.hidden && !calm) x.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 600, easing: 'cubic-bezier(.6,0,.2,1)' }); };
  if ($('.evrim')) { let tm; const pick = (n, first) => { const m = HARITA[n], sh = $('.evrim .shot'), old = $$('img', sh), im = new Image(); im.src = `media/harita-${m[0]}.webp`; im.alt = t('Haritanın üstten planı', 'Plan of the map'); if (!first) im.className = 'in'; sh.append(im); setTimeout(() => old.forEach(o => o.remove()), calm ? 0 : 700); $('#evt').innerHTML = `<b>${m[3].toLocaleString(en ? 'en' : 'tr')}</b> ${t('parça', 'blocks')} <b>${m[4]}</b> ${t('taret', 'turrets')}`; };
    HARITA.forEach(m => { new Image().src = `media/harita-${m[0]}.webp`; });
    if (calm) pick(HARITA.length - 1, true); else { pick(0, true); const run = () => { clearInterval(tm); let n = 0; pick(0); const ileri = () => { if (++n >= HARITA.length || !$('.evrim')) return clearInterval(tm); pick(n); if (n === 2) { clearInterval(tm); tm = setInterval(ileri, 1500); } }; tm = setInterval(ileri, 350); }; $('#yeniden').onclick = run; new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: .5 }).observe($('.evrim .shot')); } }
  if ($('.city')) { const pick = n => { $$('.city button').forEach((b, i) => b.setAttribute('aria-pressed', i === n)); const l = SYN_LEVELS[n], boss = l[7].split('|'); $('.cityinfo').innerHTML = [[t('Çevre', 'Setting'), t(l[3], l[4])], [t('Kolun yeni formu', 'New arm form'), t(l[5], l[6])], [t('Bölüm sonu', 'End of level'), boss[en ? 1 : 0] || boss[0]]].map(([a, b]) => `<div><b>${a}</b><p>${esc(b)}</p></div>`).join(''); }; $$('.city button').forEach((b, i) => b.onclick = () => pick(i)); pick(0); }
  if ($('.forms')) { const pick = (n, first) => { const f = FORMS[n], el = $('.forms'); el.style.cssText = `--fc:${f.c};--fk:${f.k};--fa:${f.a}`; $$('.formbtns button').forEach((b, i) => b.setAttribute('aria-pressed', i === n)); const sh = $('.formview .shot'), old = $$('img', sh), im = new Image(); im.src = 'media/' + f.img; im.alt = p2(f.name); if (!first) im.className = 'in'; sh.append(im); setTimeout(() => old.forEach(o => o.remove()), calm ? 0 : 720); $('#fname').textContent = p2(f.name); $('#fsoul').textContent = p2(f.soul); $('#fcan').textContent = p2(f.can) + '. ' + p2(f.cannot) + '.'; $$('.power span b').forEach(b => b.textContent = f.v + ' / 10'); $$('.power i').forEach(b => b.style.setProperty('--w', f.v * 10 + '%')); }; $$('.formbtns button').forEach((b, i) => b.onclick = () => pick(i)); pick(0, true); }
  if ($('.route')) { const pick = (n, user) => { const r = RE_ROUTE[n]; $$('.route li button').forEach((b, i) => b.setAttribute('aria-pressed', i === n)); $('.route .shot').innerHTML = `<img src="media/${r[4]}" alt="${t(r[0], r[1])}">`; $('#rtext').textContent = t(r[2], r[3]); if (user) playSound($$('.route li button')[n], r[5] + '.mp3'); }; $$('.route li button').forEach((b, i) => b.onclick = () => pick(i, true)); pick(0); }
  if ($('#trf')) { const pick = n => { $$('#trf .row button').forEach((b, i) => { b.setAttribute('aria-pressed', i === n); b.classList.toggle('main', i === n); }); $('#trres').innerHTML = TIMERIFT_COUNTS[n].map(([q, tot, o]) => `<div><h3 style="font-size:17px;margin-bottom:14px">${esc(p2(q))}</h3>${poll((o.every(q => /^\d$/.test(q[0][0])) ? [...o].sort((q, z) => z[0][0] - q[0][0]).map(q => [[q[0][0] + ' puan', q[0][0] + ' points'], q[1]]) : o).map(([a, c]) => [p2(a), c, tot]))}</div>`).join(''); }; $$('#trf .row button').forEach((b, i) => b.onclick = () => pick(i)); pick(0); }
}
/* Synthetic Bloodline'ın yerçekimi mekaniği: sayfanın kendisi ters döner. */
const tersBant = (nerede) => `<section class="kosu" id="tersbant"><div class="kgok" aria-hidden="true"></div><img class="kiz" src="media/ko-kiz.webp" alt=""><div class="balon"><h2>${t('Tavanda da koşabilirim, izleyin!', 'I can run on the ceiling too. Watch me!')}</h2><p>${nerede === 'oyun' ? t('Son dövüşte yerçekimi böyle ters dönüyor.', 'This is how gravity flips in the final fight.') : t('Synthetic Bloodline oyununun son seviyesinde yerçekimi tıpkı buradaki gibi değişiyor ve ekran ters dönüyor.', 'In the last level of Synthetic Bloodline, gravity changes just like it does here and the screen turns upside down.')}</p><div class="row"><button class="btn main" id="ters">${t('Yerçekimini çevirmek için tıklayınız', 'Click to flip gravity')}</button>${nerede === 'oyun' ? '' : `<a class="blink" href="#synthetic">${t('Oyunu incelemek için tıklayınız', 'Click to see the game')}</a>`}</div></div></section>`;
document.addEventListener('click', e => { if (e.target.closest('#ters, .kiz')) flip(); });
/* SözümSöz'ün fikri: bu sayfada kalacağınız süre için kendinize söz verin. */
const kadran = (oran, ic, ek = '') => `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="dol" ${ek} cx="60" cy="60" r="52" pathLength="1" style="stroke-dasharray:${oran} 1" transform="rotate(-90 60 60)"/></svg>${ic}`;
const sozBant = (proje) => `<section class="bant" id="sozbant"><div class="byazi"><h2>${t('Kendinize bir süre sözü verin', 'Promise yourself a time')}</h2><p>${proje ? t('SözümSöz bir uygulamayı açmadan önce “Kaç dakika kalacaksınız?” diye soruyor. Bir süre seçip bu fikri burada deneyebilirsiniz.', 'Before you open an app, SözümSöz asks “How many minutes will you stay?”. Choose a time and try the idea right here.') : t('Geliştirdiğim SözümSöz, bir uygulamayı açmadan önce “Kaç dakika kalacaksınız?” diye soruyor. Bu sayfa için bir süre seçip deneyebilirsiniz.', 'Before you open an app, SözümSöz, which I developed, asks “How many minutes will you stay?”. Choose a time for this page and try it.')}</p>${proje ? '' : `<a class="blink" href="#sozumsoz">${t('Projeyi incelemek için tıklayınız', 'Click to see the project')}</a>`}</div><div class="bsag row">${[2, 5, 10].map(n => `<button class="kadran" data-soz="${n}" aria-label="${minName(n)}">${kadran(n / 10, `<b>${n}</b><span>${t('dakika', 'minutes')}</span>`)}</button>`).join('')}</div></section>`;
function sozDurum() { const el = $('#sozbant'); if (!el || !soz || !soz.kal) return;
  $('h2', el).textContent = t(`Kendinize ${soz.n} dakika söz verdiniz`, `You promised yourself ${minName(soz.n)}`);
  $('p', el).textContent = t('Kalan süreyi saatten izleyebilirsiniz. Sayfadan ayrılırken “Bitirdim” düğmesine tıkladığınızda sözünüzle gerçek süreyi yan yana görebilirsiniz.', 'You can follow the time left on the clock. Click “I am done” when you leave to compare your promise with the real time.');
  $('.bsag', el).innerHTML = `<div class="kadran">${kadran(1, `<b id="sozsay">${clock(soz.n * 60)}</b>`, 'id="sozdol"')}</div><button class="btn main" data-bitti>${t('Bitirdim', 'I am done')}</button>`; }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-soz]'); if (b) { promise(+b.dataset.soz, b, true); return; }
  if (e.target.closest('[data-bitti]') && soz) { const el = $('#sozbant'), sn = (Date.now() - soz.at) / 1000, tut = sn <= soz.n * 60;
    $('h2', el).textContent = tut ? t('Sözünüzü tuttunuz', 'You kept your promise') : t('Süreyi biraz aştınız', 'You went a little over');
    $('p', el).textContent = t(`Sözünüz ${clock(soz.n * 60)}, geçen süre ${clock(sn)}. SözümSöz her uygulama için bu karşılaştırmayı yapıyor ve zamanla sizi tanıyor.`, `You promised ${clock(soz.n * 60)} and took ${clock(sn)}. SözümSöz makes this comparison for every app and gets to know you over time.`);
    $('.bsag', el).innerHTML = `<button class="btn" data-yine>${t('Yeniden denemek için tıklayınız', 'Click to try again')}</button>`; soz = null; pill(); }
  if (e.target.closest('[data-yine]')) $('#sozbant').outerHTML = sozBant(!!$('.geribar'));
});
let flipT;
function flip() {
  const m = $('#main'), k = $('.kosu'), on = !document.body.classList.contains('ters'); clearTimeout(flipT); k?.classList.toggle('ust', on);
  const don = () => { if (on) m.style.transformOrigin = `50% ${innerHeight / 2 - m.getBoundingClientRect().top}px`; document.body.classList.toggle('ters', on); if (on) flipT = setTimeout(flip, 5000); };
  if (on && k && !calm) flipT = setTimeout(don, 480); else don();
}
addEventListener('keydown', e => { if ((e.key === 't' || e.key === 'T') && $('#ters') && !e.ctrlKey && !e.metaKey && !e.altKey) flip(); });
const poll = rows => `<div class="poll">${rows.map(([a, n, m]) => `<div><span>${esc(a)}</span><b>${n}/${m}</b><i style="--w:${n / m * 100}%"></i></div>`).join('')}</div>`;

/* ---------- Oyunlara özel bölümler ---------- */
const SPECIAL = {
  portal: p => ''
    + sec(t('Harita nasıl büyüdü?', 'How the map grew'), `<p style="margin-bottom:22px">${t('Altı parçadan oluşan boş bir odayla başladım. On hafta sonra harita 1.839 parçaya ve 13 tarete ulaştı. Aşağıdaki plan, haritayı yaptığım Hammer programındaki eski kayıtlarımdan çizildi.', 'I started with an empty room of six blocks. Ten weeks later the map had 1,839 blocks and 13 turrets. The drawing comes from the Hammer files I saved along the way.')}</p><div class="evrim"><div class="shot"></div><div class="evalt"><p id="evt"></p>${calm ? '' : `<button class="btn" id="yeniden">${t('Yeniden oynat', 'Play again')}</button>`}</div></div>`)
    + `<span id="taretler"></span>` + sec(t('Türkçe konuşan taretler', 'Turrets that speak Turkish'), `<div class="clips">${p.clips.map(c => `<div><video controls playsinline preload="none" poster="media/taret-${c[0]}.jpg" aria-label="${esc(t(c[1], c[3]))}">${kaynaklar(`taret-${c[0]}.mp4`)}</video><h3>${esc(t(c[1], c[3]))}</h3><p>${esc(t(c[2], c[4]))}</p></div>`).join('')}</div><h3 style="margin:48px 0 16px">${t('Yalnızca sesleri dinle', 'Listen to the voices alone')}</h3>${soundBtns(turretSounds())}`),
  synthetic: p => `<span id="arastirma"></span>` + sec(t('Ana karakterimiz neden ampute bir kadın?', 'Why is our lead a woman with an amputated arm?'), `<p class="hik">${t('Oyuna başlamadan önce ekipçe şunu sorduk: oyunlarda kimler başrolde? Araştırınca kadınların az, engelli karakterlerin ise neredeyse hiç olmadığını gördük. Nyra’yı bu yüzden yarattık.', 'Before starting, our team asked who gets to be the hero in games. We found few women and almost no disabled characters. That is why we created Nyra.')}</p>
      <h3 class="alt3">${t('Kadın başrol ne kadar az?', 'How rare are women in the lead?')}</h3><div class="stats"><div><strong>${t('%5', '5%')}</strong><p>${t('E3, dünyanın en büyük oyun fuarlarından biriydi. 2019’da tanıtılan 126 oyunun yalnızca 6’sında başrol tek başına bir kadındı.', 'E3 was one of the world’s biggest game shows. Of the 126 games shown in 2019, only 6 had a woman alone in the lead.')}</p></div><div><strong>${t('%6', '6%')}</strong><p>${t('1985 ile 2022 arasında çıkan 150 popüler oyunun yalnızca %6’sında tek ana karakter kadındı.', 'Among 150 popular games released from 1985 to 2022, only 6% had a woman as the single main character.')}</p></div></div>
      <h3 class="alt3">${t('Engelli karakterler neredeyse yok', 'Disabled characters are almost absent')}</h3><div class="stats"><div><strong>${t('%0,1', '0.1%')}</strong><p>${t('Fiziksel engeli gösterilen oyun karakterlerinin oranı. Yani yaklaşık bin karakterden biri.', 'Share of game characters shown with a physical disability. That is about one in a thousand.')}</p></div><div><strong>${t('%31', '31%')}</strong><p>${t('Aynı araştırmaya göre bir engeli olan oyuncuların oranı. Oynayanların neredeyse üçte biri kendini ekranda göremiyor.', 'Share of players with a disability in the same study. Almost a third of players do not see themselves on screen.')}</p></div></div>
      <h3 class="alt3">${t('Biz de 24 oyuncuya sorduk', 'We also asked 24 players')}</h3>${poll([[t('“Oyunlarda ana karakter genellikle erkek.”', '“The main character is usually a man.”'), 23, 24], [t('“Engelli karakterlere yeterince yer verilmiyor.”', '“Disabled characters do not get enough space.”'), 21, 24], [t('“Kadın karakterle oynamayı tercih ederim.”', '“I prefer to play as a woman.”'), 21, 24], [t('İyi bir temsil örneği olan bir oyun sayamadı', 'Could not name a game with good representation'), 21, 24]])}
      <h3 class="alt3">${t('Sonuç: Nyra', 'The result: Nyra')}</h3><p class="hik">${t('Nyra kurtarılmayı bekleyen biri değil. Kendi hatasının peşine düşen bir robot mühendisi. Oyunun bütün dövüş sistemi de onun protez kolunun üzerine kurulu.', 'Nyra is not waiting to be saved. She is a robotics engineer who sets out to face her own mistake, and the entire combat system is built on her prosthetic arm.')}</p>
      <div style="margin-top:30px">${acc(t('Anketin bütün sonuçları (11 grafik)', 'All survey results (11 charts)'), `<div class="shots">${p.survey.images.map((s, i) => `<figure><img loading="lazy" src="media/${s}" alt="${esc(p.survey.captions[i])}"><figcaption>${esc(p.survey.captions[i])}</figcaption></figure>`).join('')}</div>`)}${acc(t('Kaynaklar', 'Sources'), `<ul class="links"><li><a href="https://feministfrequency.com/2019/06/14/gender-breakdown-of-games-featured-at-e3-2019/" target="_blank" rel="noopener">Feminist Frequency, E3 2019</a></li><li><a href="https://www.digitaljournal.com/entertainment/pixelated-ceiling-only-6-percent-of-video-games-feature-a-female-protagonist/article" target="_blank" rel="noopener">${t('Digital Journal, 150 oyunluk inceleme', 'Digital Journal, review of 150 games')}</a></li><li><a href="https://geenadavisinstitute.org/wp-content/uploads/2024/01/2023-GDI-Gaming-Report-v2.pdf" target="_blank" rel="noopener">Geena Davis Institute, 2023</a></li></ul>`)}</div>`),
  elements: () => `<section class="sec"><h2>${t('Üç form, üç farklı yetenek', 'Three forms, three sets of abilities')}</h2><div class="forms"><div class="formview"><div class="shot"></div><div class="forminfo" aria-live="polite"><h3 id="fname"></h3><p id="fsoul"></p><div class="power"><span>${t('Koşu', 'Speed')} <b></b></span><i></i><span>${t('Zıplama', 'Jump')} <b></b></span><i></i></div><p id="fcan"></p><div class="formbtns" role="group" aria-label="${t('Form seç', 'Choose a form')}">${FORMS.map(f => `<button>${p2(f.name)}</button>`).join('')}</div></div></div></div>
    <p style="margin-top:22px">${t('Su ile Karanlık arasında geçiş yaparsanız aynı yerin iki hâlini görebilirsiniz. Hız ve zıplama değerleri tasarım belgemizden.', 'Switch between Water and Dark: both frames come from the same spot in the game. Values follow the scale in our design document.')}</p></section>`
    + sec(t('Oyunun sekiz bölümü', 'The eight levels'), `<ol class="lvls">${EL_LEVELS.map(([f, a, b], i) => { const x = FORMS.find(z => z.id === f); return `<li style="background:${x.kutu || x.c};color:${x.kutu ? '#fff' : x.k}"><b>${i + 1}. ${p2(x.name)}</b>${t(a, b)}</li>`; }).join('')}</ol>`),
  restrain: () => sec(t('Çıkışa giden yol, adım adım', 'Follow the way out step by step'), `<p style="margin-bottom:24px">${t('Bir durağa tıkladığınızda o odayı görebilir ve sesini duyabilirsiniz.', 'Pick a stop to see the room and hear it.')}</p><div class="route"><ol>${RE_ROUTE.map((r, i) => `<li><button>${i + 1}. ${t(r[0], r[1])}</button></li>`).join('')}</ol><div><div class="shot"></div><p id="rtext" aria-live="polite"></p></div></div>`),
  paw: () => sec(t('Oynanabilir iki karakter', 'Two playable characters'), `<img class="pixel" loading="lazy" src="media/paw-characters.webp" alt="${t('Karakter seçme ekranı', 'Character selection screen')}" style="max-height:560px;object-fit:contain;object-position:center;background:#f3a35c"><div class="pair"><article><h3>${t('Kovboy Kedi', 'Cowboy Cat')}</h3><p>${t('Yavaş ama ağır vuruyor. Adalet duygusu tabancasından önce geliyor.', 'Slow, but hits hard. His sense of justice draws faster than his gun.')}</p></article><article><h3>${t('Kovboy Kız Kedi', 'Cowgirl Cat')}</h3><p>${t('Çevik, seri ve sabırsız. Boşluk gördüğü an ateş ediyor.', 'Agile, quick and impatient. She fires the moment she sees an opening.')}</p></article></div>`)
    + sec(t('Bölüm sonu düşmanları', 'The bosses'), `<div class="mech"><div><img loading="lazy" src="media/paw-tuxedo.webp" alt="" style="width:100%;margin-bottom:14px"><h3>${t('Smokinli Kedi', 'Tuxedo Cat')}</h3><p>${t('Yarı ev kedisi, yarı kabadayı. Kendini sokak kedilerinden üstün görüyor. Çatıların sonunda bekliyor.', 'Half house cat, half thug, convinced he is above street cats. He waits at the end of the rooftops.')}</p></div><div><img loading="lazy" src="media/paw-butcher.webp" alt="" style="width:100%;margin-bottom:14px"><h3>${t('Kasap Kedi', 'The Butcher’s Cat')}</h3><p>${t('Eti istifleyen, semti demir pençeyle yöneten mafya babası. Arka sokaklar ona çıkıyor.', 'The mafia boss who hoards the meat and rules with an iron paw. The backstreets lead to him.')}</p></div></div>`),
  galactic: () => sec(t('Beş savaş, beş parça', 'Five battles, five parts'), `${PP(['Zaman makinesi Chrono Nexus beşe bölünmüş, her parçanın başına bir muhafız konmuş. Her bölümün sonunda muhafızı yenip bir parça topluyorsunuz. Parçalar tek başına işe yaramıyor. Beşincisini de aldığınızda hepsi birleşip zaman kapısını açıyor, Etta geçmişe dönüp ailesini kurtarıyor.', 'The time machine, the Chrono Nexus, was split into five and each part was given a guard. At the end of every level you defeat the guard and collect a part. On their own the parts do nothing. With the fifth they join and open the time gate, and Etta goes back to save her family.'])}<div class="mech">${[
    ['ga-b1.webp', 1, t('Muhafızın canı 100. Kaçarken nişan almayı burada öğreniyorsunuz.', 'The guard has 100 health. This is where you learn to aim while fleeing.'), 300],
    ['ga-b2.webp', 2, t('Can iki katına çıkıyor, arkanıza üç küçük gemi takılıyor.', 'Health doubles and three small ships chase you.'), 400],
    ['ga-b3.webp', 3, t('Koyu renkli muhafız galaksinin gölgesinde kayboluyor.', 'A dark guard disappears into the shadow of the galaxy.'), 500],
    ['ga-b4.webp', 4, t('Bu kez iki muhafız var. Biriyle uğraşırken diğeri yaklaşıyor.', 'Two guards this time. One closes in while you deal with the other.'), 800],
    ['ga-b5.webp', 5, t('500 canlı son gemi. Beşinci parçayı o koruyor.', 'The final ship has 500 health and guards the fifth part.'), 1500]
  ].map(([i, n, d, s]) => `<div><img loading="lazy" src="media/${i}" alt="" style="width:100%;margin-bottom:14px"><h3>${t(n + '. bölüm', 'Level ' + n)}</h3><p>${d}</p><p style="margin-top:6px">${t('Gereken puan: ' + s, 'Score needed: ' + s)}</p></div>`).join('')}<div><img loading="lazy" src="media/ga-kapi.webp" alt=""><h3>${t('Zaman kapısı', 'The time gate')}</h3><p>${t('Beş parça birleşiyor ve geçmişe giden yol açılıyor. Savaş hiç başlamadan bitiyor.', 'The five parts join and the way to the past opens. The war ends before it begins.')}</p></div></div>`),
  timerift: () => `<section class="sec" id="trf"><h2>${t('Oyuncular ne dedi?', 'What did players say?')}</h2><p style="margin-bottom:20px">${t('Anket iki ayrı grupta toplandı. Aynı kişiler iki grupta da olabileceği için sonuçları birleştirmedim.', 'The survey was collected in two sets. The same people may appear in both, so I kept the results apart.')}</p><div class="row" style="margin-bottom:34px"><button class="btn">${t('21 yanıtlı grup', '21 responses')}</button><button class="btn">${t('33 yanıtlı grup', '33 responses')}</button></div><div class="mech" id="trres"></div></section>`
};
const synAll = () => `<div style="margin-top:44px">${acc(t('Oyundaki mekanikler', 'Mechanics in the game'), `<div class="did" style="margin-top:0">${[
  [t('Hareket', 'Movement'), t('Yürüme, koşma, normal ve çift zıplama, platformdan aşağı inme, atılma, atılırken düşmanın içinden geçme, atılmayla kaçınma', 'Walking, running, single and double jump, dropping through platforms, dash, dashing through enemies, dodging with dash')],
  [t('Saldırı', 'Attack'), t('Yumruk, yakın dövüş silahı, menzilli silah, silah değiştirme, silahların güçlenmesi, kritik vuruş, büyük düşmandan silah kazanma', 'Punch, melee weapon, ranged weapon, weapon switching, weapon progression, critical hit, earning weapons from bosses')],
  [t('Dünya', 'World'), t('Dünyanın ve yerçekiminin ters dönmesi, savaş sonrası kameranın düzelmesi, derinlik hissi veren arka plan, savaş kapısı, büyük düşmanın giriş sahnesi, can toplama, kontrol noktası', 'World and gravity inversion, camera reset after combat, parallax background, combat gate, boss entrance cinematic, health pickups, checkpoints')],
  [t('Büyük düşmanların yetenekleri', 'Boss abilities'), t('Zaman yavaşlatma, sersemletme, arkaya ışınlanma, zırh kazanma, hasar artırma, silah kilitleme, hasar görmezlik, can çalma, bomba, yavaşlatma', 'Time slow, stun, teleporting behind, armour gain, damage boost, weapon lock, invincibility, life steal, bomb, slow')]
].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`)}</div>`;

/* ---------- Özgeçmiş ve iletişim ---------- */
function resume() {
  document.body.dataset.world = world; document.body.style.cssText = '';
  const { sections, courses, refs } = cvData(t);
  const bol = ([n, rows]) => sec(n, rows.map(([d, a, b, c, u]) => `<div class="cvrow"><span>${d}</span><div><h3>${a}</h3><strong>${b}</strong>${c ? `<p>${c}</p>` : ''}${u ? `<p class="cvbag"><a href="#${u}">${t('Çalışmayı görmek için tıklayınız', 'Click to see the work')}</a></p>` : ''}</div></div>`).join(''));
  $('#main').innerHTML = `<article class="wrap page"><header class="title"><h1 tabindex="-1">CV</h1><div class="row"><a class="btn main" href="${CV()}" target="_blank" rel="noopener">${t('CV’mi PDF olarak açmak için tıklayınız', 'Click to open my CV as a PDF')}</a><a class="btn" href="${CV()}" download="${CVAD()}">${t('CV’mi indirmek için tıklayınız', 'Click to download my CV')}</a><a class="btn" href="#iletisim">${t('Bana ulaşmak için tıklayınız', 'Click to contact me')}</a></div></header>
    ${sections.slice(0, 3).map(bol).join('')}
    ${sec(t('Sertifikalar', 'Certificates'), `<div class="certs">${courses.map(([k, s, n, y]) => `<a href="docs/course-${k}.pdf" target="_blank" rel="noopener"><small>${s}, ${y}</small><b>${n}</b><span>${t('Görüntülemek için tıklayınız', 'Click to view')}</span></a>`).join('')}</div><p class="kucuknot" style="margin-top:18px">${t('(Belge numaraları ve QR kodları talep edilmesi halinde iletilecektir.)', '(Document numbers and QR codes are available on request.)')}</p>`)}
    ${sec(sections[3][0], `<dl class="yet">${sections[3][1].map(([, a, b, c]) => `<div><dt>${a}</dt><dd>${b}${c ? `<br>${c}` : ''}</dd></div>`).join('')}</dl>`)}
    ${sec(t('Referanslar', 'References'), `<div class="did ref">${refs.map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p><p class="kucuknot">${t('(İletişim bilgileri talep edilmesi halinde iletilecektir.)', '(Contact details are available on request.)')}</p></div>`).join('')}</div>`)}</article>`;
  mark('cv');
}
function contact() {
  document.body.dataset.world = world; document.body.style.cssText = '';
  $('#main').innerHTML = `<article class="wrap page" style="min-height:70vh"><header class="title"><h1 tabindex="-1">${t('İletişim', 'Contact')}</h1></header>
    <a class="mail" href="${MAILTO}"${mailAttr}>${MAIL}</a><div class="row"><a class="btn main" href="${MAILTO}"${mailAttr}>${t('E-posta göndermek için tıklayınız', 'Click to send an email')}</a><a class="btn" href="${GIT}" target="_blank" rel="noopener">${t('GitHub sayfam için tıklayınız', 'Click for my GitHub')}</a></div></article>`;
  mark('contact');
}
const mark = k => $$('#yan a').forEach(a => a.dataset.k === k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));

/* ---------- Yönlendirme ---------- */
/* Elements'teki dönüşüm bütün sayfa geçişlerinde: yeni sayfa, dokunduğun noktadan daire şeklinde açılır. */
let nokta = null, first = true;
addEventListener('pointerdown', e => { nokta = [e.clientX, e.clientY]; }, true);
history.scrollRestoration = 'manual';
const yer = {}; let sira = history.state?.sira ?? 0, enson = sira;
addEventListener('scroll', () => { yer[sira] = scrollY; }, { passive: true });
let listeden = false, simdiki = '';
function route(same) {
  if (miniBitir) { miniBitir(); miniBitir = null; } stopSound(); $$('video').forEach(v => v.pause()); $$('dialog[open]').forEach(d => d.close());
  let [id] = decodeURIComponent(location.hash.slice(1)).split('/'); id = OLD[id] || id;
  const w = WKEYS.find(k => WORLDS[k].slug === id);
  if (id !== 'giris' && id) { const o = $('#acilis'); if (o && !o.classList.contains('kapan') && !$('.saat')) $('.tum', o).click(); }
  document.body.classList.remove('ters'); clearTimeout(flipT); $('#oynat')?.remove();
  const ciz = () => {
    delete document.body.dataset.page;
    document.title = 'Çağan Üstündağ';
    if (id === '1dk') brief(1); else if (id === '3dk') brief(3); else if (id === 'hepsi') everything();
    else if (id === 'cv') resume(); else if (id === 'iletisim' || id === 'contact') contact();
    else if (kindOf(id)) { document.body.dataset.page = id; project(id); document.title = short(find(id).title) + ', Çağan Üstündağ'; }
    else { home(w || 'games', !w); if (id === 'giris' || (!id && first)) intro(); }
    music();
  };
  if (same === true) return ciz();
  listeden = !!simdiki && (WKEYS.some(k => WORLDS[k].slug === simdiki) || ['giris', '1dk', '3dk', 'hepsi', 'ana'].includes(simdiki)); simdiki = id || 'ana';
  // geri ve ileri tuşunda kaldığın yer korunur
  const geri = history.state?.sira !== undefined && !first; if (geri) sira = history.state.sira; else { sira = first ? sira : ++enson; try { history.replaceState({ sira }, ''); } catch (e) {} }
  const y = geri ? yer[sira] || 0 : 0;
  const son = () => { scrollTo(0, y); if (!first && !geri) $('#main h1')?.focus({ preventScroll: true }); first = false; };
  if (first || calm || !document.startViewTransition || $('.saat') || document.hidden) { ciz(); return son(); }
  const [x, z] = nokta || [innerWidth / 2, innerHeight / 2]; nokta = null;
  const de = document.documentElement; de.style.setProperty('--x', x + 'px'); de.style.setProperty('--y', z + 'px');
  document.startViewTransition(() => { ciz(); son(); }).ready.catch(() => {});
}
$('.skip')?.addEventListener('click', e => { e.preventDefault(); const h = $('#main h1'); if (h) { h.tabIndex = -1; h.focus(); } });
addEventListener('hashchange', () => route());
chrome(); route();
/* Paylaşılan bağlantıda indirme kapalı olduğu için dosya yeni sekmede açılır */
if (self !== top) document.addEventListener('click', e => { const a = e.target.closest('a[download]'); if (a) { a.removeAttribute('download'); a.target = '_blank'; a.rel = 'noopener'; } }, true);
