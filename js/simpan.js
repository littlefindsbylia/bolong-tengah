// ============================================================
//  BOLONG TENGAH — SIMPANAN & KODE CADANGAN
//  Simpanan ada di peramban pemain. Kode cadangan: BT1.<isi>.<angka pemeriksa>. Isi kode dianggap tidak tepercaya.
// ============================================================
import { sahResep, cariRahasia } from './bahan.js'; import { BABAK, ALAT, TEMPAT, AKHIR, PENUTUP } from './data.js'; import { sahMusim } from './musim.js'; import { cari } from './cerita.js';
const KUNCI = 'bolongtengah.v1', AWAL = 'BT1', BATAS = 200000;
const BAWAAN = { v: 1, main: null, bebas: null, lanjut: null, tamat: null, tamat2: null, penutup: {}, nama: '', jk: 'raka', atur: { musik: .6, efek: .9, getar: true, ringan: null }, rahasia: {}, buku: [], akhir: {}, harian: {}, runtun: 0, runtunHari: '', tahu: {}, buka: 0, hariTerakhir: '', rekor: 0 };
export const S = JSON.parse(JSON.stringify(BAWAAN));
export function muat() { try { const j = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (j && j.v === 1) { Object.assign(S, j); S.atur = { ...BAWAAN.atur, ...j.atur }; for (const k of ['main', 'bebas', 'lanjut']) if (S[k] && !sah(S[k])) { S[k + 'Rusak'] = S[k]; S[k] = null; } } } catch (e) { /* mulai dari awal */ } }
export function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(S)); return true; } catch (e) { return false; } }
export function hapus() { const a = S.atur; Object.assign(S, JSON.parse(JSON.stringify(BAWAAN)), { atur: a }); simpan(); }
// ---------- kompresi LZW (lebar bit bertambah 9-16), tanpa bergantung pada kemampuan peramban ----------
export function kempis(bytes) {
  const out = []; let buf = 0, n = 0;
  const tulis = (v, w) => { buf |= v << n; n += w; while (n >= 8) { out.push(buf & 255); buf >>>= 8; n -= 8; } };
  let dict = new Map(), next = 257, w = 9, cur = -1;
  for (const b of bytes) {
    if (cur < 0) { cur = b; continue; }
    const k = cur * 256 + b, d = dict.get(k);
    if (d !== undefined) { cur = d; continue; }
    tulis(cur, w);
    dict.set(k, next++);
    if (next > (1 << w) && w < 16) w++;
    if (next >= 65535) { tulis(256, w); dict = new Map(); next = 257; w = 9; }
    cur = b;
  }
  if (cur >= 0) tulis(cur, w);
  if (n > 0) out.push(buf & 255);
  return Uint8Array.from(out);
}
export function kembang(bytes, batas = 8e6) {
  const out = []; let pos = 0, buf = 0, n = 0;
  let pre = [], suf = [], next = 257, w = 9, prev = -1;
  const baca = () => { while (n < w) { if (pos >= bytes.length) return -1; buf |= bytes[pos++] << n; n += 8; } const v = buf & ((1 << w) - 1); buf >>>= w; n -= w; return v; };
  const urai = (c) => { const st = []; while (c > 256) { st.push(suf[c]); c = pre[c]; } st.push(c); return st.reverse(); };
  for (;;) {
    const c = baca(); if (c < 0) break;
    if (c === 256) { pre = []; suf = []; next = 257; w = 9; prev = -1; continue; }
    let s;
    if (prev < 0) { if (c > 255) throw new Error('rusak'); s = [c]; }
    else {
      if (c < next) s = urai(c); else if (c === next) { s = urai(prev); s = [...s, s[0]]; } else throw new Error('rusak');
      pre[next] = prev; suf[next] = s[0]; next++;
    }
    for (const b of s) out.push(b);
    if (out.length > batas) throw new Error('terlalu besar');
    prev = c;
    if (next + 1 > (1 << w) && w < 16) w++;
  }
  return Uint8Array.from(out);
}
const ABJAD = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function keTeks(b) { let s = ''; for (let i = 0; i < b.length; i += 3) { const v = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0); s += ABJAD[v >> 18] + ABJAD[(v >> 12) & 63] + (i + 1 < b.length ? ABJAD[(v >> 6) & 63] : '') + (i + 2 < b.length ? ABJAD[v & 63] : ''); } return s; }
function dariTeks(t) { const o = []; let v = 0, n = 0; for (const ch of t) { const k = ABJAD.indexOf(ch); if (k < 0) throw new Error('huruf'); v = (v << 6) | k; n += 6; if (n >= 8) { n -= 8; o.push((v >> n) & 255); v &= (1 << n) - 1; } } return Uint8Array.from(o); }
export function periksaAngka(b) { let h = 2166136261; for (const x of b) { h ^= x; h = Math.imul(h, 16777619); } return (h >>> 0).toString(36).toUpperCase(); }


// ---------- pembersihan ----------
const TERLARANG = new Set(['__proto__', 'constructor', 'prototype']);
export function bersih(v, dalam = 0) {
  if (dalam > 12) return null;
  if (typeof v === 'string') return v.replace(/[<>`]/g, '').replace(/"/g, '”').slice(0, 400);
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  if (typeof v === 'boolean' || v === null) return v;
  if (Array.isArray(v)) return v.slice(0, 2000).map(x => bersih(x, dalam + 1));
  if (typeof v === 'object') { const o = {}; for (const k of Object.keys(v).slice(0, 3000)) { if (TERLARANG.has(k)) continue; o[k.replace(/[<>"`]/g, '').slice(0, 80)] = bersih(v[k], dalam + 1); } return o; }
  return null;
}
const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), ada = (t, k) => Object.prototype.hasOwnProperty.call(t, k), angka = (x, a, b) => typeof x === 'number' && Number.isFinite(x) && x >= a && x <= b;
const FASE = ['pagi', 'sisa', 'cerita', 'ujian', 'malam', 'naik'];
export function sah(s) {
  if (!(obj(s) && s.v === 1 && ['raka', 'sari', 'nisa'].includes(s.jk) && Number.isInteger(s.b) && angka(s.b, 0, BABAK.length - 1) && angka(s.hb, 0, 9999) && angka(s.hari, 1, 99999) && FASE.includes(s.fase) && angka(s.uang, -1e12, 1e13) && ['nb', 'rs', 'sm', 'jd'].every(k => angka(s[k], 0, 100)) && angka(s.bhn, .5, 2) && Number.isInteger(s.rng))) return false;
  if (!['alat', 'rahasia', 'flag', 'pernah', 'catat', 'kenal', 'kurs', 'tahu'].every(k => obj(s[k])) || !['cab', 'buku', 'nanti', 'diskon', 'bagi', 'kota'].every(k => Array.isArray(s[k]))) return false;
  if (!s.buku.length || !s.buku.every(b => obj(b) && sahResep(b.k) && typeof b.nama === 'string') || s.kota.length !== 3 || !s.kota.every(k => ada(TEMPAT, k)) || s.cab.length !== 3 || !s.cab.every(c => angka(c, 0, 100)) || !Object.keys(s.alat).every(k => ada(ALAT, k)) || !Object.keys(s.rahasia).every(k => cariRahasia(k))) return false;
  if (typeof s.nama !== 'string' || typeof s.usaha !== 'string' || !['cerita', 'bebas'].includes(s.mode)) return false; if (s.kini && !ada(cari, s.kini)) return false; if (s.fase !== 'pagi' && s.fase !== 'naik' && !obj(s.lap)) return false; if (s.lama && !(obj(s.lama) && sahResep(s.lama.k) && angka(s.lama.n, 0, 999))) return false;
  if (s.h && !(obj(s.h) && obj(s.h.t) && Array.isArray(s.h.kabar))) return false; if (s.ujian && !(obj(s.ujian) && ['perang', 'bintang', 'selidik', 'adu', 'sehari'].includes(s.ujian.id))) return false; if (!sahMusim(s, sahResep)) return false; if (s.rencana && !(obj(s.rencana) && Array.isArray(s.rencana.baris) && s.rencana.baris.every(b => obj(b) && sahResep(b.k) && angka(b.n, 0, 9999)))) return false; return true;
}
const sahTamat = (t, daftar) => obj(t) && ada(daftar, t.id) && sahResep(t.k) && typeof t.usaha === 'string' && ['hari', 'laku', 'rahasia'].every(k => angka(t[k], 0, 1e12)) && (!t.flag || obj(t.flag)) && (!t.gema || (Array.isArray(t.gema) && t.gema.every(x => typeof x === 'string')));
export function buatKode() { const b = kempis(new TextEncoder().encode(JSON.stringify({ main: S.main, bebas: S.bebas, lanjut: S.lanjut, tamat: S.tamat, tamat2: S.tamat2, penutup: S.penutup, nama: S.nama, jk: S.jk, rahasia: S.rahasia, buku: S.buku, akhir: S.akhir, harian: S.harian, runtun: S.runtun, runtunHari: S.runtunHari, rekor: S.rekor }))); return `${AWAL}.${keTeks(b)}.${periksaAngka(b)}`; }
export function bacaKode(t) {
  t = String(t || '').replace(/\s+/g, ''); if (t.length > BATAS) throw new Error('Kodenya terlalu panjang.'); const [a, isi, cek] = t.split('.'); if (a !== AWAL || !isi || !cek) throw new Error('Ini bukan kode cadangan Bolong Tengah.');
  let j; try { const b = dariTeks(isi); if (periksaAngka(b) !== cek) throw 0; j = bersih(JSON.parse(new TextDecoder().decode(kembang(b)))); } catch (e) { throw new Error('Kodenya tidak lengkap. Coba salin ulang dari awal sampai akhir.'); }
  if (!obj(j) || (j.main && !sah(j.main)) || (j.bebas && !sah(j.bebas)) || (j.lanjut && !(sah(j.lanjut) && j.lanjut.b >= 5))) throw new Error('Isi kodenya tidak bisa dibaca.');
  const h = {}; if (obj(j.harian)) for (const k of Object.keys(j.harian)) if (/^\d{4}-\d\d-\d\d$/.test(k) && angka(j.harian[k], 0, 200)) h[k] = j.harian[k]; const rh = {}; if (obj(j.rahasia)) for (const k of Object.keys(j.rahasia)) if (cariRahasia(k)) rh[k] = 1; const ak = {}; if (obj(j.akhir)) for (const k of Object.keys(AKHIR)) if (j.akhir[k]) ak[k] = 1;
  const pt = {}; if (obj(j.penutup)) for (const k of Object.keys(PENUTUP)) if (j.penutup[k]) pt[k] = 1;
  return { main: j.main || null, bebas: j.bebas || null, lanjut: j.lanjut || null, tamat: sahTamat(j.tamat, AKHIR) ? j.tamat : null, tamat2: sahTamat(j.tamat2, PENUTUP) ? { cocok: 4, ...j.tamat2 } : null, penutup: pt, nama: String(j.nama || '').slice(0, 16), jk: ['raka', 'sari', 'nisa'].includes(j.jk) ? j.jk : 'raka', rahasia: rh, akhir: ak, harian: h, buku: (Array.isArray(j.buku) ? j.buku : []).filter(b => obj(b) && sahResep(b.k)).map(b => ({ k: b.k, nama: String(b.nama || '').slice(0, 40) })).slice(0, 24), runtun: angka(j.runtun, 0, 9999) ? j.runtun : 0, runtunHari: /^\d{4}-\d\d-\d\d$/.test(j.runtunHari) ? j.runtunHari : '', rekor: angka(j.rekor, 0, 1e13) ? j.rekor : 0 };
}
