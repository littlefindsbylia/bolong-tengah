// Pantulan hangat buatan sendiri (tanpa berkas gambar), dipakai semua benda mengilap.
import { T } from './bentuk.js';
export function buatEnv(r) {
  const s = new T.Scene(), k = (w, h, d, c, x, y, z, e = 1) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(e) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 v;void main(){vec3 a=mix(vec3(.26,.17,.11),vec3(.50,.43,.36),smoothstep(-.25,.2,v.y));gl_FragColor=vec4(mix(a,vec3(.46,.52,.62),smoothstep(.15,.9,v.y)),1.);}' })));
  k(7, 5, .2, '#fff6e6', -6, 9, 4, 6.5); k(3, 6, .2, '#ffe6c0', 9, 5, 3, 3); k(9, 1.2, .2, '#ffffff', 0, 8, -8, 5); k(2.4, 2.4, .2, '#cfe6ff', 5, 9, 7, 4.5);
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .03, .1, 60).texture; s.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.dispose(); } }); p.dispose(); return t;
}
