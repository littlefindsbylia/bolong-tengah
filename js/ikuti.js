// ============================================================
//  BOLONG TENGAH — IKUTI KAMI & TOMBOL TRAKTEER
//  Gambar kucingnya dari traktir.js, berkas yang sama dengan laman dan game lain. Jangan diubah di sini saja.
// ============================================================
import { CONFIG } from './data.js'; import { catat } from './analytics.js'; import { $, $$, bunyi, buka, tutup, klik, ikon, lapis } from './alat.js';
export const PLAT = [['web', 'laman', '#ee4f7d', 'Laman littlefindsbylia'], ['yt', 'youtube', '#d9302c', 'YouTube'], ['ig', 'instagram', '#c13584', 'Instagram'], ['tt', 'tiktok', '#222', 'TikTok'], ['fb', 'facebook', '#2f64c8', 'Facebook'], ['toko', 'toko', '#12806f', 'Toko digital']];
export const traktirBox = () => CONFIG.traktir && window.Traktir ? `<div class="trk">${window.Traktir.html({ tautan: CONFIG.traktir })}</div>` : '';
export function bindTraktir(dari, r = document) { const a = $('.trk .tk-tombol', r); if (a) a.addEventListener('click', () => catat('traktir_open', { dari })); }
export function ikuti() {
  buka(`<h2>Ikuti kami</h2><div class="ikt">${PLAT.map(([i, c, w, n]) => `<a href="${CONFIG[c]}" target="_blank" rel="noopener" data-p="${c}"><i style="background:${w}">${ikon(i)}</i>${n}</a>`).join('')}</div>${traktirBox()}<button class="tb putih kecil" id="bT">Tutup</button>`);
  $$('[data-p]', lapis).forEach(e => e.addEventListener('click', () => catat('platform_click', { platform: e.dataset.p, dari: 'ikuti' }))); bindTraktir('ikuti', lapis); klik('#bT', () => { bunyi('klik'); tutup(); }, lapis);
}
