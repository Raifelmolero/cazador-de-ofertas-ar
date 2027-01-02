// Carga los muñecos oficiales (modelos.js) y arma sus partes móviles
import * as THREE from 'three';
import { META, DATOS } from './modelos.js';

export function cargarPersonajes() {
  const bin = atob(DATOS), B = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) B[i] = bin.charCodeAt(i);
  const std = o => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
  const MAT = {
    mate: std({ roughness: .5 }), brillo: std({ roughness: .2 }),
    ojo: std({ roughness: .18, emissive: 0xffffff, emissiveIntensity: .32 }),
    luz: new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), iris: null,
  };
  const tex = new THREE.TextureLoader().load(META.ofertin.iris); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping;
  MAT.iris = new THREE.MeshStandardMaterial({ map: tex, roughness: .12 });

  const armar = D => {
    const root = new THREE.Group(), n = { root };
    const nodo = (k, padre) => { const g = new THREE.Group(), p = D.piv[k] || D.piv[k.split('_')[0]]; if (p) { g.position.fromArray(p[0]); g.rotation.set(...p[1]); g.scale.fromArray(p[2]); } (padre || root).add(g); return n[k] = g; };
    if (D.piv.torso) { nodo('torso'); nodo('head', n.torso); nodo('brazosA', n.torso); nodo('brazosB', n.torso); }
    else { n.cuerpo = root; nodo('head'); }
    for (const k in D.m) {
      const [parte, clase] = k.split('|'), d = D.m[k];
      const g = n[parte] || nodo(parte, D.par && D.par[parte] && D.par[parte] !== 'head' ? n[D.par[parte]] : n.head);
      const P = new Uint16Array(B.buffer, d.p, d.v * 3), pos = new Float32Array(d.v * 3), C = new Uint8Array(B.buffer, d.c, d.v * 3), col = new Float32Array(d.v * 3);
      for (let i = 0; i < pos.length; i++) { pos[i] = P[i] / 65535 * d.sc + d.lo[i % 3]; col[i] = (C[i] / 255) ** 2; }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(B.buffer, d.n, d.v * 3), 3, true));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      if (d.u) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(B.buffer, d.u, d.v * 2), 2));
      geo.setIndex(new THREE.BufferAttribute(d.v > 65535 ? new Uint32Array(B.buffer, d.x, d.i) : new Uint16Array(B.buffer, d.x, d.i), 1));
      const m = new THREE.Mesh(geo, MAT[clase]); m.castShadow = clase === 'mate' || clase === 'brillo'; m.receiveShadow = clase === 'mate'; g.add(m);
    }
    const base = {}; for (const s of ['L', 'R']) for (const k of ['lidU', 'lidD']) base[k + s] = n[k + s].rotation.x;
    n.parpado = k => { for (const s of ['L', 'R']) { n['lidU' + s].rotation.x = base['lidU' + s] * (1 - k) + .44 * k; n['lidD' + s].rotation.x = base['lidD' + s] * (1 - k) + .42 * k; } };
    return n;
  };
  const O = armar(META.ofertin), C = armar(META.changuito);
  const CARA = { sonrisa: 'mouth', risa: 'mouth_risa', sorpresa: 'mouth_sorpresa' }, cejaY = O.browL.position.y;
  O.cara = c => { for (const k in CARA) O[CARA[k]].visible = k === c; const y = { sonrisa: 0, risa: .1, sorpresa: .18 }[c], z = { sonrisa: -.04, risa: -.1, sorpresa: -.16 }[c]; O.browL.position.y = O.browR.position.y = cejaY + y; O.browL.rotation.z = z; O.browR.rotation.z = -z; };
  O.brazos = arriba => { O.brazosA.visible = !arriba; O.brazosB.visible = arriba; };
  O.cara('sonrisa'); O.brazos(false);
  return { O, C };
}
