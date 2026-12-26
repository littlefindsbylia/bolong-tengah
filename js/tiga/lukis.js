// ============================================================
//  BOLONG TENGAH — PELUKIS TANPA KARTU GRAFIS
//  Menggambar panggung yang sama persis memakai prosesor biasa. Dipakai kalau peramban menolak WebGL,
//  supaya donat dan tokoh tidak pernah hilang dari layar. Hasilnya lebih kecil dan lebih jarang berganti.
//  Urutan kerja: bayangan -> bentuk padat (kedalaman, arah, warna) -> cahaya per titik -> benda tembus pandang -> layar.
// ============================================================
import { T } from './bentuk.js';
const { max, min, abs, sqrt, floor, ceil, PI } = Math;
const LIN = new Float32Array(256), SR = new Uint8Array(4097); for (let i = 0; i < 256; i++) { const c = i / 255; LIN[i] = c < .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; } for (let i = 0; i <= 4096; i++) { const c = i / 4096; SR[i] = Math.round(255 * (c <= .0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - .055)); }
/* tangga cahaya gaya komik (sama dengan gradientMap tokoh) */
const TANGGA = new Float32Array(65); { const v = [120, 120, 175, 215, 240, 255, 255, 255]; for (let i = 0; i <= 64; i++) { const q = min(7, max(0, i / 64 * 8 - .5)), a = floor(q), b = min(7, a + 1); TANGGA[i] = (v[a] + (v[b] - v[a]) * (q - a)) / 255; } }

// ---------- penyangga ----------
let W = 0, H = 0, Z, NX, NY, NZ, AR, AG, AB, ID, SB = 0, SZ, bayangAda = false; let batasA = 0;
function siapkan(w, h) { if (w * h > batasA) { batasA = w * h; const f = () => new Float32Array(batasA); Z = f(); NX = f(); NY = f(); NZ = f(); AR = f(); AG = f(); AB = f(); ID = new Uint16Array(batasA); } W = w; H = h; }
let kap = 0, SX, SY, SW, MX, MY, MZ, PXx, PYy, PZz; function lebarkan(n) { if (n <= kap) return; kap = n + 2048; const f = () => new Float32Array(kap); SX = f(); SY = f(); SW = f(); MX = f(); MY = f(); MZ = f(); PXx = f(); PYy = f(); PZz = f(); }

// ---------- bentuk dan bahan ----------
const geoKe = new WeakMap(); function bentukDari(g) { let q = geoKe.get(g); if (q) return q; const a = g.attributes, f = x => x ? x.array : null; if (!a.normal) g.computeVertexNormals(); if (!g.boundingSphere) g.computeBoundingSphere(); q = { p: a.position.array, n: g.attributes.normal.array, c: f(a.color), u: f(a.uv), k: f(a.kulit), ix: g.index ? g.index.array : null, nv: a.position.count, bs: g.boundingSphere }; q.nt = (q.ix ? q.ix.length : q.nv) / 3 | 0; geoKe.set(g, q); return q; }
const petaKe = new WeakMap(); let bantu; // tekstur kanvas dibaca sekali, diperkecil, dan dibaca ulang hanya bila berubah
function petaDari(t) { if (!t || !t.image || !t.image.width) return null; let q = petaKe.get(t); if (q && q.v === t.version) return q; const im = t.image, k = min(1, 256 / max(im.width, im.height)), w = max(1, im.width * k | 0), h = max(1, im.height * k | 0); bantu ||= document.createElement('canvas').getContext('2d', { willReadFrequently: true }); bantu.canvas.width = w; bantu.canvas.height = h; bantu.clearRect(0, 0, w, h); let d; try { bantu.drawImage(im, 0, 0, w, h); d = bantu.getImageData(0, 0, w, h).data; } catch (e) { return null; } q = { d, w, h, v: t.version, ul: t.wrapS === T.RepeatWrapping, rx: t.repeat.x, ry: t.repeat.y }; petaKe.set(t, q); return q; }
const bhn = []; // bahan yang dipakai di bingkai ini; ID menunjuk ke sini
function bahanDari(m, terima) {
  const e = { m }, c = m.color; e.r = c ? c.r : 1; e.g = c ? c.g : 1; e.b = c ? c.b : 1; e.jn = m.isMeshBasicMaterial ? 0 : m.isMeshToonMaterial ? 1 : 2; e.kasar = m.roughness ?? 1; e.lapis = m.clearcoat || 0; e.lk = m.envMapIntensity ?? 1; e.t = m.map ? petaDari(m.map) : null; e.at = m.alphaMap ? petaDari(m.alphaMap) : null; e.vc = !!m.vertexColors; e.ad = m.userData.u || null; e.op = m.transparent ? m.opacity : 1; e.sisi = m.side; e.tb = m.userData.tebal || 0; e.terima = terima; e.off = m.polygonOffset ? (m.polygonOffsetFactor < 0 ? 1.0012 : .9994) : 1;
  const em = m.emissive, ei = m.emissiveIntensity ?? 1; e.er = em ? em.r * ei : 0; e.eg = em ? em.g * ei : 0; e.eb = em ? em.b * ei : 0; const a = max(.045, e.kasar) ** 2; e.a2 = a * a; e.kv = e.kasar + .5; e.kilap = e.jn === 2 && (e.kasar < .38 || e.lapis > .3); e.id = bhn.length; bhn.push(e); return e;
}
// ---------- kamera dan lampu bingkai ini ----------
const VP = new T.Matrix4(), WM = new T.Matrix4(), IM = new T.Matrix4(), LV = new T.Matrix4(), v3 = new T.Vector3(); let vp, near = .5, tinggiP = 1;
const C = { x: 0, y: 0, z: 0, r0: [0, 0, 0], rx: [0, 0, 0], ry: [0, 0, 0] }, S = { ada: false, x: 0, y: 1, z: 0, r: 0, g: 0, b: 0, ku: 1 }, HM = { sr: 0, sg: 0, sb: 0, gr: 0, gg: 0, gb: 0 }, L = { e: new Float32Array(16), ada: false }; let envK = 0;

// ---------- segitiga ----------
let bh, tembus = false; // bahan yang sedang dilukis
let cR, cG, cB, kC, kU, kK; // warna tetap, sumber warna titik
const uW = [1, 1, 1]; let uA = 1, uB = 1, uGelap = 0;
const hl = (a, b, x) => { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
let oR, oG, oB, oA; // hasil hitungan satu titik
function kulitDonat(kx, ky) { const ck = uB + (uA - uB) * hl(-.25, .25, ky), f = (a, u, tu, ar) => { const mt = a + (u - a) * .28; if (ck < 1) return mt + (u - mt) * hl(0, 1, ck); if (ck < 1.5) return u + (u * tu - u) * (ck - 1) * 2; return u * tu + (ar - u * tu) * min(1, (ck - 1.5) * 2); }, q = min(1, max(0, (ck - 1) * .9)), k2 = .3 + uGelap, pc = (a, u) => { const x = a + (u - a) * k2; return x + (u * .5 - x) * q; }, m = kx * .92; const r = f(.93, uW[0], .52, .035), g = f(.8, uW[1], .36, .02), b = f(.56, uW[2], .28, .016); oR = r + (pc(.97, uW[0]) - r) * m; oG = g + (pc(.83, uW[1]) - g) * m; oB = b + (pc(.56, uW[2]) - b) * m; }
function ambilPeta(t, u, v) { u *= t.rx; v *= t.ry; if (t.ul) { u -= floor(u); v -= floor(v); } else { u = u < 0 ? 0 : u > .9999 ? .9999 : u; v = v < 0 ? 0 : v > .9999 ? .9999 : v; } const i = (min(t.h - 1, (1 - v) * t.h | 0) * t.w + min(t.w - 1, u * t.w | 0)) * 4, d = t.d; oR = LIN[d[i]]; oG = LIN[d[i + 1]]; oB = LIN[d[i + 2]]; oA = d[i + 3] / 255; }
function tiga(a, b, c, ia, ib, ic, balik) {
  let x0 = SX[a], y0 = SY[a], x1 = SX[b], y1 = SY[b], x2 = SX[c], y2 = SY[c], ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (ar === 0 || ar !== ar) return; let bl = 1; const depan = balik ? ar > 0 : ar < 0;
  if (bh.sisi === 0) { if (!depan) return; } else if (bh.sisi === 1) { if (depan) return; bl = 1; } else if (!depan) bl = -1; if (ar < 0) { let t = b; b = c; c = t; t = ib; ib = ic; ic = t; t = x1; x1 = x2; x2 = t; t = y1; y1 = y2; y2 = t; ar = -ar; }
  let ya = y0 < y1 ? y0 : y1, yb = y0 > y1 ? y0 : y1, xa = x0 < x1 ? x0 : x1, xb = x0 > x1 ? x0 : x1; if (y2 < ya) ya = y2; if (y2 > yb) yb = y2; if (x2 < xa) xa = x2; if (x2 > xb) xb = x2; if (xb < 0 || yb < 0 || xa > W || ya > H) return; const Y0 = max(0, ceil(ya - .5)), Y1 = min(H - 1, floor(yb - .5)), X0 = max(0, ceil(xa - .5)), X1 = min(W - 1, floor(xb - .5)); if (Y0 > Y1 || X0 > X1) return;
  const inv = 1 / ar, A0 = -(y2 - y1) * inv, B0 = (x2 - x1) * inv, C0 = -(A0 * x1 + B0 * y1), A1 = -(y0 - y2) * inv, B1 = (x0 - x2) * inv, C1 = -(A1 * x2 + B1 * y2), k = bh.off, w0 = SW[a] * k, w1 = SW[b] * k, w2 = SW[c] * k, dw = w0 * A0 + w1 * A1 - w2 * (A0 + A1);
  const n0 = MX[a] * bl, n1 = MX[b] * bl, n2 = MX[c] * bl, m0 = MY[a] * bl, m1 = MY[b] * bl, m2 = MY[c] * bl, q0 = MZ[a] * bl, q1 = MZ[b] * bl, q2 = MZ[c] * bl, id = bh.id;
  for (let y = Y0; y <= Y1; y++) {
    const py = y + .5; let xs = X0, xe = X1; const E0 = B0 * py + C0 + A0 * .5, E1 = B1 * py + C1 + A1 * .5; // e = E + A*x
    const A2 = -(A0 + A1), E2 = 1 - E0 - E1; if (A0 > 0) { const t = ceil(-E0 / A0 - 1e-6); if (t > xs) xs = t; } else if (A0 < 0) { const t = floor(-E0 / A0 + 1e-6); if (t < xe) xe = t; } else if (E0 < 0) continue; if (A1 > 0) { const t = ceil(-E1 / A1 - 1e-6); if (t > xs) xs = t; } else if (A1 < 0) { const t = floor(-E1 / A1 + 1e-6); if (t < xe) xe = t; } else if (E1 < 0) continue; if (A2 > 0) { const t = ceil(-E2 / A2 - 1e-6); if (t > xs) xs = t; } else if (A2 < 0) { const t = floor(-E2 / A2 + 1e-6); if (t < xe) xe = t; } else if (E2 < 0) continue;
    if (xs > xe) continue; let e0 = E0 + A0 * xs, e1 = E1 + A1 * xs, w = w0 * e0 + w1 * e1 + w2 * (1 - e0 - e1), i = y * W + xs;
    for (let x = xs; x <= xe; x++, i++, e0 += A0, e1 += A1, w += dw) {
      if (w <= Z[i]) continue; const e2 = 1 - e0 - e1; let r = cR, g = cG, bb = cB, al = bh.op;
      if (kK) { kulitDonat(kK[ia * 2] * e0 + kK[ib * 2] * e1 + kK[ic * 2] * e2, kK[ia * 2 + 1] * e0 + kK[ib * 2 + 1] * e1 + kK[ic * 2 + 1] * e2); r = oR; g = oG; bb = oB; }
      if (kC) { r *= kC[ia * 3] * e0 + kC[ib * 3] * e1 + kC[ic * 3] * e2; g *= kC[ia * 3 + 1] * e0 + kC[ib * 3 + 1] * e1 + kC[ic * 3 + 1] * e2; bb *= kC[ia * 3 + 2] * e0 + kC[ib * 3 + 2] * e1 + kC[ic * 3 + 2] * e2; }
      if (kU) { const p0 = e0 * w0 / w, p1 = e1 * w1 / w, p2 = e2 * w2 / w, u = kU[ia * 2] * p0 + kU[ib * 2] * p1 + kU[ic * 2] * p2, v = kU[ia * 2 + 1] * p0 + kU[ib * 2 + 1] * p1 + kU[ic * 2 + 1] * p2; if (bh.t) { ambilPeta(bh.t, u, v); r *= oR; g *= oG; bb *= oB; if (tembus) al *= oA; } if (bh.at) { ambilPeta(bh.at, u, v); al *= oG; } }
      const nx = n0 * e0 + n1 * e1 + n2 * e2, ny = m0 * e0 + m1 * e1 + m2 * e2, nz = q0 * e0 + q1 * e1 + q2 * e2;
      if (!tembus) { Z[i] = w; NX[i] = nx; NY[i] = ny; NZ[i] = nz; AR[i] = r; AG[i] = g; AB[i] = bb; ID[i] = id; }
      else if (al > .01) { cahaya(x, y, w, nx, ny, nz, r, g, bb, bh); const k = 1 - al; AR[i] = AR[i] * k + oR * al; AG[i] = AG[i] * k + oG * al; AB[i] = AB[i] * k + oB * al; if (ID[i] === 0) { ID[i] = 65535; NX[i] = al; } else if (ID[i] === 65535) NX[i] += (1 - NX[i]) * al; }
    }
  }
}
// ---------- cahaya untuk satu titik ----------
const SOFT = [[-6, 9, 4, .54, 6.5, .955, .93], [9, 5, 3, .15, 3, .97, .95], [0, 8, -8, .13, 5, .975, .955], [5, 9, 7, .05, 4.5, .988, .975]].map(([x, y, z, ...r]) => { const l = sqrt(x * x + y * y + z * z); return [x / l, y / l, z / l, ...r]; }), SF = SOFT[0], SG = SOFT[1];
let paksa = -1; function cahaya(px, py, w, nx, ny, nz, r, g, b, m) {
  if (m.jn === 0) { oR = r; oG = g; oB = b; return; } let l = nx * nx + ny * ny + nz * nz; l = l > 0 ? 1 / sqrt(l) : 0; nx *= l; ny *= l; nz *= l; const d = 1 / w, fx = px + .5, fy = py + .5; const rx = C.r0[0] + C.rx[0] * fx + C.ry[0] * fy, ry = C.r0[1] + C.rx[1] * fx + C.ry[1] * fy, rz = C.r0[2] + C.rx[2] * fx + C.ry[2] * fy; // arah pandang per satuan kedalaman
  let nl = nx * S.x + ny * S.y + nz * S.z, sh = 1; if (paksa >= 0) sh = paksa; else if (bayangAda && m.terima && (nl > 0 || m.jn === 1)) sh = teduh(C.x + rx * d + nx * .04, C.y + ry * d + ny * .04, C.z + rz * d + nz * .04);
  const h = ny * .5 + .5; let ir = HM.gr + (HM.sr - HM.gr) * h, ig = HM.gg + (HM.sg - HM.gg) * h, ib = HM.gb + (HM.sb - HM.gb) * h;
  if (m.jn === 1) { const q = TANGGA[(max(0, min(1, nl * .5 + .5)) * 64) | 0] * sh; ir += S.r * q; ig += S.g * q; ib += S.b * q; oR = r * ir + m.er; oG = g * ig + m.eg; oB = b * ib + m.eb; return; }
  const lt = nl > 0 ? nl * sh : 0; ir += S.r * lt; ig += S.g * lt; ib += S.b * lt; const ek = envK * m.lk; if (ek > 0) { const k = max(0, nx * SF[0] + ny * SF[1] + nz * SF[2]) * SF[3] + max(0, nx * SG[0] + ny * SG[1] + nz * SG[2]) * SG[3]; ir += (.27 + .2 * h + k) * ek; ig += (.2 + .24 * h + k * .93) * ek; ib += (.15 + .3 * h + k * .84) * ek; }
  oR = r * ir + m.er; oG = g * ig + m.eg; oB = b * ib + m.eb;
  const vl = 1 / sqrt(rx * rx + ry * ry + rz * rz), vx = -rx * vl, vy = -ry * vl, vz = -rz * vl; let nv = nx * vx + ny * vy + nz * vz; if (nv < 0) nv = 0;
  if (lt > 0 && m.kasar < .7) { let hx = S.x + vx, hy = S.y + vy, hz = S.z + vz; const hl = 1 / sqrt(hx * hx + hy * hy + hz * hz); const nh = max(0, (nx * hx + ny * hy + nz * hz) * hl), lh = max(.1, (S.x * hx + S.y * hy + S.z * hz) * hl), q = nh * nh * (m.a2 - 1) + 1, s = min(6, .04 * m.a2 / (q * q) / (4 * lh * lh * m.kv)) * lt; oR += S.r * s; oG += S.g * s; oB += S.b * s; }
  if (m.kilap && ek > 0) { const f1 = 1 - nv, f2 = f1 * f1, F = .04 + .96 * f2 * f2 * f1, k2 = 2 * nv, ax = k2 * nx - vx, ay = k2 * ny - vy, az = k2 * nz - vz; let e = .3 + .16 * ay; const bl = m.lapis ? .01 : m.kasar * .12; for (let i = 0; i < 4; i++) { const q = SOFT[i], c = ax * q[0] + ay * q[1] + az * q[2]; if (c > q[6] - bl) { let t = (c - q[6] + bl) / (q[5] - q[6] + 2 * bl); t = t > 1 ? 1 : t; e += t * t * (3 - 2 * t) * q[4]; } } e *= F * ek * (m.lapis ? 1 + m.lapis * .8 : 1); oR += e; oG += e * .96; oB += e * .9; }
}
function teduh(x, y, z) { const e = L.e, u = (e[0] * x + e[4] * y + e[8] * z + e[12]) * SB - .5, v = (e[1] * x + e[5] * y + e[9] * z + e[13]) * SB - .5, t = e[2] * x + e[6] * y + e[10] * z + e[14]; if (u < 1 || v < 1 || u > SB - 3 || v > SB - 3) return 1; const a = u | 0, b = v | 0, fu = u - a, fv = v - b, i = b * SB + a, bs = t + .035; let q = 0; /* 3x3 lembut */ q += (SZ[i - SB - 1] > bs ? 0 : (1 - fu) * (1 - fv)) + (SZ[i - SB] > bs ? 0 : 1 - fv) + (SZ[i - SB + 1] > bs ? 0 : fu * (1 - fv)); q += (SZ[i - 1] > bs ? 0 : 1 - fu) + (SZ[i] > bs ? 0 : 1) + (SZ[i + 1] > bs ? 0 : fu); q += (SZ[i + SB - 1] > bs ? 0 : (1 - fu) * fv) + (SZ[i + SB] > bs ? 0 : fv) + (SZ[i + SB + 1] > bs ? 0 : fu * fv); return S.ku === 1 ? q / 4 : 1 - (1 - q / 4) * S.ku; }

// ---------- titik sudut ----------
function titikSudut(q, m, tb) { // isi layar dan arah untuk semua titik satu bentuk
  const { p, n, nv } = q, e = m.elements; lebarkan(nv + 8); const a = e[0], b = e[1], c = e[2], d = e[4], f = e[5], g = e[6], h = e[8], i = e[9], j = e[10], X = e[12], Y = e[13], O = e[14], N0 = f * j - g * i, N1 = g * h - d * j, N2 = d * i - f * h, N3 = c * i - b * j, N4 = a * j - c * h, N5 = b * h - a * i, N6 = b * g - c * f, N7 = c * d - a * g, N8 = a * f - b * d, dt = a * N0 + b * N1 + c * N2, sg = dt < 0 ? -1 : 1, hw = W / 2, hh = H / 2; let potong = 0;
  for (let k = 0, o = 0; k < nv; k++, o += 3) {
    const x = p[o], y = p[o + 1], z = p[o + 2], u = n[o], v = n[o + 1], w = n[o + 2]; let wx = a * x + d * y + h * z + X, wy = b * x + f * y + i * z + Y, wz = c * x + g * y + j * z + O, nx = (N0 * u + N3 * v + N6 * w) * sg, ny = (N1 * u + N4 * v + N7 * w) * sg, nz = (N2 * u + N5 * v + N8 * w) * sg; const l = 1 / (sqrt(nx * nx + ny * ny + nz * nz) || 1); nx *= l; ny *= l; nz *= l; if (tb) { wx += nx * tb; wy += ny * tb; wz += nz * tb; }
    MX[k] = nx; MY[k] = ny; MZ[k] = nz; const cw = vp[3] * wx + vp[7] * wy + vp[11] * wz + vp[15], cx = vp[0] * wx + vp[4] * wy + vp[8] * wz + vp[12], cy = vp[1] * wx + vp[5] * wy + vp[9] * wz + vp[13]; PXx[k] = cx; PYy[k] = cy; PZz[k] = cw; if (cw < near) { potong = 1; SW[k] = 0; continue; } const r = 1 / cw; SW[k] = r; SX[k] = hw + cx * r * hw; SY[k] = hh - cy * r * hh;
  } return potong;
}
/* segitiga yang melewati kamera dipotong; titik baru ditaruh di ekor penyangga, sifat lain memakai titik terdekat */
function potongDekat(a, b, c, ia, ib, ic, bl, nv) { const t = [a, b, c], out = [], hw = W / 2, hh = H / 2; let z = nv; for (let i = 0; i < 3; i++) { const p = t[i], q = t[(i + 1) % 3], dp = PZz[p] >= near, dq = PZz[q] >= near; if (dp) out.push(p); if (dp !== dq) { const s = (near - PZz[p]) / (PZz[q] - PZz[p]), k = z++, cx = PXx[p] + (PXx[q] - PXx[p]) * s, cy = PYy[p] + (PYy[q] - PYy[p]) * s; SW[k] = 1 / near; SX[k] = hw + cx / near * hw; SY[k] = hh - cy / near * hh; MX[k] = MX[p]; MY[k] = MY[p]; MZ[k] = MZ[p]; out.push(k); } } if (out.length < 3) return; const su = kU; kU = null; for (let i = 1; i + 1 < out.length; i++) tiga(out[0], out[i], out[i + 1], ia, ib, ic, bl); kU = su; }
function lukisJaring(q, m) {
  const e = m.elements, dl = vp[3] * e[12] + vp[7] * e[13] + vp[11] * e[14] + vp[15], pt = titikSudut(q, m, bh.tb && max(bh.tb, 1.5 * dl / (H * tinggiP))), ix = q.ix, n = q.nt * 3; kC = bh.vc ? q.c : null; kU = bh.t || bh.at ? q.u : null; kK = bh.ad ? q.k : null; const cermin = m.determinant() < 0;
  if (pt) { for (let i = 0; i < n; i += 3) { const a = ix ? ix[i] : i, b = ix ? ix[i + 1] : i + 1, c = ix ? ix[i + 2] : i + 2, k = (SW[a] > 0) + (SW[b] > 0) + (SW[c] > 0); if (k === 3) tiga(a, b, c, a, b, c, cermin); else if (k) potongDekat(a, b, c, a, b, c, cermin, q.nv); } return; }
  if (ix) for (let i = 0; i < n; i += 3) tiga(ix[i], ix[i + 1], ix[i + 2], ix[i], ix[i + 1], ix[i + 2], cermin); else for (let i = 0; i < n; i += 3) tiga(i, i + 1, i + 2, i, i + 1, i + 2, cermin);
}

// ---------- bayangan dari matahari ----------
function lukisBayang(q, m) {
  const e = WB.multiplyMatrices(LV, m).elements, { p, nv, ix } = q, n = q.nt * 3; lebarkan(nv + 8); for (let k = 0, o = 0; k < nv; k++, o += 3) { const x = p[o], y = p[o + 1], z = p[o + 2]; SX[k] = (e[0] * x + e[4] * y + e[8] * z + e[12]) * SB; SY[k] = (e[1] * x + e[5] * y + e[9] * z + e[13]) * SB; SW[k] = e[2] * x + e[6] * y + e[10] * z + e[14]; }
  for (let i = 0; i < n; i += 3) {
    const a = ix ? ix[i] : i, b = ix ? ix[i + 1] : i + 1, c = ix ? ix[i + 2] : i + 2; const x0 = SX[a], y0 = SY[a]; let x1 = SX[b], y1 = SY[b], x2 = SX[c], y2 = SY[c], w1 = SW[b], w2 = SW[c], ar = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (ar === 0) continue; if (ar < 0) { let t = x1; x1 = x2; x2 = t; t = y1; y1 = y2; y2 = t; t = w1; w1 = w2; w2 = t; ar = -ar; }
    const X0 = max(0, ceil((x0 < x1 ? x0 < x2 ? x0 : x2 : x1 < x2 ? x1 : x2) - .5)), X1 = min(SB - 1, floor((x0 > x1 ? x0 > x2 ? x0 : x2 : x1 > x2 ? x1 : x2) - .5)), Y0 = max(0, ceil((y0 < y1 ? y0 < y2 ? y0 : y2 : y1 < y2 ? y1 : y2) - .5)), Y1 = min(SB - 1, floor((y0 > y1 ? y0 > y2 ? y0 : y2 : y1 > y2 ? y1 : y2) - .5)); if (X0 > X1 || Y0 > Y1) continue; if (X0 < batasB[0]) batasB[0] = X0; if (Y0 < batasB[1]) batasB[1] = Y0; if (X1 > batasB[2]) batasB[2] = X1; if (Y1 > batasB[3]) batasB[3] = Y1; const inv = 1 / ar, A0 = -(y2 - y1) * inv, B0 = (x2 - x1) * inv, A1 = -(y0 - y2) * inv, B1 = (x0 - x2) * inv, w0 = SW[a], dw = w0 * A0 + w1 * A1 - w2 * (A0 + A1);
    for (let y = Y0; y <= Y1; y++) { let e0 = A0 * (X0 + .5 - x1) + B0 * (y + .5 - y1), e1 = A1 * (X0 + .5 - x2) + B1 * (y + .5 - y2), w = w0 * e0 + w1 * e1 + w2 * (1 - e0 - e1), k = y * SB + X0; for (let x = X0; x <= X1; x++, k++, e0 += A0, e1 += A1, w += dw) if (e0 >= 0 && e1 >= 0 && e0 + e1 <= 1 && w > SZ[k]) SZ[k] = w; }
  }
}
const batasB = [0, 0, 0, 0], WB = new T.Matrix4(), P0 = new T.Matrix4();
function siapkanLampu(scene, sb) {
  S.ada = false; S.r = S.g = S.b = 0; HM.sr = HM.sg = HM.sb = HM.gr = HM.gg = HM.gb = 0; bayangAda = false; envK = scene.environment !== null || scene.userData.pantul ? scene.environmentIntensity ?? 1 : 0; let sun = null;
  scene.traverseVisible(l => { if (l.isDirectionalLight) { sun = l; v3.setFromMatrixPosition(l.matrixWorld); const t = l.target.position, x = v3.x - t.x, y = v3.y - t.y, z = v3.z - t.z, q = 1 / (sqrt(x * x + y * y + z * z) || 1), k = l.intensity / PI; S.ada = true; S.x = x * q; S.y = y * q; S.z = z * q; S.r = l.color.r * k; S.g = l.color.g * k; S.b = l.color.b * k; S.ku = l.shadow.intensity ?? 1; } else if (l.isHemisphereLight) { const k = l.intensity / PI; HM.sr = l.color.r * k; HM.sg = l.color.g * k; HM.sb = l.color.b * k; HM.gr = l.groundColor.r * k; HM.gg = l.groundColor.g * k; HM.gb = l.groundColor.b * k; } });
  if (sun && sb) { const q = sun.shadow.camera, w = q.right - q.left, h = q.top - q.bottom; if (SB !== sb || !SZ) { SB = sb; SZ = new Float32Array(sb * sb); } SZ.fill(-1e9); const fx = new T.Vector3(S.x, S.y, S.z), up = Math.abs(S.y) > .98 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0), ax = up.clone().cross(fx).normalize(), ay = fx.clone().cross(ax); LV.set(ax.x / w, ax.y / w, ax.z / w, .5, ay.x / h, ay.y / h, ay.z / h, .5, fx.x, fx.y, fx.z, 0, 0, 0, 0, 1); L.e.set(LV.elements); bayangAda = true; }
  return sun;
}
// ---------- lapisan diam: benda yang tidak bergerak dilukis sekali, lalu dipakai ulang ----------
const D = { ada: false, kunci: '', isi: [], Z: null, F: null, G: null, s: null, SZ: null, n: 0, waktu: 0 }, cap = new WeakMap();
function diamkah(m) { // sudah berapa bingkai benda ini tidak berubah
  let q = cap.get(m); const e = m.matrixWorld.elements, t = m.material, c = t.color, u = t.userData.u, v = (m.isInstancedMesh ? m.instanceMatrix.version * 7 + m.count : 0) + (t.map ? t.map.version * 13 : 0) + (c ? c.r * 3.1 + c.g * 5.3 + c.b * 7.7 : 0) + (u ? u.uA.value * 11 + u.uB.value * 17 : 0); if (!q) { cap.set(m, q = { e: new Float64Array(16), v, g: m.geometry, n: 0 }); q.e.set(e); return 0; }
  let sama = q.v === v && q.g === m.geometry; if (sama) for (let i = 0; i < 15; i++) if (q.e[i] !== e[i]) { sama = false; break; } if (sama) q.n++; else { q.n = 0; q.v = v; q.g = m.geometry; q.e.set(e); } return q.n;
}
const kunciBingkai = sb => { let k = W + ',' + H + ',' + sb + ',' + envK; for (let i = 0; i < 16; i++) k += ',' + vp[i].toFixed(4); return k + [S.x, S.y, S.z, S.r, S.g, S.b, S.ku, HM.sr, HM.sg, HM.sb, HM.gr, HM.gb].map(x => x.toFixed(3)).join(); };
// ---------- satu gambar penuh ----------
/* o: { w, h, bayang (ukuran peta), latar (kanvas warna) }. Hasil: ImageData siap tempel */
let kepingan; export function lukis(scene, cam, o) {
  siapkan(o.w, o.h); const n = W * H; Z.fill(0, 0, n); ID.fill(0, 0, n); AR.fill(0, 0, n); AG.fill(0, 0, n); AB.fill(0, 0, n); bhn.length = 0; bhn.push(null); scene.updateMatrixWorld(); cam.updateMatrixWorld(); near = cam.near;
  P0.copy(cam.matrixWorld).invert(); VP.multiplyMatrices(cam.projectionMatrix, P0); vp = VP.elements; const pe = cam.projectionMatrix.elements; tinggiP = pe[5]; const ce = cam.matrixWorld.elements, vx = f => (f + pe[8]) / pe[0], vy = f => (f + pe[9]) / pe[5], ax = vx(-1), ay = vy(1), dx = 2 / W / pe[0], dy = -2 / H / pe[5]; C.x = ce[12]; C.y = ce[13]; C.z = ce[14]; for (let i = 0; i < 3; i++) { C.r0[i] = ce[i] * ax + ce[4 + i] * ay - ce[8 + i]; C.rx[i] = ce[i] * dx; C.ry[i] = ce[4 + i] * dy; }
  siapkanLampu(scene, o.bayang); const padat = [], kaca = []; scene.traverseVisible(m => { if (m.isMesh && m.geometry && m.material && !Array.isArray(m.material)) (m.material.transparent ? kaca : padat).push(m); });
  const terlihat = m => { const q = bentukDari(m.geometry), b = q.bs; if (m.isInstancedMesh || !b) return true; const e = m.matrixWorld.elements, x = b.center.x, y = b.center.y, z = b.center.z, wx = e[0] * x + e[4] * y + e[8] * z + e[12], wy = e[1] * x + e[5] * y + e[9] * z + e[13], wz = e[2] * x + e[6] * y + e[10] * z + e[14], r = b.radius * sqrt(max(e[0] ** 2 + e[1] ** 2 + e[2] ** 2, e[4] ** 2 + e[5] ** 2 + e[6] ** 2, e[8] ** 2 + e[9] ** 2 + e[10] ** 2)), w = vp[3] * wx + vp[7] * wy + vp[11] * wz + vp[15]; if (w + r < near) return false; const cx = abs(vp[0] * wx + vp[4] * wy + vp[8] * wz + vp[12]), cy = abs(vp[1] * wx + vp[5] * wy + vp[9] * wz + vp[13]); return cx - r * pe[0] * 1.3 < w + r && cy - r * pe[5] * 1.3 < w + r; };
  const tiap = (m, f) => { const q = bentukDari(m.geometry); if (m.isInstancedMesh) { const c = m.instanceColor ? m.instanceColor.array : null, r = cR, g = cG, b = cB; for (let i = 0; i < m.count; i++) { IM.fromArray(m.instanceMatrix.array, i * 16); WM.multiplyMatrices(m.matrixWorld, IM); if (c) { cR = r * c[i * 3]; cG = g * c[i * 3 + 1]; cB = b * c[i * 3 + 2]; } f(q, WM); } } else f(q, m.matrixWorld); };
  const satu = m => { if (!terlihat(m)) return; bh = bahanDari(m.material, m.receiveShadow); cR = bh.r; cG = bh.g; cB = bh.b; if (bh.ad) { const u = bh.ad; uW[0] = u.uW.value.r; uW[1] = u.uW.value.g; uW[2] = u.uW.value.b; uA = u.uA.value; uB = u.uB.value; uGelap = u.uGelap.value; cR = cG = cB = 1; } tiap(m, lukisJaring); };
  const teduhkan = l => { if (bayangAda) for (const m of l) if (m.castShadow && m.material.side !== 1) tiap(m, lukisBayang); }; tembus = false; let gerak = padat, pakai = false;
  if (o.simpan) {
    const diam = []; gerak = []; for (const m of padat) (diamkah(m) >= 3 ? diam : gerak).push(m); const k = kunciBingkai(o.bayang), kini = performance.now(); let sah = D.ada && D.kunci === k; if (sah) { const ada = new Set(diam); for (const m of D.isi) if (!ada.has(m)) { sah = false; break; } if (sah) { const lama = new Set(D.isi); for (const m of diam) if (!lama.has(m)) gerak.push(m); if (gerak.length > padat.length - diam.length + 4 && kini - D.waktu > 1500) sah = false; } }
    if (!sah && diam.length && D.calon === k) { // buat ulang lapisan diam
      gerak = padat.filter(m => !diam.includes(m)); teduhkan(diam); for (const m of diam) satu(m); if (!D.Z || D.Z.length < n) { D.Z = new Float32Array(n); D.F = new Float32Array(n * 3); D.G = new Float32Array(n * 3); D.s = new Float32Array(n); } if (bayangAda) { if (!D.SZ || D.SZ.length !== SZ.length) D.SZ = new Float32Array(SZ.length); D.SZ.set(SZ); } D.Z.set(Z.subarray(0, n));
      for (let y = 0, i = 0, j = 0; y < H; y++) for (let x = 0; x < W; x++, i++, j += 3) if (ID[i]) { const m = bhn[ID[i]], w = Z[i], d = 1 / w; paksa = 1; cahaya(x, y, w, NX[i], NY[i], NZ[i], AR[i], AG[i], AB[i], m); D.F[j] = oR; D.F[j + 1] = oG; D.F[j + 2] = oB; if (m.terima && bayangAda) { paksa = 0; cahaya(x, y, w, NX[i], NY[i], NZ[i], AR[i], AG[i], AB[i], m); } D.G[j] = oR; D.G[j + 1] = oG; D.G[j + 2] = oB; D.s[i] = m.terima && bayangAda ? teduh(C.x + (C.r0[0] + C.rx[0] * (x + .5) + C.ry[0] * (y + .5)) * d + NX[i] * .04, C.y + (C.r0[1] + C.rx[1] * (x + .5) + C.ry[1] * (y + .5)) * d + NY[i] * .04, C.z + (C.r0[2] + C.rx[2] * (x + .5) + C.ry[2] * (y + .5)) * d + NZ[i] * .04) : 2; }
      paksa = -1; Object.assign(D, { ada: true, kunci: k, isi: diam, waktu: kini, n }); sah = true;
    } D.calon = k; pakai = sah;
  }
  if (pakai) { if (bayangAda) SZ.set(D.SZ); batasB[0] = batasB[1] = 1e9; batasB[2] = batasB[3] = -1e9; teduhkan(gerak); Z.set(D.Z.subarray(0, n)); for (let i = 0; i < n; i++) ID[i] = Z[i] > 0 ? 65534 : 0; } else teduhkan(padat);
  for (const m of pakai ? gerak : padat) satu(m);
  const bx0 = batasB[0] - 2, by0 = batasB[1] - 2, bx1 = batasB[2] + 2, by1 = batasB[3] + 2, le = L.e;
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const id = ID[i]; if (!id) continue; if (id === 65534) { let q = D.s[i]; const j = i * 3; if (q > 0 && q < 2 && bayangAda) { const d = 1 / Z[i], wx = C.x + (C.r0[0] + C.rx[0] * (x + .5) + C.ry[0] * (y + .5)) * d, wy = C.y + (C.r0[1] + C.rx[1] * (x + .5) + C.ry[1] * (y + .5)) * d, wz = C.z + (C.r0[2] + C.rx[2] * (x + .5) + C.ry[2] * (y + .5)) * d, u = (le[0] * wx + le[4] * wy + le[8] * wz + le[12]) * SB, v = (le[1] * wx + le[5] * wy + le[9] * wz + le[13]) * SB; if (u > bx0 && u < bx1 && v > by0 && v < by1) q = min(q, teduh(wx + S.x * .05, wy + S.y * .05, wz + S.z * .05)); } if (q > 1) q = 1; const F = D.F, G = D.G; AR[i] = G[j] + (F[j] - G[j]) * q; AG[i] = G[j + 1] + (F[j + 1] - G[j + 1]) * q; AB[i] = G[j + 2] + (F[j + 2] - G[j + 2]) * q; } else { cahaya(x, y, Z[i], NX[i], NY[i], NZ[i], AR[i], AG[i], AB[i], bhn[id]); AR[i] = oR; AG[i] = oG; AB[i] = oB; } }
  tembus = true; kaca.sort((a, b) => (a.renderOrder - b.renderOrder) || jauh(b) - jauh(a)); for (const m of kaca) if (m.material.opacity > .01) satu(m); tembus = false;
  return cetak(o.latar);
}
const jauh = m => { const e = m.matrixWorld.elements, b = bentukDari(m.geometry).bs, x = b.center.x, y = b.center.y, z = b.center.z; return vp[3] * (e[0] * x + e[4] * y + e[8] * z + e[12]) + vp[7] * (e[1] * x + e[5] * y + e[9] * z + e[13]) + vp[11] * (e[2] * x + e[6] * y + e[10] * z + e[14]); };
// ---------- ke layar: penata warna yang sama dengan panggung 3D ----------
function cetak(latar) { const o2 = !latar; // potret bening dihaluskan lewat pengecilan
  if (!kepingan || kepingan.width !== W || kepingan.height !== H) kepingan = new ImageData(W, H); const d = kepingan.data, tp = latar ? petaDari(latar) : null;
  for (let y = 0, i = 0, o = 0; y < H; y++) { let br = 0, bg = 0, bb = 0, ba = 0; if (tp) { const k = (min(tp.h - 1, (y + .5) / H * tp.h | 0) * tp.w) * 4; br = tp.d[k]; bg = tp.d[k + 1]; bb = tp.d[k + 2]; ba = 255; }
    for (let x = 0; x < W; x++, i++, o += 4) { const id = ID[i]; if (!id) { d[o] = br; d[o + 1] = bg; d[o + 2] = bb; d[o + 3] = ba; continue; } let r = AR[i] * 1.04, g = AG[i] * 1.04, b = AB[i] * 1.04, a = 1; if (id === 65535) { a = NX[i]; r /= a; g /= a; b /= a; } const m = r < g ? (r < b ? r : b) : g < b ? g : b, of = m < .08 ? m - 6.25 * m * m : .04; r -= of; g -= of; b -= of; const p = r > g ? (r > b ? r : b) : g > b ? g : b; if (p > .76) { const np = 1 - .0576 / (p + .24 - .76), k = np / p, t = 1 - 1 / (.15 * (p - np) + 1); r = r * k * (1 - t) + np * t; g = g * k * (1 - t) + np * t; b = b * k * (1 - t) + np * t; }
      r = SR[r <= 0 ? 0 : r >= 1 ? 4096 : r * 4096 | 0]; g = SR[g <= 0 ? 0 : g >= 1 ? 4096 : g * 4096 | 0]; b = SR[b <= 0 ? 0 : b >= 1 ? 4096 : b * 4096 | 0]; if (a < 1 && tp) { r = r * a + br * (1 - a); g = g * a + bg * (1 - a); b = b * a + bb * (1 - a); a = 1; } d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = a * 255; } }
  // haluskan tepi: hanya di perbatasan dua benda
  if (!o2) for (let y = 1; y < H - 1; y++) for (let i = y * W + 1, e = i + W - 2; i < e; i++) { const a = ID[i]; if (a !== ID[i + 1] || a !== ID[i + W] || a !== ID[i - 1] || a !== ID[i - W]) { const q = i * 4, W4 = W * 4; for (let c = 0; c < 3; c++) d[q + c] = (d[q + c] * 4 + d[q + c - 4] + d[q + c + 4] + d[q + c - W4] + d[q + c + W4]) >> 3; } }
  return kepingan;
}
