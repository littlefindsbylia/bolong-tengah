// ============================================================
//  BOLONG TENGAH — SUARA
//  Semua bunyi sudah jadi sebelum bermain (tools/buat_suara.py). Di HP hanya diputar, tidak dirakit.
// ============================================================
import { LAMA, EFEK } from './suara-peta.js'; const MAKS = 8;
export const A = {
  ctx: null, vol: { musik: .6, efek: .9 }, buf: {}, mbuf: {}, kini: null, mau: null, aktif: 0, akhir: {}, putar: {},
  mulai() {
    if (this.ctx) return this.lanjut(); const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { this.ctx = new AC({ latencyHint: 'playback' }); } catch (e) { return; }
    const c = this.ctx, lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; lim.attack.value = .003; lim.release.value = .16; lim.connect(c.destination); this.gE = c.createGain(); this.gE.connect(lim); this.gM = c.createGain(); this.gM.connect(lim); this.terapkan(); this.lanjut();
    this.ambil('audio/efek.mp3').then(b => { this.semua = b; }).catch(() => { }); if (this.mau) this.musik(this.mau);
  },
  async ambil(u) { const r = await fetch(u); if (!r.ok) throw 0; const a = await r.arrayBuffer(); return new Promise((ok, no) => { const p = this.ctx.decodeAudioData(a, ok, no); if (p && p.then) p.then(ok, no); }); },
  terapkan() { if (!this.ctx) return; const t = this.ctx.currentTime; this.gE.gain.setTargetAtTime(this.vol.efek * .85, t, .03); this.gM.gain.setTargetAtTime(this.vol.musik * .7, t, .06); },
  main(n, o = {}) { const p = EFEK[n], c = this.ctx; if (!p || !this.semua || !c || c.state !== 'running' || !this.vol.efek || this.aktif >= MAKS) return; const t = c.currentTime; if (t - (this.akhir[n] ?? -9) < (o.jarak || .05)) return; this.akhir[n] = t; const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.semua; s.playbackRate.value = o.laju || 1; g.gain.value = o.v ?? 1; s.connect(g); g.connect(this.gE); this.aktif++; s.onended = () => { this.aktif--; g.disconnect(); }; s.start(t + (o.tunda || 0), p[0], p[1]); },
  ulang(n, ya, v = 1) { const c = this.ctx, k = this.putar[n]; if (!ya) { if (k) { k.g.gain.setTargetAtTime(0, c.currentTime, .12); k.s.stop(c.currentTime + .8); delete this.putar[n]; } return; } if (k) { k.g.gain.setTargetAtTime(v, c.currentTime, .15); return; } if (!c || !this.semua || c.state !== 'running') return; const p = EFEK[n], s = c.createBufferSource(), g = c.createGain(); s.buffer = this.semua; s.loop = true; s.loopStart = p[0] + .02; s.loopEnd = p[0] + p[1] - .02; g.gain.value = 0; g.gain.setTargetAtTime(v, c.currentTime, .15); s.connect(g); g.connect(this.gE); s.start(0, p[0] + .02); this.putar[n] = { s, g }; },
  async musik(n) {
    this.mau = n; if (!this.ctx || (this.kini && this.kini.n === n)) return; if (!this.mbuf[n]) { try { this.mbuf[n] = await this.ambil(`audio/m-${n}.mp3`); } catch (e) { return; } if (this.mau !== n || (this.kini && this.kini.n === n)) return; }
    const c = this.ctx, t = c.currentTime; if (this.kini) { const k = this.kini; k.g.gain.setTargetAtTime(0, t, .25); k.s.stop(t + 1.6); } const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.mbuf[n]; s.loop = true; s.loopStart = .1; s.loopEnd = .1 + LAMA[n]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .7); s.connect(g); g.connect(this.gM); s.start(t + .03, .14); this.kini = { n, s, g };
  },
  jeda() { if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => { }); }, lanjut() { if (this.ctx && this.ctx.state !== 'running') { const p = this.ctx.resume(); if (p) p.catch(() => { }); } },
};
