// ============================================================
//  BOLONG TENGAH — PENCATAT (Google Analytics 4)
//  Aktif hanya bila CONFIG.gaId di js/data.js sudah diisi.
// ============================================================
import { CONFIG, VERSION } from './data.js';
let on = false;
export function mulaiCatat() {
  const id = (CONFIG.gaId || '').trim(); if (!/^G-[A-Z0-9]+$/i.test(id)) return;
  // uji lokal dan mode debug tidak dicatat supaya data pemain asli bersih
  if (/^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname) || /[?&]debug/.test(location.search) || location.protocol === 'file:') return;
  on = true; window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); }; window.gtag('js', new Date()); window.gtag('config', id, { app_version: VERSION });
  const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id); document.head.appendChild(s);
}
export function catat(nama, p = {}) { if (!on || !window.gtag) return; try { window.gtag('event', nama, { ...p, app_version: VERSION }); } catch (e) { /* abaikan */ } }
/* untuk Info teknis: berapa kiriman yang sudah berangkat ke Google Analytics sejak halaman dibuka */
export const keteranganCatat = () => { if (!on) return 'Statistik: mati di alamat ini'; const n = performance.getEntriesByType('resource').filter(e => /\/g\/collect\?/.test(e.name)).length; return `Statistik: ${window.google_tag_manager ? 'aktif' : 'belum termuat, mungkin diblokir peramban'}, ${n} kiriman, ${window.dataLayer.filter(q => q[0] === 'event').length} kejadian`; };
export const catatKeluar = (p) => catat('quit_point', { ...p, transport_type: 'beacon' });
