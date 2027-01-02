// Avioncito de cartón, productos en oferta, precios inflados, aros y chispas
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { pieza, juntar, caja, curvar, CURVA } from './mundo.js';
const PI = Math.PI;
const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const LETRA = '"Lilita One", "Arial Rounded MT Bold", system-ui, sans-serif';

// ---------- avioncito de cartón ----------
export function crearAvion() {
  const G = new THREE.Group(), K = 0xcf9a5e, K2 = 0xb98449, IN = 0x9a6a38, Y = 0xfacc15, N = 0x1b1b20;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .72 }), brillo = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28 });
  const L = [], B = [], cj = (w, h, d, r = .03) => caja(w, h, d, r, 2), t = .07;
  // caja abierta: piso, costados, frente y fondo
  L.push(pieza(cj(1.5, t, 2.5), K2, [0, -.5, .1]));
  for (const s of [-1, 1]) L.push(pieza(cj(t, .78, 2.5), K, [s * .75, -.11, .1]), pieza(cj(t * .6, .76, 2.46), IN, [s * .70, -.11, .1]));
  L.push(pieza(cj(1.5, .78, t), K, [0, -.11, 1.35]), pieza(cj(1.5, .78, t), K, [0, -.11, -1.15]), pieza(cj(1.4, .75, .03), IN, [0, -.11, 1.30]), pieza(cj(1.4, .75, .03), IN, [0, -.11, -1.10]));
  // tapas abiertas
  for (const s of [-1, 1]) L.push(pieza(cj(.42, .05, 2.3), K, [s * .93, .36, .1], [0, 0, s * .4]));
  // trompa: caja chica con cinta amarilla
  L.push(pieza(cj(.98, .6, .55, .07), K, [0, -.14, -1.42]), pieza(cj(1.01, .15, .57, .04), Y, [0, -.14, -1.42])); B.push(pieza(new THREE.CylinderGeometry(.13, .18, .2, 28), N, [0, -.14, -1.76], [PI / 2, 0, 0]));
  // alas con el canto acanalado a la vista
  const ala = (w, d, y, z, c = K) => { L.push(pieza(cj(w, .035, d, .015), c, [0, y + .035, z]), pieza(cj(w, .035, d, .015), c, [0, y - .035, z])); const g = new THREE.CylinderGeometry(.026, .026, d * .985, 6), n = Math.round(w / .062); for (let i = 0; i <= n; i++) L.push(pieza(g, IN, [-w / 2 + .03 + i * (w - .06) / n, y, z], [PI / 2, 0, 0])); };
  ala(5.0, 1.15, .0, -.25);
  for (const s of [-1, 1]) { L.push(pieza(cj(.34, .085 + .02, 1.17), Y, [s * 2.2, .0, -.25]), pieza(cj(.1, .085 + .022, 1.172), N, [s * 1.95, .0, -.25]), pieza(cj(.05, .34, 1.0), K, [s * 2.5, .13, -.25], [0, 0, -s * .25])); B.push(pieza(new THREE.CylinderGeometry(.03, .03, .78, 8), 0xf3e6cf, [s * 1.2, -.24, -.25], [0, 0, s * 1.02])); }
  // cola
  L.push(pieza(cj(2.1, .07, .62), K, [0, -.42, 1.68]), pieza(cj(.24, .09, .64), Y, [.88, -.42, 1.68]), pieza(cj(.24, .09, .64), Y, [-.88, -.42, 1.68]));
  const timon = (() => { const s = new THREE.Shape(); s.moveTo(-.35, 0); s.lineTo(.42, 0); s.lineTo(.5, .82); s.quadraticCurveTo(.48, .98, .32, .98); s.lineTo(.12, .96); s.lineTo(-.35, 0); const g = new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 2 }); g.translate(0, 0, -.035); g.rotateY(-PI / 2); return g; })();
  for (const s of [-1, 1]) L.push(pieza(timon, s > 0 ? K : K, [s * .84, -.38, 1.66], [0, 0, -s * .1], .8));
  // cinta de embalar y rueditas
  L.push(pieza(cj(1.53, .12, 2.54), Y, [0, -.4, .1])); for (const s of [-1, 1]) { B.push(pieza(new THREE.CylinderGeometry(.24, .24, .16, 24), N, [s * .62, -.82, -.7], [0, 0, PI / 2]), pieza(new THREE.CylinderGeometry(.11, .11, .18, 20), Y, [s * .62, -.82, -.7], [0, 0, PI / 2]), pieza(new THREE.CylinderGeometry(.03, .03, .34, 8), 0xf3e6cf, [s * .62, -.64, -.7])); }
  // manubrio
  B.push(pieza(new THREE.CylinderGeometry(.055, .055, 1.5, 14), N, [0, .36, -.66], [0, 0, PI / 2]), pieza(new THREE.CylinderGeometry(.045, .045, .7, 10), 0x6b3f1d, [0, .05, -.74], [.22, 0, 0]));
  const cuerpo = new THREE.Mesh(juntar(L), mat), duro = new THREE.Mesh(juntar(B), brillo); for (const m of [cuerpo, duro]) { m.castShadow = m.receiveShadow = true; G.add(m); }
  // leyenda de atrás y costados
  const cartel = (w, h, f) => new THREE.MeshStandardMaterial({ map: lienzo(w, h, f), transparent: true, roughness: .8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const atras = new THREE.Mesh(new THREE.PlaneGeometry(1.34, .56), cartel(512, 214, (x, w, h) => { x.fillStyle = '#3a2410'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `50px ${LETRA}`; x.fillText('LLENO DE OFERTAS', w / 2, h / 2, w - 24); })); atras.position.set(0, -.1, 1.392); G.add(atras);
  for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .3), cartel(512, 140, (x, w, h) => { x.fillStyle = '#3a2410'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `64px ${LETRA}`; x.fillText('CAZADOR', w / 2, h / 2); })); c.position.set(s * .79, -.13, .82); c.rotation.y = s * PI / 2; G.add(c); }
  // hélice
  const H = new THREE.Group(), hp = []; for (let i = 0; i < 2; i++) hp.push(pieza(new RoundedBoxGeometry(.15, .72, .04, 3, .018), Y, [0, i ? -.37 : .37, 0], [0, i ? -.45 : .45, 0])); hp.push(pieza(new THREE.SphereGeometry(.105, 24, 16), 0xe8453c, [0, 0, -.03])); H.add(new THREE.Mesh(juntar(hp), brillo)); H.position.set(0, -.14, -1.88);
  const disco = new THREE.Mesh(new THREE.CircleGeometry(.74, 48), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: .1, side: 2, depthWrite: false })); disco.position.z = -.01; H.add(disco); G.add(H); G.userData = { helice: H, mat, brillo };
  const c0 = cuerpo.geometry.attributes.color.array.slice();
  G.userData.dorado = si => { const a = cuerpo.geometry.attributes.color, k = new THREE.Color(0xffc21a); for (let i = 0; i < a.count; i++) { const j = i * 3, lum = (c0[j] + c0[j + 1] + c0[j + 2]) / 3, esY = c0[j] > .9, neg = lum < .05; if (si && !neg) a.setXYZ(i, esY ? 1 : k.r * (.55 + lum), esY ? .96 : k.g * (.55 + lum), esY ? .8 : k.b * (.4 + lum)); else a.setXYZ(i, c0[j], c0[j + 1], c0[j + 2]); } a.needsUpdate = true; mat.roughness = si ? .24 : .72; mat.metalness = si ? .55 : 0; };
  return G;
}

// ---------- productos en oferta ----------
const pant = (w, h, z, a, b, pos = [0, 0, 0], rot = [0, 0, 0]) => { // pantalla con degradé
  const g = new THREE.PlaneGeometry(w, h, 4, 4), p = pieza(g, 0xffffff), A = new THREE.Color(a), B = new THREE.Color(b), c = new THREE.Color(), P = p.attributes.position, C = p.attributes.color; for (let i = 0; i < P.count; i++) { c.copy(A).lerp(B, Math.min(1, Math.max(0, .5 + P.getX(i) / w * .5 + P.getY(i) / h * .5))); C.setXYZ(i, c.r, c.g, c.b); } p.translate(0, 0, z); p.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(1, 1, 1))); return p; };
const cil = (r, h, s = 24, r2 = r) => new THREE.CylinderGeometry(r2, r, h, s);
export const RUBROS = [
  { id: 'celulares', nombre: 'de celulares', f: () => [pieza(caja(.86, 1.66, .14, .12, 4), 0x20222b), pieza(caja(.9, 1.7, .09, .12, 4), 0xc9ced8), pant(.76, 1.52, .074, 0xff5fa2, 0x4cc9ff), pieza(caja(.42, .42, .06, .1), 0x3b3f4c, [.17, .55, -.08]), ...[[.08, .63], [.27, .63], [.08, .46]].map(([x, y]) => pieza(cil(.07, .05), 0x0a0a0f, [x, y, -.12], [PI / 2, 0, 0])), pieza(caja(.2, .05, .01, .02), 0x0a0a0f, [0, .66, .078])] },
  { id: 'notebooks', nombre: 'de notebooks', f: () => [pieza(caja(1.7, .1, 1.15, .05), 0xd5dae3, [0, -.45, .1]), pieza(caja(1.46, .02, .5, .01), 0x2b2f3a, [0, -.39, -.06]), pieza(caja(.46, .02, .28, .01), 0xaab1bf, [0, -.39, .42]), pieza(caja(1.7, 1.1, .08, .05), 0xd5dae3, [0, .12, -.62], [-.24, 0, 0]), pieza(caja(1.62, 1.0, .03, .02), 0x15171d, [0, .125, -.585], [-.24, 0, 0]), pant(1.5, .88, .022, 0x6a5cff, 0x58e6d9, [0, .13, -.58], [-.24, 0, 0])] },
  { id: 'tv', nombre: 'de teles', f: () => [pieza(caja(2.1, 1.24, .12, .04), 0x17181d, [0, .12, 0]), pant(1.98, 1.1, .066, 0xff8a3d, 0xffe14d, [0, .13, 0]), pieza(new THREE.SphereGeometry(.2, 18, 12), 0xffffff, [-.35, .2, .07], [0, 0, 0], [1, 1, .06]), pieza(new THREE.ConeGeometry(.42, .5, 3), 0x2f9e6e, [.45, -.15, .075], [0, 0, 0], [1, 1, .05]), ...[-.6, .6].map(x => pieza(caja(.1, .3, .5, .04), 0x2b2d35, [x, -.6, 0]))] },
  { id: 'tablets', nombre: 'de consolas', f: () => [pieza(caja(1.1, .62, .3, .15, 4), 0xf4f6fa), ...[-1, 1].map(s => pieza(new THREE.CapsuleGeometry(.24, .48, 6, 14), 0xf4f6fa, [s * .62, -.22, 0], [0, 0, s * .38])), ...[[-.3, -.06], [.24, -.1]].map(([x, y]) => pieza(cil(.13, .16), 0x23252e, [x, y, .2], [PI / 2, 0, 0])), pieza(caja(.34, .1, .06, .03), 0x23252e, [-.56, .12, .16]), pieza(caja(.1, .34, .06, .03), 0x23252e, [-.56, .12, .16]), ...[[.58, .24, 0xfacc15], [.72, .12, 0xff5a5f], [.44, .12, 0x3aa0ff], [.58, 0, 0x2bb673]].map(([x, y, c]) => pieza(cil(.068, .07), c, [x, y, .18], [PI / 2, 0, 0])), pieza(caja(.34, .2, .04, .05), 0x2c6bff, [0, .15, .15])] },
  { id: 'aires', nombre: 'de heladeras y aires', f: () => [pieza(caja(1.05, 1.9, .8, .1, 4), 0xe9eef4), pieza(caja(1.0, .03, .03, .01), 0x8b95a3, [0, .32, .4]), pieza(caja(.07, .42, .09, .03), 0x6d7887, [-.38, .6, .44]), pieza(caja(.07, .62, .09, .03), 0x6d7887, [-.38, -.12, .44]), pieza(caja(.26, .34, .02, .02), 0x17202b, [.16, -.05, .405]), pieza(caja(.16, .07, .01, .01), 0x58e6d9, [.16, .03, .418]), pieza(caja(.9, .08, .7, .03), 0x58616d, [0, -.97, 0])] },
  { id: 'hogar', nombre: 'para la casa', f: () => [pieza(new THREE.LatheGeometry([[0, -.75], [.56, -.75], [.66, -.66], [.7, -.2], [.68, .35], [.56, .68], [.3, .8], [0, .82]].map(p => new THREE.Vector2(...p)), 32), 0x26282f), pieza(caja(.78, .62, .2, .1), 0x34373f, [0, -.2, .58]), pieza(caja(.2, .16, .5, .06), 0xfacc15, [0, -.12, .84]), pieza(cil(.24, .05), 0xd7dbe2, [0, .44, .56], [1.2, 0, 0]), pieza(cil(.05, .07), 0xff5a5f, [0, .46, .6], [1.2, 0, 0]), pieza(new THREE.TorusGeometry(.685, .02, 8, 40), 0xfacc15, [0, .12, 0], [PI / 2, 0, 0])] },
  { id: 'verano', nombre: 'para el verano', f: () => [...[0, 1, 2].map(i => pieza(new THREE.TorusGeometry(.78, .2, 14, 36), i % 2 ? 0xffffff : 0x2aa5ff, [0, -.5 + i * .3, 0], [PI / 2, 0, 0])), pieza(cil(.72, .06, 32), 0x7be8f5, [0, .06, 0]), pieza(new THREE.SphereGeometry(.24, 18, 14), 0xffd21f, [.2, .28, .12]), pieza(new THREE.SphereGeometry(.15, 16, 12), 0xffd21f, [.2, .54, .18]), pieza(new THREE.ConeGeometry(.06, .14, 10), 0xff7a1a, [.2, .53, .35], [PI / 2, 0, 0]), ...[.15, .25].map(x => pieza(new THREE.SphereGeometry(.025, 8, 6), 0x111111, [x, .58, .31]))] },
];
export function crearCosas(scene) {
  const mat = curvar(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .32, emissive: 0xffffff, emissiveIntensity: .05 }));
  const halo = lienzo(128, 128, x => { const g = x.createRadialGradient(64, 64, 8, 64, 64, 64); g.addColorStop(0, 'rgba(255,246,190,.95)'); g.addColorStop(.35, 'rgba(255,222,90,.5)'); g.addColorStop(.7, 'rgba(255,205,40,.16)'); g.addColorStop(1, 'rgba(255,205,40,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const etq = lienzo(160, 96, x => { x.fillStyle = '#16a34a'; x.beginPath(); x.roundRect(6, 6, 148, 84, 26); x.fill(); x.lineWidth = 7; x.strokeStyle = '#fff'; x.stroke(); x.lineWidth = 14; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(52, 50); x.lineTo(72, 70); x.lineTo(110, 28); x.stroke(); });
  const matHalo = curvarSprite(new THREE.SpriteMaterial({ map: halo, transparent: true, depthWrite: false, opacity: .8, fog: false })), matEtq = curvarSprite(new THREE.SpriteMaterial({ map: etq, transparent: true, depthWrite: false, fog: false }));
  const geos = RUBROS.map(r => { const g = juntar(r.f()); g.computeBoundingBox(); return g; });
  // globo: precio inflado
  const gGlobo = (() => { const pts = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * PI, k = Math.sin(a), y = -Math.cos(a); pts.push(new THREE.Vector2(Math.max(.0001, k * (1.02 + .1 * y)), y * 1.16 + .06)); } return juntar([pieza(new THREE.LatheGeometry(pts, 36), 0xf0262f), pieza(new THREE.ConeGeometry(.17, .22, 14), 0xc9141d, [0, -1.18, 0]), pieza(new THREE.CylinderGeometry(.018, .018, 1.5, 6), 0xffffff, [.03, -1.95, 0], [0, 0, .05])]); })();
  const matG = curvar(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .14, emissive: 0xff2a2a, emissiveIntensity: .16 }));
  const txt = ['$$$', '-90%', '-80%'].map(s => curvarSprite(new THREE.SpriteMaterial({ map: lienzo(256, 128, x => { x.font = `92px ${LETRA}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 16; x.lineJoin = 'round'; x.strokeStyle = '#8d0b12'; x.strokeText(s, 128, 66); x.fillStyle = '#fff'; x.fillText(s, 128, 66); }), transparent: true, depthWrite: false, fog: false })));
  const gAro = juntar([pieza(new THREE.TorusGeometry(2.15, .17, 14, 56), 0xffc61a), pieza(new THREE.TorusGeometry(2.15, .09, 10, 56), 0xffffff, [0, 0, .13]), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => pieza(new THREE.ConeGeometry(.2, .5, 4), 0xfff1a8, [Math.cos(i * PI / 4) * 2.15, Math.sin(i * PI / 4) * 2.15, -.32], [-PI / 2, 0, 0]))]);
  const matA = curvar(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .2, metalness: .15, emissive: 0xffb400, emissiveIntensity: .45 }));
  const libres = { producto: [], globo: [], aro: [] }, vivos = [];
  const nuevo = tipo => { const g = new THREE.Group(); let m; if (tipo === 'producto') { const h = new THREE.Sprite(matHalo); h.scale.setScalar(3.7); h.position.z = -1.1; h.renderOrder = -1; g.add(h); m = new THREE.Mesh(geos[0], mat); const e = new THREE.Sprite(matEtq); e.scale.set(.82, .49, 1); e.position.set(.72, .98, .9); g.add(e); } else if (tipo === 'globo') { m = new THREE.Mesh(gGlobo, matG); const s = new THREE.Sprite(txt[0]); s.scale.set(1.75, .875, 1); s.position.set(0, .05, 1.25); g.add(s); g.userData.txt = s; } else m = new THREE.Mesh(gAro, matA); m.frustumCulled = false; g.add(m); g.userData.m = m; g.userData.tipo = tipo; scene.add(g); return g; };
  return { vivos,
    poner(tipo, x, y, z, k = 0) { const g = libres[tipo].pop() || nuevo(tipo), u = g.userData; g.visible = true; g.position.set(x, y, z); g.scale.setScalar(1); g.rotation.set(0, 0, 0); Object.assign(u, { k, x, y, t: Math.random() * 6, hecho: false }); if (tipo === 'producto') u.m.geometry = geos[k]; if (tipo === 'globo') u.txt.material = txt[k % 3]; vivos.push(g); return g; },
    sacar(i) { const g = vivos[i]; g.visible = false; libres[g.userData.tipo].push(g); vivos.splice(i, 1); },
    vaciar() { while (vivos.length) this.sacar(vivos.length - 1); } };
}
function curvarSprite(m) { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('gl_Position = projectionMatrix * mvPosition;', `mvPosition.y -= ${CURVA} * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;`); }; return m; }

// ---------- chispas ----------
export function crearChispas(scene, N = 260) {
  const P = new Float32Array(N * 3), C = new Float32Array(N * 3), S = new Float32Array(N), D = Array.from({ length: N }, () => ({ v: [0, 0, 0], t: 0, d: 1, s: 0, g: 0 })); let q = 0; P.fill(-999);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('tam', new THREE.BufferAttribute(S, 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uE: { value: 800 } }, vertexShader: 'attribute float tam; attribute vec3 color; varying vec3 c; uniform float uE; void main(){ c=color; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=tam*uE/-p.z; }', fragmentShader: 'varying vec3 c; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor=vec4(c, smoothstep(.5,.34,d)); \n#include <colorspace_fragment>\n}' })); m.frustumCulled = false; m.renderOrder = 5; scene.add(m);
  const c = new THREE.Color();
  return { m,
    lanzar(x, y, z, n, cols, { f = 6, s = .22, d = .7, g = -7, vz = 0 } = {}) { for (let i = 0; i < n; i++) { const p = D[q], a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), k = f * (.4 + Math.random() * .6); p.v = [Math.sin(b) * Math.cos(a) * k, Math.sin(b) * Math.sin(a) * k, Math.cos(b) * k + vz]; p.t = 0; p.d = d * (.6 + Math.random() * .6); p.s = s * (.6 + Math.random() * .8); p.g = g; P.set([x, y, z], q * 3); c.set(cols[i % cols.length]); C.set([c.r, c.g, c.b], q * 3); q = (q + 1) % N; } },
    mover(dt) { for (let i = 0; i < N; i++) { const p = D[i]; if (p.t >= p.d) { S[i] = 0; continue; } p.t += dt; p.v[1] += p.g * dt; for (let k = 0; k < 3; k++) P[i * 3 + k] += p.v[k] * dt; S[i] = p.s * Math.max(0, 1 - p.t / p.d); } g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = g.attributes.tam.needsUpdate = true; } };
}
