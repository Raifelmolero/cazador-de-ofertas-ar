// El río, las orillas, el cielo y las nubes. Todo se curva hacia el horizonte como un planeta de juguete
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const LARGO = 240, CURVA = .00085;
export const azar = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const curvar = m => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n mvPosition.y -= ' + CURVA + ' * mvPosition.z * mvPosition.z; gl_Position = projectionMatrix * mvPosition;'); }; return m; };
// pieza de color para juntar muchas en una sola malla
export const pieza = (geo, color, pos = [0, 0, 0], rot = [0, 0, 0], esc = 1) => {
  let g = geo.index ? geo.toNonIndexed() : geo.clone(); g.deleteAttribute('uv');
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), Array.isArray(esc) ? new THREE.Vector3(...esc) : new THREE.Vector3(esc, esc, esc)));
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g;
};
export const juntar = L => mergeGeometries(L);
export const caja = (w, h, d, r = .08, s = 3) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2, h / 2, d / 2));
const W = Math.PI * 2 / LARGO;
export const orilla = (lado, l) => 12.5 + 2.2 * Math.sin(W * 3 * l + lado * 1.3) + 1.2 * Math.sin(W * 7 * l + lado * 2.1);

const H = [ // mañana, tarde, anochecer
  { arriba: 0x2f9bea, horiz: 0xc4ecff, sol: 0xfff2bd, hondo: 0x0f86bd, claro: 0x56dcd0, luz: 0xfff6e6, fuerza: 2.5, hemi: 1.25, suelo: 0x9fc48a, ventana: 0x8fc6de },
  { arriba: 0x4a86dd, horiz: 0xffd09a, sol: 0xffd76a, hondo: 0x1a719f, claro: 0x62c9b6, luz: 0xffe3b4, fuerza: 2.5, hemi: 1.1, suelo: 0xc9a878, ventana: 0xffe49a },
  { arriba: 0x343a8c, horiz: 0xff9277, sol: 0xffb066, hondo: 0x2a4a8f, claro: 0x8a86cf, luz: 0xffc0a0, fuerza: 2.0, hemi: 1.15, suelo: 0x8a6fa8, ventana: 0xffd75e },
].map(p => Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v > 10 ? new THREE.Color(v) : v])));

export function crearMundo(scene) {
  const U = { uS: { value: 0 }, uT: { value: 0 }, uP: { value: new THREE.Vector4(0, 4, 0, 1) }, uArriba: { value: new THREE.Color() }, uHoriz: { value: new THREE.Color() }, uSol: { value: new THREE.Color() }, uHondo: { value: new THREE.Color() }, uClaro: { value: new THREE.Color() }, uSolDir: { value: new THREE.Vector3(.16, .13, -1).normalize() } };
  scene.fog = new THREE.Fog(0xffffff, 70, 205);
  // ---------- cielo ----------
  const cielo = new THREE.Mesh(new THREE.SphereGeometry(380, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: U,
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `uniform vec3 uArriba,uHoriz,uSol,uSolDir; varying vec3 d;
      void main(){ vec3 n = normalize(d); float h = n.y + .07, k = pow(clamp(h*1.5,0.,1.), .62); vec3 c = mix(uHoriz, uArriba, k);
        float s = max(dot(n, uSolDir), 0.); c += uSol * (pow(s, 7.)*.22 + pow(s, 60.)*.35); c = mix(c, vec3(2.2,2.1,1.8), smoothstep(.9982,.9988,s));
        float a = atan(n.x, -n.z), r = .5+.5*sin(a*22. + sin(a*7.)*2.); c += uSol * r * pow(s, 14.) * .1;
        gl_FragColor = vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  cielo.renderOrder = -10; cielo.frustumCulled = false; scene.add(cielo);
  // ---------- agua ----------
  const ag = new THREE.PlaneGeometry(150, 250, 30, 90); ag.rotateX(-Math.PI / 2); ag.translate(0, 0, -105);
  const agua = new THREE.Mesh(ag, new THREE.ShaderMaterial({ uniforms: U,
    vertexShader: `varying vec3 w; varying float vz; void main(){ w = (modelMatrix*vec4(position,1.)).xyz; vec4 m = viewMatrix*vec4(w,1.); vz = -m.z; m.y -= ${CURVA}*m.z*m.z; gl_Position = projectionMatrix*m; }`,
    fragmentShader: `uniform float uS,uT; uniform vec4 uP; uniform vec3 uArriba,uHoriz,uSol,uHondo,uClaro,uSolDir; varying vec3 w; varying float vz;
      float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float no(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
      float ola(vec2 p){ return no(p*.55+vec2(uT*.35,uT*.2))*.6 + no(p*1.3-vec2(uT*.5,-uT*.3))*.3 + no(p*3.1+vec2(uT*.9,0.))*.13; }
      float ori(float s,float l){ float k=${W.toFixed(7)}; return 12.5+2.2*sin(k*3.*l+s*1.3)+1.2*sin(k*7.*l+s*2.1); }
      void main(){ float l = mod(uS - w.z, ${LARGO}.); vec2 p = vec2(w.x, uS - w.z); float lejos = smoothstep(30.,130.,vz);
        float e=.18, o=ola(p); vec3 n = normalize(vec3((o-ola(p+vec2(e,0.)))*1.6*(1.-lejos*.75), 1., -(o-ola(p+vec2(0.,e)))*1.6*(1.-lejos*.75)));
        vec3 v = normalize(cameraPosition - w); float fr = pow(1.-max(dot(n,v),0.), 3.2);
        float b = w.x>0. ? ori(1.,l)-w.x : ori(-1.,l)+w.x; // distancia a la costa
        vec3 c = mix(uClaro, uHondo, smoothstep(0.,7.5,b + (o-.5)*2.)); c *= .86 + .3*o;
        vec3 r = reflect(-v,n); vec3 sk = mix(uHoriz, uArriba, pow(clamp(r.y*1.3,0.,1.),.6)); c = mix(c, sk, clamp(fr*.85+.06,0.,.9));
        float sp = max(dot(r, uSolDir),0.); c += uSol*(pow(sp,90.)*1.5 + pow(sp,12.)*.16);
        float ca = smoothstep(.62,.72,no(p*.9+vec2(o*1.5,uT*.25)))*smoothstep(7.,0.,b)*.18; c += ca; // dibujos de luz en lo playo
        float es = smoothstep(.5,.0,abs(b-1.0-.45*sin(uT*1.1+l*.35)-o*.9)) * .9 + smoothstep(.9,.1,b)*.55; c = mix(c, vec3(1.), clamp(es,0.,.85));
        float ch = smoothstep(.72,.84,o+.10*no(p*7.))*(1.-lejos)*.2; c = mix(c, vec3(1.), ch);
        // sombra del avioncito: cuerpo y alas
        vec2 q = w.xz - vec2(uP.x - uP.y*.28, uP.y*.10 + .2); q.x += (o-.5)*.5; float bl = .10+uP.y*.045; float al = length(max(abs(q*vec2(1.,1.)-vec2(0.,-.1))-vec2(1.9*uP.w,.35),0.)), cu = length(max(abs(q)-vec2(.45,1.),0.)); float so = 1.-smoothstep(0.,bl*3.,min(al,cu)); c *= 1. - so*mix(.5,.22,clamp(uP.y/9.,0.,1.));
        c = mix(c, uHoriz, smoothstep(70.,205.,vz)); gl_FragColor = vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); agua.frustumCulled = false; scene.add(agua);
  // ---------- orillas ----------
  const matT = curvar(new THREE.MeshLambertMaterial({ vertexColors: true })), matV = curvar(new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const esf = new THREE.IcosahedronGeometry(1, 2), esfL = new THREE.IcosahedronGeometry(1, 1), cil = new THREE.CylinderGeometry(1, 1, 1, 10), con = new THREE.ConeGeometry(1, 1, 9), cj = new THREE.BoxGeometry(1, 1, 1), techo = (() => { const g = new THREE.CylinderGeometry(.72, .72, 1, 3, 1); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI); g.translate(0, .36, 0); return g; })();
  const R = azar(20270101), ALT = (lado, l, d) => { const s = Math.min(1, Math.max(0, (d + .6) / 4)), h = Math.min(1, Math.max(0, (d - 5) / 26)); return -1.1 + 2.3 * s * s * (3 - 2 * s) + h * h * (3 - 2 * h) * (7 + 3.5 * Math.sin(W * 4 * l + lado) + 2 * Math.sin(W * 9 * l + lado * 3)) * .8; };
  const tramos = [], ARENA = new THREE.Color(0xffe2a0), PASTO = new THREE.Color(0x86cf4f), PASTO2 = new THREE.Color(0x3f9f52), ROCA = new THREE.Color(0x57a86a);
  const esf2 = esf, nx = 26, nz = 20, TR = 40;
  const jacaranda = (L, x, y, z, k, tonos, lejos) => { const esf = lejos ? esfL : esf2; L.push(pieza(cil, 0x7a4b32, [x, y + .9 * k, z], [0, 0, .08], [.17 * k, 2 * k, .17 * k])); for (let i = 0; i < 5; i++) { const a = i * 1.3 + x; L.push(pieza(esf, tonos[i % tonos.length], [x + Math.cos(a) * .75 * k * (i ? 1 : 0), y + (2.35 + (i % 3) * .38) * k, z + Math.sin(a) * .75 * k * (i ? 1 : 0)], [0, a, 0], (i ? .82 : 1.15) * k)); } };
  const palmera = (L, x, y, z, k) => { L.push(pieza(new THREE.CylinderGeometry(.09, .16, 3.2, 8), 0x9a6a3f, [x, y + 1.6 * k, z], [0, 0, .09], k)); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; L.push(pieza(esf, i % 2 ? 0x3fae57 : 0x2f934b, [x - .15 * k + Math.cos(a) * .78 * k, y + (3.1 + .05 * (i % 2)) * k, z + Math.sin(a) * .78 * k], [0, -a, -.42], [.85 * k, .1 * k, .24 * k])); } };
  const casa = (L, V, x, y, z, ry, w, h, c, ct) => { const T = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z), A = [pieza(cj, c, [0, h / 2, 0], [0, 0, 0], [w, h, w * .9]), pieza(techo, ct, [0, h, 0], [0, 0, 0], [w * .92, w * .55, w * 1.05]), pieza(cj, 0x6a3b22, [-w * .18, .42, w * .46], [0, 0, 0], [.34, .84, .05]), pieza(cj, 0xffffff, [w * .2, h * .55, w * .452], [0, 0, 0], [.5, .56, .05])]; A.forEach(g => g.applyMatrix4(T)); L.push(...A); const v = pieza(cj, 0xffffff, [w * .2, h * .55, w * .47], [0, 0, 0], [.38, .44, .05]), v2 = pieza(cj, 0xffffff, [-w * .47, h * .55, 0], [0, 0, 0], [.1, .5, .44]), v3 = pieza(cj, 0xffffff, [w * .47, h * .55, 0], [0, 0, 0], [.1, .5, .44]); [v, v2, v3].forEach(g => { g.applyMatrix4(T); V.push(g); }); };
  const CAS = [[0xf25c54, 0x3d5a80], [0xffc93c, 0xc8553d], [0x3ab0ff, 0xf4f1de], [0x7bd389, 0x8d5a97], [0xff8c42, 0x355070], [0xf7a1c4, 0x6d597a]];
  for (let t = 0; t < LARGO / TR; t++) {
    const g = new THREE.Group(), L = [], V = [];
    for (const lado of [-1, 1]) {
      const P = [], C = [], I = [], c = new THREE.Color();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const l = t * TR + j / nz * TR, d = -1.5 + 62 * (i / nx) ** 1.9, y = ALT(lado, l, d), x = lado * (orilla(lado, l) + d); P.push(x, y, -(l - t * TR));
        const b = .5 + .5 * Math.sin(x * .9 + l * .7) * Math.sin(l * .31); c.copy(ARENA).lerp(PASTO, Math.min(1, Math.max(0, (y - .75) * 3))).lerp(PASTO2, Math.min(.85, Math.max(0, (y - 1.2) * .16)) + b * .14 * (y > 1.1 ? 1 : 0)).lerp(ROCA, Math.min(.6, Math.max(0, (y - 6) * .1))); C.push(c.r, c.g, c.b); }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, e = a + nx + 1, f = e + 1; lado > 0 ? I.push(a, b, e, b, f, e) : I.push(a, e, b, b, e, f); }
      const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); s.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); s.setIndex(I); s.computeVertexNormals(); const sm = new THREE.Mesh(s, matT); sm.frustumCulled = false; g.add(sm);
      const poner = (d, l, f) => { const L0 = t * TR + l, x = lado * (orilla(lado, L0) + d); f(x, ALT(lado, L0, d) - .12, -l); };
      for (let k = 0; k < 15; k++) { const l = (k + R()) / 15 * TR, d = 2.6 + R() ** 1.6 * 24, q = R(), e = .95 + R() * .75; poner(d, l, (x, y, z) => q < .42 ? jacaranda(L, x, y, z, e, [0x9b6fe0, 0xb48af0, 0x8457cf], d > 8) : q < .74 ? jacaranda(L, x, y, z, e, [0x4fb356, 0x67c65c, 0x3a9a4d], d > 8) : q < .9 ? palmera(L, x, y, z, e * 1.1) : (L.push(pieza(con, 0x2f8a55, [x, y + 1.5 * e, z], [0, 0, 0], [1 * e, 2.1 * e, 1 * e]), pieza(con, 0x3ba163, [x, y + 2.5 * e, z], [0, 0, 0], [.75 * e, 1.7 * e, .75 * e]), pieza(cil, 0x7a4b32, [x, y + .3, z], [0, 0, 0], [.15, .8, .15])))); }
      for (let k = 0; k < 4; k++) { const l = 4 + k * 10 + R() * 4, d = 3.4 + R() * 5, cc = CAS[Math.floor(R() * CAS.length)]; poner(d, l, (x, y, z) => casa(L, V, x, y, z, -lado * (1.1 + R() * .5), 1.7 + R() * .6, 1.5 + R() * .9, cc[0], cc[1])); }
      for (let k = 0; k < 6; k++) poner(.4 + R() * 1.4, R() * TR, (x, y, z) => L.push(pieza(esf, [0xc9b79a, 0xa9b0b5, 0xd9c8a8][k % 3], [x, y + .05, z], [R(), R(), 0], [.3 + R() * .35, .25 + R() * .2, .3 + R() * .3])));
    }
    if (t === 1) { const x = orilla(1, 62) + 3.2, z = -22; for (let i = 0; i < 6; i++) L.push(pieza(new THREE.CylinderGeometry(.95 - i * .1, 1.05 - i * .1, 1.5, 16), i % 2 ? 0xffffff : 0xe8453c, [x, 1.4 + i * 1.5, z])); L.push(pieza(cil, 0x23324a, [x, 9.75, z], [0, 0, 0], [.75, .15, .75]), pieza(con, 0xe8453c, [x, 11.1, z], [0, 0, 0], [.72, .9, .72])); V.push(pieza(cil, 0xffffff, [x, 10.25, z], [0, 0, 0], [.42, .9, .42])); }
    if (t === 4) { const x = -orilla(-1, 180) - 6.5, z = -20; L.push(pieza(cj, 0xd9d2c3, [x, 1.4, z], [0, 0, 0], [4, .7, 4]), pieza(new THREE.CylinderGeometry(.72, 1.15, 15, 4), 0xfbf7ee, [x, 9, z], [0, Math.PI / 4, 0]), pieza(new THREE.ConeGeometry(.72, 1.5, 4), 0xf1ecdf, [x, 17.2, z], [0, Math.PI / 4, 0])); }
    if (t === 2 || t === 5) { // puente de hierro
      const z = -20, c1 = t === 2 ? 0xe8453c : 0xfacc15, c2 = t === 2 ? 0xffffff : 0x1b1b20; for (const s of [-1, 1]) { for (const dz of [-.8, .8]) L.push(pieza(cj, c1, [s * 11.2, 6.2, z + dz], [0, 0, 0], [.55, 12.6, .4])); for (let i = 0; i < 6; i++) L.push(pieza(cj, c1, [s * 11.2, 1.8 + i * 2, z], [.9 * (i % 2 ? 1 : -1), 0, 0], [.2, 2.3, .2])); L.push(pieza(caja(2, 1.2, 3, .2), 0xcfc6b4, [s * 11.2, .2, z])); }
      L.push(pieza(cj, c1, [0, 11.2, z], [0, 0, 0], [26, .45, 2.2]), pieza(cj, c2, [0, 12.9, z - .9], [0, 0, 0], [26, .22, .2]), pieza(cj, c2, [0, 12.9, z + .9], [0, 0, 0], [26, .22, .2])); for (let i = -12; i <= 12; i++) for (const dz of [-.9, .9]) L.push(pieza(cj, c1, [i * 1.04, 12.1, z + dz], [0, 0, i % 2 ? .5 : -.5], [.16, 1.9, .16])); }
    const m = new THREE.Mesh(juntar(L), matT), v = new THREE.Mesh(juntar(V), matV); m.frustumCulled = v.frustumCulled = false; g.add(m, v); g.userData.l = t * TR; scene.add(g); tramos.push(g);
  }
  // ---------- nubes, globos, veleros ----------
  const matN = curvar(new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0xffffff, emissiveIntensity: .5 })), esN = new THREE.IcosahedronGeometry(1, 2), sueltos = [];
  const nube = s => { const r = azar(s), L = []; const n = 6; for (let i = 0; i < n; i++) { const a = (i / (n - 1) - .5) * 2, k = 1.5 * (1 - a * a * .55) * (.8 + r() * .4); L.push(pieza(esN, 0xffffff, [a * 3.6, k * .45 + r() * .3, (r() - .5) * 1.4], [0, 0, 0], [k * 1.1, k * .85, k])); } return juntar(L); }, NU = [1, 2, 3].map(nube);
  for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(NU[i % 3], matN), s = i % 2 ? 1 : -1; m.userData = { l: i * 15 + R() * 8, x: s * (7 + R() * 34), y: 13 + R() * 13, v: .0 }; m.scale.setScalar(.9 + R() * 1.1); m.frustumCulled = false; scene.add(m); sueltos.push(m); }
  const gl = (a, b) => { const L = [], n = 10; for (let i = 0; i < n; i++) L.push(pieza(new THREE.SphereGeometry(2, 4, 16, i / n * 6.2832, 6.2832 / n), i % 2 ? a : b, [0, 0, 0], [0, 0, 0], [1, 1.12, 1])); L.push(pieza(new THREE.CylinderGeometry(.9, .42, 1.1, 14, 1, true), a, [0, -2.25, 0]), pieza(caja(.75, .6, .75, .1), 0xa9713c, [0, -3.7, 0])); for (const [x, z] of [[.3, .3], [-.3, .3], [.3, -.3], [-.3, -.3]]) L.push(pieza(cil, 0x5b4634, [x, -3.1, z], [0, 0, 0], [.02, .9, .02])); return juntar(L); };
  [[0xfacc15, 0x1b1b20, 30, -17, 14], [0xff6b6b, 0xfff4d6, 95, 18, 17], [0x38bdf8, 0xffffff, 150, -20, 19], [0xa78bfa, 0xfacc15, 205, 16, 13]].forEach(([a, b, l, x, y]) => { const m = new THREE.Mesh(gl(a, b), matT); m.userData = { l, x, y, v: 1 }; m.frustumCulled = false; scene.add(m); sueltos.push(m); });
  const ve = c => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0, 2.6); s.quadraticCurveTo(1.1, 1.2, 1.5, 0); s.lineTo(0, 0); const v = new THREE.ExtrudeGeometry(s, { depth: .04, bevelEnabled: false }), s2 = new THREE.Shape(); s2.moveTo(-.12, .1); s2.lineTo(-.12, 2.2); s2.lineTo(-1, .1); const v2 = new THREE.ExtrudeGeometry(s2, { depth: .04, bevelEnabled: false }); return juntar([pieza(esf, c, [0, .08, 0], [0, 0, 0], [1.35, .36, .5]), pieza(cil, 0x8a5a34, [-.05, 1.5, 0], [0, 0, 0], [.05, 2.9, .05]), pieza(v, 0xffffff, [0, .45, 0]), pieza(v2, 0xffd84d, [0, .45, 0])]); };
  [[0xe8453c, 20, -8.5], [0x2f6fde, 76, 8.6], [0xffffff, 128, -8.2], [0xff8c42, 168, 8.4], [0x2bb673, 222, -8.8]].forEach(([c, l, x]) => { const m = new THREE.Mesh(ve(c), matT); m.userData = { l, x, y: 0, v: 2, ry: R() * 2 }; m.rotation.y = m.userData.ry; m.scale.setScalar(1.15); m.frustumCulled = false; scene.add(m); sueltos.push(m); });
  // ---------- luces ----------
  const sol = new THREE.DirectionalLight(0xffffff, 2.4), hemi = new THREE.HemisphereLight(0xffffff, 0xa0c890, 1.2), contra = new THREE.DirectionalLight(0xffe0a0, 1.5); contra.position.set(3, 4, -12);
  scene.add(sol, sol.target, hemi, contra);
  const mez = (k, a, b, t, o) => o.copy(a[k]).lerp(b[k], t);
  return { U, sol, hemi, tramos,
    hora(h) { const i = Math.min(1, Math.floor(h * 2)), t = h * 2 - i, a = H[i], b = H[i + 1]; mez('arriba', a, b, t, U.uArriba.value); mez('horiz', a, b, t, U.uHoriz.value); mez('sol', a, b, t, U.uSol.value); mez('hondo', a, b, t, U.uHondo.value); mez('claro', a, b, t, U.uClaro.value); mez('luz', a, b, t, sol.color); mez('sol', a, b, t, contra.color); mez('ventana', a, b, t, matV.color); mez('suelo', a, b, t, hemi.groundColor); hemi.color.copy(U.uArriba.value).lerp(new THREE.Color(1, 1, 1), .62); sol.intensity = a.fuerza + (b.fuerza - a.fuerza) * t; hemi.intensity = a.hemi + (b.hemi - a.hemi) * t; scene.fog.color.copy(U.uHoriz.value); matN.emissive.copy(U.uHoriz.value).lerp(new THREE.Color(1, 1, 1), .25); },
    mover(S, t, cam) { U.uS.value = S; U.uT.value = t; cielo.position.copy(cam.position);
      for (const g of tramos) { let z = (S - g.userData.l) % LARGO; if (z > TR + 14) z -= LARGO; else if (z < TR + 14 - LARGO) z += LARGO; g.position.z = z; }
      for (const m of sueltos) { const u = m.userData; let z = (S - u.l) % LARGO; if (z > 24) z -= LARGO; m.position.set(u.x, u.y + (u.v === 1 ? Math.sin(t * .6 + u.l) * .6 : u.v === 2 ? Math.sin(t * 1.3 + u.l) * .08 - .02 : 0), z); if (u.v === 2) m.rotation.z = Math.sin(t * 1.1 + u.l) * .07; if (u.v === 1) m.rotation.y = t * .15; } } };
}
