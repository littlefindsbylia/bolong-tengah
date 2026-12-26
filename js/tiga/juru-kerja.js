// Utas terpisah untuk juru lukis: halaman tetap lancar selagi gambar dikerjakan.
import * as J from './juru.js';
const antre = [], kabar = new MessageChannel(); let jalan = false, terbaru = -1;
const buatGambar = async o => { if (!o || !o.w || !o.h) return null; const { x, y, w, h } = o; return { x, y, w, h, g: await createImageBitmap(new ImageData(o.d, w, h)) }; };
async function kerja() {
  while (antre.length) {
    const p = antre.shift(), t = performance.now(); let o = null, sh = null, galat = ''; if (!(p.t === 'diam' && p.J.id < terbaru)) try { const q = J[p.t](p.J); o = await buatGambar(q); if (q && q.sh) sh = await buatGambar(q.sh); } catch (e) { galat = String(e && e.message || e); }
    postMessage({ no: p.no, o, sh, galat, ms: performance.now() - t }, [o && o.g, sh && sh.g].filter(Boolean)); await new Promise(r => { kabar.port1.onmessage = r; kabar.port2.postMessage(0); });
  } jalan = false;
}
onmessage = e => { const m = e.data; if (m.t === 'bentuk') return J.simpanBentuk(m.id, m.q); if (m.t === 'peta') return J.simpanPeta(m.id, m.q); if (m.t === 'buang') return J.buangSimpanan(m.b, m.p); if (m.t === 'diam') { terbaru = m.J.id; const i = antre.findIndex(a => a.t === 'sprite'); if (i >= 0) antre.splice(i, 0, m); else antre.push(m); } else antre.push(m); if (!jalan) { jalan = true; setTimeout(kerja, 0); } };
