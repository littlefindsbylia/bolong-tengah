// ============================================================
//  BOLONG TENGAH — ALAT TAMPILAN
// ============================================================
import { S } from './simpan.js'; import { A } from './audio.js'; import { ikon, svgDonat } from './ikon.js'; import * as Ly from './tiga/layar.js';
export const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
export const aman = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const bunyi = (n, o) => A.main(n, o), getar = p => { if (S.atur.getar && navigator.vibrate) try { navigator.vibrate(p); } catch (e) { /* abaikan */ } };
const kom = x => x.toFixed(1).replace('.', ',').replace(',0', '');
export const rp = x => { const a = Math.abs(x), t = a >= 1e9 ? kom(a / 1e9) + ' M' : a >= 1e7 ? kom(a / 1e6) + ' jt' : Math.round(a).toLocaleString('id-ID'); return (x < -.5 ? '-' : '') + 'Rp' + t; };
export const rpk = x => { const a = Math.abs(x), t = a >= 1e9 ? kom(a / 1e9) + ' M' : a >= 1e6 ? kom(a / 1e6) + ' jt' : a >= 1e4 ? Math.round(a / 1e3) + ' rb' : a >= 1000 ? kom(a / 1e3) + ' rb' : Math.round(a) + ''; return (x < -.5 ? '-' : '') + 'Rp' + t; };
const ps = $('#pesan'); let tp; export function pesan(t, l = 2600) { ps.textContent = t; ps.classList.add('ya'); clearTimeout(tp); tp = setTimeout(() => ps.classList.remove('ya'), l); }
export const tunggu = ms => new Promise(r => setTimeout(r, S.atur.cepat ? Math.min(ms, 30) : ms));
export const panelEl = $('#panel'), layarEl = $('#layar'), lapis = $('#lapis'), atasEl = $('#atas'), gel = $('#gel');
export const lebar = () => innerWidth >= 860 && innerWidth / innerHeight >= 1.1;
/* beri tahu kamera area mana yang tertutup panel */
export function ukurTepi(paksa) { const p = panelEl.childElementCount ? panelEl.offsetHeight : 0, a = atasEl.childElementCount ? atasEl.offsetHeight : 0; if (paksa !== undefined) return Ly.Pg.tepi(...paksa); if (lebar()) Ly.Pg.tepi(20, 20, 20, p || a ? 460 : 20); else Ly.Pg.tepi(Math.min(a, 100), p, 0, 0); }
new ResizeObserver(() => { if (!layarEl.childElementCount) ukurTepi(); }).observe(panelEl); addEventListener('resize', () => { if (!layarEl.childElementCount) ukurTepi(); });
export function panel(html, o = {}) { panelEl.innerHTML = html; panelEl.className = (o.diam ? '' : 'masuk ') + (o.kls || ''); panelEl.scrollTop = 0; ukurTepi(); return panelEl; }
export const tanpaPanel = () => { panelEl.innerHTML = ''; ukurTepi(); };
export function klik(q, f, r = document) { const e = typeof q === 'string' ? $(q, r) : q; if (e) e.addEventListener('click', ev => f(ev, e)); return e; }
export const klikSemua = (q, f, r = panelEl) => $$(q, r).forEach((e, i) => e.addEventListener('click', () => f(e, i)));
// ---------- layar penuh dan jendela ----------
export function layar(html, penuh = true) { layarEl.innerHTML = html; layarEl.className = penuh ? 'penuh' : ''; layarEl.scrollTop = 0; Ly.P.beku = penuh; return layarEl; }
export function tutupLayar() { layarEl.innerHTML = ''; Ly.P.beku = false; ukurTepi(); }
let saatTutup = null; export function buka(html, o = {}) { lapis.innerHTML = `<div class="kotak" role="dialog" aria-modal="true">${html}</div>`; lapis.hidden = false; saatTutup = o.tutup || null; lapis.dataset.kunci = o.kunci ? 1 : ''; const b = $('button', lapis); if (b) b.focus({ preventScroll: true }); if (P2.jeda) P2.jeda(true); }
export function tutup() { lapis.hidden = true; lapis.innerHTML = ''; const f = saatTutup; saatTutup = null; if (P2.jeda) P2.jeda(false); if (f) f(); }
export const P2 = { jeda: null }; lapis.addEventListener('click', e => { if (e.target === lapis && !lapis.dataset.kunci) tutup(); });
export function tanya(j, t, tb, o) { buka(`<h2>${j}</h2>${t ? `<p class="tgh">${t}</p>` : ''}<div class="${tb.length === 2 ? 'dua' : 'dft'}">${tb.map(b => `<button class="tb kecil ${b[1]}">${b[0]}</button>`).join('')}</div>`, o); $$('.kotak .tb', lapis).forEach((e, i) => e.addEventListener('click', () => { bunyi('klik'); tutup(); if (tb[i][2]) tb[i][2](); })); }
export const kepala = t => `<div class="kepala"><button class="bulat" data-kembali aria-label="Kembali">${ikon('kiri')}</button><h1>${t}</h1></div>`;
// ---------- donat di tombol: gambar 3D bila ada ----------
export const donat = k => { const u = Ly.P.ada ? Ly.ikon(k) : null; return u ? `<img src="${u}" alt="" draggable="false">` : svgDonat(k); };
// ---------- gelembung di atas panggung ----------
export function gelembung(v, kls, t) { if (gel.childElementCount > 9) return; const p = Ly.keLayar(v); if (p.x < 0 || p.x > innerWidth || p.y < 30) return; const d = document.createElement('div'); d.className = 'gb ' + kls; d.textContent = t; d.style.left = Math.max(46, Math.min(innerWidth - 46, p.x)) + 'px'; d.style.top = p.y + 'px'; gel.appendChild(d); setTimeout(() => d.remove(), 1500); }
export function tirai() { if (S.atur.ringan === true) return; const t = document.createElement('div'); t.className = 'tirai'; const W = ['#ee4f7d', '#ffc62e', '#12806f', '#f07a26', '#fff', '#7a3a1c']; t.innerHTML = [...Array(46)].map((_, i) => `<i style="left:${Math.random() * 100}%;background:${W[i % 6]};animation-delay:${Math.random() * .8}s"></i>`).join(''); document.body.appendChild(t); setTimeout(() => t.remove(), 4000); }
export function kilat() { const k = document.createElement('div'); k.className = 'kilat'; document.body.appendChild(k); setTimeout(() => k.remove(), 520); }
export function gelap(em, h, p, ms = 2100) { return new Promise(ok => { const g = document.createElement('div'); g.className = 'gelap'; g.innerHTML = `<div><em>${em}</em><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div>`; document.body.appendChild(g); let s = false; const f = () => { if (s) return; s = true; g.style.transition = 'opacity .35s'; g.style.opacity = 0; setTimeout(() => g.remove(), 360); ok(); }; g.addEventListener('click', f); setTimeout(f, S.atur.cepat ? 30 : ms); }); }
export { ikon, svgDonat };
