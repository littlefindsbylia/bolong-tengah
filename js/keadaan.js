// ============================================================
//  BOLONG TENGAH — KEADAAN PERMAINAN & BARIS ATAS
// ============================================================
import { S, simpan } from './simpan.js'; import * as I from './inti.js'; import { chip } from './musim.js'; import { BABAK, AKHIR } from './data.js';
import { atasEl, ikon, rpk, klik, aman, bunyi } from './alat.js';
// G: permainan yang sedang jalan. slot: main, bebas, lanjut (musim kedua), atau null (tantangan harian). ke: pintu antarlayar.
export const K = { G: null, slot: null, di: 'beranda', lihat: {}, jeda: false }, ke = {};
export function simpanG() { const g = K.G; if (!g) return; for (const k in g.rahasia) S.rahasia[k] = 1; if (K.slot) { S[K.slot] = JSON.parse(JSON.stringify(g)); if (g.buku.length) S.buku = S[K.slot].buku.slice(0, 24); S.rekor = Math.max(S.rekor, Math.round(g.terbaik)); } simpan(); }
export const acakG = () => I.acak(K.G);
const CHIP = { nb: ['hati', 'nama baik'], rs: ['lidah', 'rasa'], sm: ['orang', 'semangat karyawan'], jd: ['rumah', 'rasa kampung'], st: ['orang', 'pelanggan setia'], il: ['topi', 'ilmu murid'], tn: ['tidur', 'tenaga Ibu'] };
export function atas(uangLain) { // uangLain: pendapatan yang belum dibukukan saat berjualan
  const g = K.G; if (!g) { atasEl.innerHTML = ''; return; } const b = I.B(g), kini = { uang: Math.round(g.uang + (uangLain || 0)), nb: Math.round(g.nb), rs: Math.round(g.rs) }; if (g.b === 2 || g.b === 3) kini.sm = Math.round(g.sm); if (g.b === 3) delete kini.sm; if (g.b === 4) kini.jd = Math.round(g.jd); if (g.b >= 5) kini[['st', 'il', 'tn'][g.b - 5]] = chip(g);
  const L = K.lihat, dl = k => { const d = kini[k] - (L[k] ?? kini[k]); if (!d || uangLain !== undefined || (k !== 'uang' && Math.abs(d) < 1)) return ''; return `<span class="dl ${d > 0 ? 'pos' : 'neg'}">${d > 0 ? '+' : ''}${k === 'uang' ? rpk(d) : d}</span>`; };
  const cerita = g.mode === 'cerita', pr = !cerita ? null : b.target ? Math.min(100, Math.max(0, kini.uang / b.target * 100)) : Math.min(100, g.hb / b.hari * 100);
  atasEl.innerHTML = `<div class="kol"><div class="hr"><b>${cerita ? `Babak ${g.b + 1}` : g.mode === 'bebas' ? 'Mode bebas' : 'Tantangan'}</b><span>${I.namaHari(g)}, tgl ${I.tanggal(g)}</span>${pr === null ? '' : `<i title="Menuju ${b.untuk || 'akhir cerita'}"><b style="width:${pr}%"></b></i>`}</div><div class="chips"><span class="chip uang ${kini.uang < 0 ? 'rendah' : ''}" aria-label="uang">${ikon('uang')}<span id="cUang">${rpk(kini.uang)}</span>${dl('uang')}</span>${Object.keys(CHIP).filter(k => k in kini).map(k => `<span class="chip ${kini[k] < 30 ? 'rendah' : ''}" aria-label="${CHIP[k][1]} ${kini[k]}">${ikon(CHIP[k][0])}${kini[k]}${dl(k)}</span>`).join('')}</div></div><button class="bulat" id="bJeda" aria-label="Jeda">${ikon('jeda')}</button>`;
  klik('#bJeda', () => { bunyi('klik'); ke.jeda(); }); if (uangLain === undefined) K.lihat = kini;
}
export const uangAtas = x => { const e = document.getElementById('cUang'); if (e) e.textContent = rpk(x); };
export { BABAK, AKHIR };
