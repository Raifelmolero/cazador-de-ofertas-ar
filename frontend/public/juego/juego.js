// Ofertín vuela: reglas del juego, cámara, controles y sonido
import * as THREE from 'three';
import { cargarPersonajes } from './personajes.js';
import { crearMundo } from './mundo.js';
import { crearAvion, crearCosas, crearChispas, RUBROS } from './cosas.js';

// ===== Para ajustar el juego =====
const SEGUNDOS = 45, VIDAS = 3, PARA_CHANGUITO = 50, PARA_DORADO = 100, RACHA = 20;
const WEB = 'https://cazadordeofertas.com.ar/';
const RANGOS = [[0, 'Aprendiz de cazador'], [25, 'Cazador de ofertas'], [60, 'Cazador experto'], [100, 'Leyenda de la caza']];

const $ = id => document.getElementById(id), { min, max, sin, cos, abs, random, exp, PI: pi } = Math;
const lim = (v, a, b) => max(a, min(b, v)), suave = (a, b, k, dt) => a + (b - a) * (1 - exp(-k * dt));
const guardado = (() => { let d = { record: 0, changuito: false, dorado: false, mudo: false }; try { Object.assign(d, JSON.parse(localStorage.getItem('ofertin-vuela') || '{}')); } catch (e) { } return d; })();
const guardar = () => { try { localStorage.setItem('ofertin-vuela', JSON.stringify(guardado)); } catch (e) { } };
// le cuenta a la página /juego qué pasó, para medirlo en Clarity
const avisar = que => { try { if (parent !== window) parent.postMessage({ ofertin: que }, location.origin); } catch (e) { } };
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

// la letra de los carteles tiene que estar lista antes de pintarlos
await Promise.race([document.fonts.load('50px "Lilita One"').catch(() => 0), new Promise(r => setTimeout(r, 2500))]);
// ---------- escena ----------
const lienzoJuego = $('juego');
const R = new THREE.WebGLRenderer({ canvas: lienzoJuego, antialias: true, powerPreference: 'high-performance' });
R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.06; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const escena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, .1, 800);
{ // luz de estudio para los reflejos
  const s = new THREE.Scene(); s.background = new THREE.Color(0x8fb4cc); const p = (c, i, w, h, q) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 })); m.position.set(...q); m.lookAt(0, 0, 0); s.add(m); };
  p(0xfff4e2, 6, 5, 6, [-6, 6, 5]); p(0xffffff, 2.6, 4, 7, [8, 3, 3]); p(0xffdf9a, 5, 9, 3, [1, 4, -9]); p(0xbfe6ff, 1.2, 14, 14, [0, 10, 0]); p(0x5fb6c8, .8, 16, 16, [0, -8, 0]);
  const g = new THREE.PMREMGenerator(R); escena.environment = g.fromScene(s, .03).texture; escena.environmentIntensity = .55; g.dispose(); }
const mundo = crearMundo(escena), { O, C } = cargarPersonajes(), avion = crearAvion(), cosas = crearCosas(escena), chispas = crearChispas(escena);
const nave = new THREE.Group(); nave.scale.setScalar(.84); nave.add(avion); escena.add(nave);
const E = .232; O.root.scale.setScalar(E); O.root.rotation.y = pi; O.root.position.set(0, .16 - 3.2 * E, -.05); avion.add(O.root);
C.root.scale.setScalar(.118); C.root.rotation.y = pi; C.root.position.set(1.22, .05, -.18); avion.add(C.root);
{ const s = mundo.sol; s.castShadow = true; s.shadow.mapSize.set(1024, 1024); Object.assign(s.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 24 }); s.shadow.bias = -.0006; s.shadow.normalBias = .025; s.shadow.radius = 4; }
// estelas amarillas de las alas
const NE = 15, estelas = [-1, 1].map(s => { const g = new THREE.BufferGeometry(), P = new Float32Array(NE * 6), K = new Float32Array(NE * 2), I = []; for (let i = 0; i < NE; i++) { K[i * 2] = K[i * 2 + 1] = (1 - i / NE) ** 1.6; if (i < NE - 1) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('k', new THREE.BufferAttribute(K, 1)); g.setIndex(I);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, uniforms: { c: { value: new THREE.Color(0xfff3b0) }, o: { value: .5 } }, vertexShader: 'attribute float k; varying float v; void main(){ v=k; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform vec3 c; uniform float o; varying float v; void main(){ gl_FragColor=vec4(c,v*o); }' })); m.frustumCulled = false; escena.add(m); return { s, m, P, h: [] }; });
// rayas de velocidad del turbo
const NR = 46, rayas = (() => { const g = new THREE.BufferGeometry(), P = new Float32Array(NR * 6), D = Array.from({ length: NR }, () => [0, 0, 0]); D.forEach((d, i) => { const a = i * 2.4, r = 4.5 + (i * 7 % 10) * .55; d[0] = cos(a) * r; d[1] = sin(a) * r + 4; d[2] = -(i * 37 % 100); }); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, fog: false })); m.frustumCulled = false; escena.add(m); return { m, P, D }; })();

// ---------- sonido, todo hecho con código ----------
const son = { ctx: null, sal: null, sig: 0, paso: 0,
  abrir() { if (this.ctx) { this.ctx.resume(); return; } try { const A = window.AudioContext || window.webkitAudioContext; this.ctx = new A(); const c = this.ctx.createDynamicsCompressor(); this.sal = this.ctx.createGain(); this.sal.gain.value = guardado.mudo ? 0 : .5; this.sal.connect(c); c.connect(this.ctx.destination); this.mus = this.ctx.createGain(); this.mus.gain.value = .5; this.mus.connect(this.sal); const b = this.ctx.createBuffer(1, this.ctx.sampleRate * .6, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = random() * 2 - 1; this.rui = b; this.sig = this.ctx.currentTime + .1; } catch (e) { this.ctx = null; } },
  nota(f, t, d, v, tipo = 'triangle', des, f2) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(des || this.sal); o.start(t); o.stop(t + d + .02); },
  aire(t, d, v, f, f2, q = 1) { const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), b = c.createBiquadFilter(); s.buffer = this.rui; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b); b.connect(g); g.connect(this.sal); s.start(t); s.stop(t + d); },
  cazar(n) { if (!this.ctx) return; const t = this.ctx.currentTime, e = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21], f = 523.25 * 2 ** (e[min(n, 9)] / 12); this.nota(f, t, .16, .32); this.nota(f * 2, t + .05, .2, .2, 'sine'); },
  pinchar() { if (!this.ctx) return; const t = this.ctx.currentTime; this.aire(t, .16, 1.1, 1900, 300, .7); this.nota(420, t + .03, .55, .28, 'sawtooth', null, 70); },
  turbo() { if (!this.ctx) return; const t = this.ctx.currentTime; this.aire(t, .55, .7, 300, 3200, 1.4); [0, 4, 7, 12].forEach((s, i) => this.nota(523.25 * 2 ** (s / 12), t + i * .06, .25, .22)); },
  fin() { if (!this.ctx) return; const t = this.ctx.currentTime; [[0, 0], [4, .13], [7, .26], [12, .42], [16, .42], [19, .42]].forEach(([s, d]) => this.nota(392 * 2 ** (s / 12), t + d, .7, .24)); },
  latido(vivo) { const c = this.ctx; if (!c || c.state !== 'running') return; if (this.sig < c.currentTime - .5) this.sig = c.currentTime + .05; const d = 60 / 116 / 2, AC = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]], mel = [7, null, 12, 11, 7, null, 4, null, 7, 9, 12, null, 9, 7, 4, null, 5, null, 9, 12, 14, null, 12, 9, 7, null, 11, 14, 11, 9, 7, null];
    while (this.sig < c.currentTime + .18) { const p = this.paso++, k = p % 32, a = AC[k >> 3], t = this.sig, b = 261.63; if (k % 4 === 0) this.nota(b / 2 * 2 ** (a[0] / 12), t, .34, .34, 'triangle', this.mus); if (k % 2) for (const s of a) this.nota(b * 2 ** (s / 12), t, .11, .07, 'square', this.mus); if (vivo) { const m = mel[k]; if (m !== null) this.nota(b * 2 * 2 ** (m / 12), t, .22, .11, 'triangle', this.mus); if (k % 4 === 2) this.nota(190, t, .07, .12, 'sine', this.mus, 90); } this.sig += d; } },
  mudo(si) { guardado.mudo = si; guardar(); if (this.sal) this.sal.gain.value = si ? 0 : .5; $('sonido').setAttribute('aria-pressed', si); $('sonido').setAttribute('aria-label', si ? 'Prender el sonido' : 'Apagar el sonido'); } };

// ---------- estado ----------
let modo = 'inicio', S = 62, t = 0, hora = .42, vel = 9, resta = SEGUNDOS, vidas = VIDAS, cazadas = 0, nota = 0, racha = 0, turbo = 0, golpe = 0, sacude = 0, proxima = 0, cuenta = {}, flota = 0, tCara = 0, parpadea = 2, orb = 0, giro = 0, pausa = false, lenta = 1, ultimoRubro = -1, tFin = 0;
const pos = new THREE.Vector3(0, 4.2, 0), meta = new THREE.Vector3(0, 4.2, 0), v3 = new THREE.Vector3(), foco = new THREE.Vector3();
const LX = 5, Y0 = 1.5, Y1 = 7.4;

const cara = (c, d) => { O.cara(c); tCara = d; };
const cartel = (txt, clase = '') => { const e = document.createElement('div'); e.className = 'grito ' + clase; e.textContent = txt; $('gritos').replaceChildren(e); };
function tablero() { $('n').textContent = cazadas; $('vidas').querySelectorAll('svg').forEach((e, i) => e.classList.toggle('ido', i >= vidas)); $('vidas').setAttribute('aria-label', vidas + (vidas === 1 ? ' vida' : ' vidas')); }
const darTurbo = (txt, s = 2.8) => { turbo = s; racha = 0; son.turbo(); cartel(txt); cara('risa', 1.6); chispas.lanzar(pos.x, pos.y, 0, 26, [0xffc61a, 0xffffff], { f: 10, vz: 8 }); };

// ---------- tandas de cosas ----------
function tanda(z) {
  const d = 1 - resta / SEGUNDOS; let k = Math.floor(random() * RUBROS.length); if (k === ultimoRubro) k = (k + 1) % RUBROS.length; ultimoRubro = k;
  const cx = (random() * 2 - 1) * 3, cy = 2.6 + random() * 3.4, r = random(), P = (x, y, dz) => cosas.poner('producto', lim(x, -LX, LX), lim(y, Y0 + .2, Y1), z - dz, k), G = (x, y, dz) => cosas.poner('globo', lim(x, -LX, LX), lim(y, Y0 + .6, Y1), z - dz, Math.floor(random() * 3));
  if (r < .3) { const s = random() < .5 ? 1 : -1; for (let i = 0; i < 5; i++) P(cx + s * sin(i * .75) * 2.6, cy + cos(i * .75) * .9, i * 6.4); if (d > .12) G(cx - s * 2.4, cy, 9); if (d > .5) G(cx + s * .4, cy - 2, 18); return 42; }
  if (r < .55) { const s = random() < .5 ? 1 : -1; for (let i = 0; i < 5; i++) P(s * (-3.6 + i * 1.8), cy + sin(i * 1.3) * .8, i * 6.6); if (d > .1) { G(s * -.2, cy + 2.1, 3); G(s * 2.6, cy - 1.8, 12); } return 42; }
  if (r < .78) { G(cx, cy, 6); G(cx + (cx > 0 ? -2.9 : 2.9), cy + .6, 10); if (d > .45) G(cx, cy + 2.6, 14); for (let i = 0; i < 4; i++) P(cx + (cx > 0 ? -1.4 : 1.4) * (i > 1 ? -1.6 : 1), cy - 1.6 + i * .5, 2 + i * 7); return 40; }
  cosas.poner('aro', cx * .8, cy, z); for (let i = 0; i < 7; i++) { const a = i * .9; P(cx * .8 + cos(a) * 1.9, cy + sin(a) * 1.5, 12 + i * 5.4); } return 58;
}

// ---------- pantallas ----------
function empezar() {
  avisar('empezar'); son.abrir(); cosas.vaciar(); modo = 'juego'; document.body.dataset.modo = modo; resta = SEGUNDOS; vidas = VIDAS; cazadas = nota = racha = turbo = golpe = 0; cuenta = {}; proxima = S + 46; hora = 0; lenta = 1; meta.set(0, 4.2, 0); O.brazos(false); cara('sonrisa', 0); $('gritos').replaceChildren(); ponerPremios(); tablero(); pausar(false);
  setTimeout(() => modo === 'juego' && cartel('¡A cazar!'), 250); lienzoJuego.focus();
}
function ponerPremios() { C.root.visible = guardado.changuito; avion.userData.dorado(guardado.dorado); }
function terminar(sinVidas) {
  modo = 'fin'; avisar('fin'); tFin = 0; document.body.dataset.modo = modo; son.fin(); turbo = 0; cosas.vaciar(); O.brazos(!sinVidas || cazadas >= 15); cara(sinVidas && cazadas < 15 ? 'sonrisa' : 'risa', 0); $('gritos').replaceChildren();
  const antes = { ...guardado }, nuevoRecord = cazadas > guardado.record; guardado.record = max(guardado.record, cazadas); if (cazadas >= PARA_CHANGUITO) guardado.changuito = true; if (cazadas >= PARA_DORADO) guardado.dorado = true; guardar();
  const rango = RANGOS.filter(r => cazadas >= r[0]).pop()[1], top = Object.entries(cuenta).sort((a, b) => b[1] - a[1])[0], rub = top && RUBROS[top[0]];
  $('f-n').textContent = cazadas; $('f-t').textContent = cazadas === 1 ? 'oferta cazada' : 'ofertas cazadas'; $('f-rango').textContent = rango; $('f-record').textContent = nuevoRecord ? '¡Récord nuevo!' : 'Tu récord: ' + guardado.record;
  let pr; if (guardado.dorado && !antes.dorado && !antes.changuito) pr = '¡Se sube Changuito y ganaste el avión dorado!'; else if (guardado.dorado && !antes.dorado) pr = '¡Ganaste el avión dorado!'; else if (guardado.changuito && !antes.changuito) pr = '¡Changuito se sube al avión!'; else if (!guardado.changuito) pr = `Cazá ${PARA_CHANGUITO} y se sube Changuito.`; else if (!guardado.dorado) pr = `Cazá ${PARA_DORADO} y ganás el avión dorado.`; else pr = 'Ya tenés todos los premios.';
  $('f-premio').textContent = pr; const metaP = guardado.changuito && antes.changuito ? PARA_DORADO : PARA_CHANGUITO; $('f-barra').style.width = min(100, cazadas / metaP * 100) + '%';
  $('f-web').href = WEB + (rub ? '#' + rub.id : ''); $('f-web').textContent = rub ? 'Ver ofertas ' + rub.nombre : 'Ver las ofertas'; $('f-copiar').textContent = 'Desafiar a un amigo'; ponerPremios();
}
function pausar(si) { pausa = si; $('pausa-caja').hidden = !si; }

// ---------- controles ----------
let dedo = null; const teclas = {};
lienzoJuego.addEventListener('pointerdown', e => { if (modo !== 'juego') return; dedo = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { lienzoJuego.setPointerCapture(e.pointerId); } catch (_) { } });
lienzoJuego.addEventListener('pointermove', e => { if (!dedo || dedo.id !== e.pointerId || modo !== 'juego' || pausa) return; const k = 13.5 / min(innerWidth, 560); meta.x = lim(meta.x + (e.clientX - dedo.x) * k, -LX, LX); meta.y = lim(meta.y - (e.clientY - dedo.y) * k, Y0, Y1); dedo.x = e.clientX; dedo.y = e.clientY; });
for (const ev of ['pointerup', 'pointercancel']) lienzoJuego.addEventListener(ev, () => dedo = null);
const MAPA = { ArrowLeft: 'i', a: 'i', ArrowRight: 'd', d: 'd', ArrowUp: 's', w: 's', ArrowDown: 'b', s: 'b' };
addEventListener('keydown', e => { const k = MAPA[e.key]; if (k && modo === 'juego') { teclas[k] = 1; e.preventDefault(); } if (e.key === 'Escape' && modo === 'juego') pausar(!pausa); });
addEventListener('keyup', e => { const k = MAPA[e.key]; if (k) teclas[k] = 0; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (modo === 'juego') pausar(true); son.ctx && son.ctx.suspend(); } else if (son.ctx) son.ctx.resume(); });
$('jugar').onclick = $('otra').onclick = empezar; $('seguir').onclick = () => pausar(false); $('b-pausa').onclick = () => pausar(true); $('sonido').onclick = () => { son.abrir(); son.mudo(!guardado.mudo); }; son.mudo(guardado.mudo);
$('f-copiar').onclick = async () => {
  const texto = `Cacé ${cazadas} ofertas con Ofertín en ${SEGUNDOS} segundos. ¿Me ganás?`, url = WEB + 'juego', b = $('f-copiar'); avisar('compartir');
  if (navigator.share) { try { await navigator.share({ text: texto, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(texto + ' ' + url); b.textContent = 'Copiado, pegalo en el chat'; } catch (e) { b.textContent = 'No se pudo copiar'; }
};
$('f-web').addEventListener('click', () => avisar('ofertas'));

// ---------- tamaño y calidad ----------
let dpr = min(devicePixelRatio || 1, 1.8), vertical = true, lentos = 0, buenos = 0;
function medir() { const w = innerWidth, h = innerHeight; R.setPixelRatio(dpr); R.setSize(w, h, false); cam.aspect = w / h; vertical = w < h * .8; cam.fov = vertical ? 66 : 50; cam.updateProjectionMatrix(); chispas.m.material.uniforms.uE.value = h * dpr / (2 * Math.tan(cam.fov * pi / 360)); }
addEventListener('resize', medir); medir();

// ---------- cada cuadro ----------
function avanzar(dt) {
  t += dt; const jug = modo === 'juego'; if (jug) { resta -= dt; if (resta <= 0) { resta = 0; terminar(false); } }
  const d = jug ? 1 - resta / SEGUNDOS : 0; turbo = max(0, turbo - dt); golpe = max(0, golpe - dt); sacude = max(0, sacude - dt * 2.4);
  const vq = jug ? 19 + d * 11 + (turbo > 0 ? 13 : 0) - (golpe > .6 ? 6 : 0) : 9; vel = suave(vel, vq, 3, dt); S += vel * dt;
  hora = jug ? suave(hora, d, 2, dt) : suave(hora, modo === 'fin' ? 1 : .42, 1.2, dt);
  // movimiento del avión
  if (jug) { const k = 9.5 * dt; meta.x = lim(meta.x + ((teclas.d || 0) - (teclas.i || 0)) * k, -LX, LX); meta.y = lim(meta.y + ((teclas.s || 0) - (teclas.b || 0)) * k, Y0, Y1); } else meta.set(0, 4.2, 0);
  const ax = pos.x, ay = pos.y; pos.x = suave(pos.x, meta.x, 9, dt); pos.y = suave(pos.y, meta.y, 9, dt); const vx = (pos.x - ax) / dt, vy = (pos.y - ay) / dt;
  nave.position.set(pos.x, pos.y + sin(t * 2.1) * .09, 0); giro = suave(giro, -vx * .045, 9, dt); nave.rotation.set(lim(vy * .035, -.4, .4) + sin(t * 1.7) * .02, -vx * .012, lim(giro, -.42, .42) + sin(t * 1.3) * .03 + (golpe > .5 ? sin(t * 34) * .16 * golpe : 0));
  avion.userData.helice.rotation.z += dt * (26 + vel);
  // vida de Ofertín
  parpadea -= dt; if (parpadea < 0) parpadea = 2 + random() * 3; const pp = parpadea < .14 ? sin(parpadea / .14 * pi) : 0; O.parpado(pp); if (C.root.visible) C.parpado(parpadea > .5 && parpadea < .62 ? 1 : 0);
  if (tCara > 0) { tCara -= dt; if (tCara <= 0) O.cara('sonrisa'); }
  const fr = jug ? 0 : 1; O.head.rotation.set(lim(-vy * .03, -.25, .25) + sin(t * 2.3) * .025 + (fr ? sin(t * 1.9) * .04 : .04), lim(-vx * .045, -.55, .55) + (fr ? sin(t * .8) * .16 : 0), lim(vx * .02, -.2, .2) + (modo === 'fin' ? sin(t * 5) * .06 : 0));
  O.torso.rotation.set(.02 + sin(t * 2.1) * .012, 0, lim(-giro * .22, -.18, .18)); if (O.brazosB.visible) O.brazosB.rotation.z = sin(t * 7) * .05;
  if (C.root.visible) { C.head.rotation.set(sin(t * 3) * .05, .2 + sin(t * .9) * .25, sin(t * 2) * .05); C.root.rotation.z = -nave.rotation.z * .35; C.earL.rotation.x = -.15 + sin(t * 13) * .07; C.earR.rotation.x = sin(t * 11) * .12; if (C.jaw) C.jaw.rotation.x = .3 + abs(sin(t * 7)) * .1; }
  // tandas y choques
  if (jug) while (proxima < S + 170 && resta > 2.5) proxima += tanda(-(proxima - S)) * (1 - d * .1);
  for (let i = cosas.vivos.length - 1; i >= 0; i--) { const g = cosas.vivos[i], u = g.userData, z0 = g.position.z; g.position.z += vel * dt; u.t += dt; const z = g.position.z;
    if (u.tipo === 'producto') { u.m.rotation.y = sin(u.t * 1.7) * .55; u.m.rotation.x = .08; g.position.y = u.y + sin(u.t * 2.2) * .13; if (turbo > 0 && z > -16 && z < 1) { g.position.x = suave(g.position.x, pos.x, 7, dt); u.y = suave(u.y, pos.y, 7, dt); } } else if (u.tipo === 'globo') { g.position.x = u.x + sin(u.t * 1.1) * .4; g.position.y = u.y + sin(u.t * 1.6) * .22; const k = 1 + sin(u.t * 4) * .035; u.m.scale.set(k, 2 - k, k); } else { u.m.rotation.z = u.t * .8; }
    const llega = min(1, max(0, (z + 168) / 16)); g.scale.setScalar(llega * llega * (3 - 2 * llega) || .001);
    if (!u.hecho && z0 <= .6 && z >= -.9) { const dx = g.position.x - pos.x, dy = g.position.y - pos.y - .35;
      if (u.tipo === 'producto' && dx * dx / 2.4 + dy * dy / 1.9 < 1) { u.hecho = true; cazadas++; nota++; if (turbo <= 0) racha++; cuenta[u.k] = (cuenta[u.k] || 0) + 1; son.cazar(nota % 10); chispas.lanzar(g.position.x, g.position.y, z - .4, 14, [0xfacc15, 0xffffff, 0xffe680], { f: 5.5, vz: vel * .55 }); if (racha >= RACHA) darTurbo('¡Qué racha!', 2); tablero(); pulso('n'); cosas.sacar(i); continue; }
      if (u.tipo === 'globo' && dx * dx / 2.5 + dy * dy / 2.1 < 1 && golpe <= 0 && turbo <= 0) { u.hecho = true; vidas--; racha = 0; golpe = 1.3; sacude = quieto ? 0 : 1; son.pinchar(); cara('sorpresa', 1.4); cartel('¡Precio inflado!', 'malo'); chispas.lanzar(g.position.x, g.position.y, z, 30, [0xf0262f, 0xff6b6b, 0xffffff], { f: 9, s: .3, vz: vel * .5 }); tablero(); cosas.sacar(i); if (vidas <= 0) { terminar(true); return; } continue; }
      if (u.tipo === 'globo' && turbo > 0 && dx * dx / 4 + dy * dy / 3 < 1) { chispas.lanzar(g.position.x, g.position.y, z, 22, [0xf0262f, 0xffffff], { f: 9, s: .28, vz: vel * .5 }); son.pinchar(); cosas.sacar(i); continue; }
      if (u.tipo === 'aro' && dx * dx + dy * dy < 5.2) { u.hecho = true; darTurbo('¡Turbo!'); } }
    if (z > 11) cosas.sacar(i); }
  // estelas y rayas
  nave.updateMatrixWorld(true); for (const e of estelas) { v3.set(e.s * 2.52, .25, .2).applyMatrix4(nave.matrixWorld); for (const p of e.h) p[2] += vel * dt * .42; e.t = (e.t || 0) + dt; if (e.t > .016 || !e.h.length) { e.t = 0; e.h.unshift([v3.x, v3.y, v3.z]); if (e.h.length > NE) e.h.pop(); } else e.h[0] = [v3.x, v3.y, v3.z]; for (let i = 0; i < NE; i++) { const p = e.h[min(i, e.h.length - 1)], w = .05 * (1 - i / NE) + .012; e.P.set([p[0], p[1] + w, p[2], p[0], p[1] - w, p[2]], i * 6); } e.m.geometry.attributes.position.needsUpdate = true; e.m.material.uniforms.o.value = jug ? (turbo > 0 ? .95 : .5) : .28; }
  rayas.m.material.opacity = suave(rayas.m.material.opacity, turbo > 0 ? .55 : 0, 6, dt); if (rayas.m.material.opacity > .01) { rayas.D.forEach((q, i) => { q[2] += vel * 2.1 * dt; if (q[2] > 8) q[2] -= 100; rayas.P.set([q[0] + cam.position.x, q[1], q[2], q[0] + cam.position.x, q[1], q[2] - 4.5], i * 6); }); rayas.m.geometry.attributes.position.needsUpdate = true; }
  if (jug && pos.y < 2.4 && random() < dt * 40) for (const s of [-1, 1]) chispas.lanzar(pos.x + s * (.5 + random() * 1.4), .15, .6, 1, [0xffffff, 0xd6f6ff], { f: 2.2, s: .2, d: .6, g: -9, vz: vel * .5 });
  chispas.mover(dt);
  // cámara: atrás al volar, de frente en las pantallas
  if (modo === 'fin') tFin += dt; orb = suave(orb, jug ? 0 : 1, jug ? 3.4 : 2.1, dt); const a = orb * (pi + .0) + orb * sin(t * .35) * .22, o2 = orb * orb * (3 - 2 * orb);
  const dAt = vertical ? 7.9 : 7.4, dFr = vertical ? 6.1 : 5.4, D = dAt + (dFr - dAt) * o2 + (turbo > 0 ? .9 : 0); const px = pos.x * (1 - o2), fx = pos.x * .8;
  const Ya = pos.y * .82 + 3.75, Yf = pos.y + 1.5; v3.set(px * .8 + pos.x * o2 + sin(a) * D, Ya + (Yf - Ya) * o2, cos(a) * D);
  foco.set(fx * (1 - o2) + pos.x * o2, (pos.y * .8 + 1.5) * (1 - o2) + (pos.y + (vertical ? (modo === 'fin' ? -1.25 : .15) : .35)) * o2, -7 * (1 - o2));
  if (!vertical && !jug) foco.x += 1.9 * o2;
  const sh = sacude * sacude * .32; cam.position.copy(v3); cam.position.x += sin(t * 51) * sh; cam.position.y += cos(t * 43) * sh; cam.up.set(0, 1, 0); cam.lookAt(foco); if (jug) cam.rotateZ(giro * -.07);
  const f = (vertical ? 66 : 50) - (vertical ? 14 : 8) * o2 + (turbo > 0 ? 7 : 0); if (abs(cam.fov - f) > .05) { cam.fov = suave(cam.fov, f, 5, dt); cam.updateProjectionMatrix(); }
  // luces y mundo
  mundo.hora(hora); mundo.sol.position.set(pos.x - 4.5 + 9 * 0, pos.y + 8, 5.5 - 12.5 * o2); mundo.sol.target.position.copy(nave.position); mundo.U.uP.value.set(pos.x, pos.y, 0, max(.4, cos(nave.rotation.z)));
  mundo.mover(S, t, cam); if (jug) { $('reloj').style.transform = `scaleX(${resta / SEGUNDOS})`; $('reloj').classList.toggle('poco', resta < 10); $('seg').textContent = Math.ceil(resta); }
  son.latido(jug && !pausa);
}
const pulso = id => { const e = $(id); e.classList.remove('pum'); void e.offsetWidth; e.classList.add('pum'); };
// si bajan a leer la página, el juego se pausa y deja de gastar batería
let seVe = true; new IntersectionObserver(l => { seVe = l[l.length - 1].isIntersecting; if (!seVe && modo === 'juego') pausar(true); }).observe(lienzoJuego);
let ult = 0;
function cuadro(ms) { requestAnimationFrame(cuadro); if (!seVe) { ult = ms; return; } let dt = (ms - ult) / 1000; ult = ms; if (dt > 1) dt = .016; if (!pausa) avanzar(lim(dt, .001, .05)); R.render(escena, cam);
  if (dt > .026) { if (++lentos > 40 && dpr > 1) { dpr = max(1, dpr - .35); lentos = 0; medir(); } } else lentos = max(0, lentos - .5); }
document.body.dataset.modo = 'inicio'; $('i-record').textContent = guardado.record ? 'Tu récord: ' + guardado.record + ' ofertas' : ''; ponerPremios(); tablero(); O.brazos(true); O.cara('risa'); orb = 1; avanzar(.016); R.compile(escena, cam);
document.body.classList.add('listo');
if (!window.PRUEBA) requestAnimationFrame(cuadro); else window.J = { avanzar, R, escena, cam, pos, meta, cosas, O, C, avion, empezar, terminar, guardado, ponerPremios, pinta: () => R.render(escena, cam), ver: () => ({ modo, resta, vidas, cazadas, racha, turbo, vel, S, cuenta }), poner: o => { if ('orb' in o) orb = o.orb; if ('resta' in o) resta = o.resta; if ('hora' in o) hora = o.hora; if ('turbo' in o) turbo = o.turbo; } };
