/* East Asia Business & Culture Club — 3D scenes (v13)
   1. Globe   (#idea)    — Heilbronn connected to Beijing, Shanghai, Guangzhou and Seoul
   2. Lanterns (#roadmap) — two silk lanterns hanging on a gold cord above the Chinese New Year milestone
   3. Seal    (#join)    — the club's stone seal; it stamps 东亚 onto the application sheet
   Each scene renders only while it is on screen. Without WebGL the page shows a still fallback. */
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DPR = Math.min(window.devicePixelRatio || 1, 1.75);
const stages = [];
let pointer = { x: -9999, y: -9999, vx: 0, vy: 0 }, lastScroll = scrollY, scrollV = 0;

addEventListener('pointermove', e => {
  pointer.vx = e.clientX - pointer.x; pointer.vy = e.clientY - pointer.y;
  pointer.x = e.clientX; pointer.y = e.clientY;
}, { passive: true });

function makeRenderer(canvas, opts = {}) {
  try {
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance', ...opts });
    r.setPixelRatio(DPR);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.setClearColor(0x000000, 0);
    return r;
  } catch (e) { return null; }
}

function stage(box, canvas, build) {
  const renderer = makeRenderer(canvas);
  if (!renderer) return null;
  const s = { box, canvas, renderer, visible: false, w: 0, h: 0, t: 0, started: false };
  build(s);
  const fit = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    s.w = r.width; s.h = r.height;
    renderer.setSize(r.width, r.height, false);
    s.resize && s.resize(r.width, r.height);
  };
  new ResizeObserver(fit).observe(canvas);
  fit();
  new IntersectionObserver(e => {
    s.visible = e[0].isIntersecting;
    if (s.visible && !s.started) { s.started = true; s.onEnter && s.onEnter(); }
  }, { rootMargin: '120px 0px' }).observe(box);
  stages.push(s);
  return s;
}

let prev = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - prev) / 1000); prev = now;
  const sy = scrollY; scrollV = scrollV * .85 + (sy - lastScroll) * .15; lastScroll = sy;
  for (const s of stages) {
    if (!s.visible || document.hidden) continue;
    s.t += dt;
    s.update(dt, s.t);
    s.renderer.render(s.scene, s.camera);
  }
  pointer.vx *= .8; pointer.vy *= .8;
  requestAnimationFrame(loop);
}

/* ---------- helpers ---------- */
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function envFor(renderer, scene, intensity = 1) {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.environmentIntensity = intensity;
}
function glowSprite(color, size, opacity = 1) {
  const tex = canvasTex(256, 256, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    gr.addColorStop(0, color); gr.addColorStop(.25, color.replace(/[\d.]+\)$/, '.45)')); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const m = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity });
  const sp = new THREE.Sprite(m); sp.scale.setScalar(size);
  return sp;
}
const ll2v = (lat, lon, r = 1) => {
  const la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
  return new THREE.Vector3(r * Math.cos(la) * Math.sin(lo), r * Math.sin(la), r * Math.cos(la) * Math.cos(lo));
};

/* =====================================================================
   1. GLOBE
   ===================================================================== */
const CITIES = [
  { id: 'hn', name: 'Heilbronn', zh: '', lat: 49.14, lon: 9.22, home: true, side: 't' },
  { id: 'bj', name: 'Beijing', zh: '北京', lat: 39.9, lon: 116.4, side: 'l' },
  { id: 'sh', name: 'Shanghai', zh: '上海', lat: 31.23, lon: 121.47, side: 'r' },
  { id: 'gz', name: 'Guangzhou', zh: '广州', lat: 23.13, lon: 113.26, side: 'l' },
  { id: 'tp', name: 'Taipei', zh: '台北', lat: 25.03, lon: 121.57, side: 'b' },
  { id: 'se', name: 'Seoul', zh: '서울', lat: 37.57, lon: 126.98, side: 't' },
  { id: 'hn2', name: 'Hanoi', zh: 'Hà Nội', lat: 21.03, lon: 105.85, side: 'b' },
  { id: 'kl', name: 'Kuala Lumpur', zh: '', lat: 3.14, lon: 101.69, side: 'l' },
  { id: 'sg', name: 'Singapore', zh: '新加坡', lat: 1.35, lon: 103.82, side: 'r' }
];

async function initGlobe() {
  const box = document.getElementById('globeBox'), canvas = document.getElementById('globe');
  if (!box || !canvas) return;
  let data;
  try { data = await (await fetch('assets/data/land.json')).json(); } catch (e) { box.classList.add('globe-fallback'); return; }
  const s = stage(box, canvas, s => {
    const scene = s.scene = new THREE.Scene();
    const camera = s.camera = new THREE.PerspectiveCamera(28, 1, .1, 50);
    camera.position.set(0, 0, 4.7);
    const tilt = new THREE.Group(), spin = new THREE.Group();
    tilt.add(spin); scene.add(tilt);
    const HOME = { x: 24 * Math.PI / 180, y: -84 * Math.PI / 180 };
    tilt.rotation.x = HOME.x; spin.rotation.y = HOME.y;

    // ocean
    const ocean = new THREE.Mesh(new THREE.SphereGeometry(.992, 96, 64), new THREE.ShaderMaterial({
      uniforms: {},
      vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 vN; void main(){ float f = 1. - max(dot(vN, vec3(0,0,1)), 0.);
        vec3 c = mix(vec3(.075,.09,.22), vec3(.16,.18,.38), pow(f, 2.2));
        c += vec3(.94,.72,.31) * pow(f, 6.) * .18;
        gl_FragColor = vec4(c, 1.); }`
    }));
    spin.add(ocean);

    // atmosphere
    const atmo = new THREE.Mesh(new THREE.SphereGeometry(1.16, 64, 48), new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 vN; void main(){ float i = pow(max(.68 - dot(vN, vec3(0,0,1.)), 0.), 3.2);
        gl_FragColor = vec4(vec3(1.,.8,.5) * i * .55, i * .5); }`
    }));
    scene.add(atmo);

    // land dots
    const n = data.f.length, pos = new Float32Array(n * 3), flag = new Float32Array(n), rnd = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const v = ll2v(data.p[i * 2], data.p[i * 2 + 1], 1.002);
      pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z; flag[i] = data.f[i]; rnd[i] = Math.random();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('flag', new THREE.BufferAttribute(flag, 1));
    g.setAttribute('rnd', new THREE.BufferAttribute(rnd, 1));
    const dotMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uPx: { value: 1 }, uT: { value: 0 }, uReveal: { value: 0 } },
      vertexShader: `attribute float flag; attribute float rnd; uniform float uPx; uniform float uT; uniform float uReveal;
        varying float vF; varying float vA;
        void main(){ vF = flag; vec4 mv = modelViewMatrix*vec4(position,1.);
          vec3 n = normalize(normalMatrix*position);
          float facing = dot(n, normalize(-mv.xyz));
          vA = smoothstep(-.05, .45, facing) * smoothstep(rnd*.7, rnd*.7+.3, uReveal);
          float sz = flag > .5 ? 2.5 : 1.9;
          if (flag > .5) sz *= 1. + .12*sin(uT*2. + rnd*6.28);
          gl_PointSize = sz * uPx * (4.7 / -mv.z);
          gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `varying float vF; varying float vA;
        void main(){ vec2 c = gl_PointCoord - .5; float d = length(c); if (d > .5) discard;
          float a = smoothstep(.5, .32, d);
          vec3 col = vF > 1.5 ? vec3(.89,.28,.24) : (vF > .5 ? vec3(.96,.74,.33) : vec3(.86,.83,.78));
          float al = vF > .5 ? .95 : .38;
          gl_FragColor = vec4(col, a * al * vA); }`
    });
    spin.add(new THREE.Points(g, dotMat));

    // cities, arcs
    const home = CITIES[0], hv = ll2v(home.lat, home.lon, 1);
    const arcMats = [];
    const markers = [];
    CITIES.forEach((c, ci) => {
      const v = ll2v(c.lat, c.lon, 1.004);
      const col = c.home ? 0xe2483d : 0xf0b94f;
      const dot = new THREE.Mesh(new THREE.CircleGeometry(c.home ? .022 : .016, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false }));
      dot.position.copy(v); dot.lookAt(v.clone().multiplyScalar(2)); spin.add(dot);
      const ring = new THREE.Mesh(new THREE.RingGeometry(.026, .032, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      ring.position.copy(v); ring.lookAt(v.clone().multiplyScalar(2)); spin.add(ring);
      markers.push({ c, v: v.clone().multiplyScalar(1.03), ring, phase: ci * .7 });
      if (c.home) return;
      const b = ll2v(c.lat, c.lon, 1), ang = hv.angleTo(b), pts = [];
      for (let i = 0; i <= 80; i++) {
        const tt = i / 80;
        const p = new THREE.Vector3().copy(hv).lerp(b, tt).normalize();
        // slerp for even spacing
        const sinA = Math.sin(ang), A = Math.sin((1 - tt) * ang) / sinA, B = Math.sin(tt * ang) / sinA;
        p.set(hv.x * A + b.x * B, hv.y * A + b.y * B, hv.z * A + b.z * B);
        p.multiplyScalar(1 + Math.sin(Math.PI * tt) * (.08 + ang * .16));
        pts.push(p);
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        uniforms: { uT: { value: 0 }, uOff: { value: ci * .19 }, uProg: { value: 0 } },
        vertexShader: `varying float vU; void main(){ vU = uv.x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
        fragmentShader: `varying float vU; uniform float uT; uniform float uOff; uniform float uProg;
          void main(){ if (vU > uProg) discard;
            float head = fract(uT*.18 + uOff) * 1.5 - .25;
            float pulse = exp(-pow((vU - head) * 9., 2.));
            float tail = smoothstep(uProg - .06, uProg, vU) * step(uProg, .999);
            vec3 c = mix(vec3(.94,.72,.31), vec3(1.,.95,.85), pulse);
            float a = .34 + pulse * .9 + tail * .8;
            gl_FragColor = vec4(c * a, a); }`
      });
      arcMats.push(mat);
      spin.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 160, .0052, 6, false), mat));
    });

    // labels
    const lbBox = document.getElementById('globeLabels');
    markers.forEach(m => {
      const el = document.createElement('div');
      el.className = 'glabel side-' + m.c.side + (m.c.home ? ' home' : '');
      el.innerHTML = '<span>' + m.c.name + (m.c.zh ? ' <i>' + m.c.zh + '</i>' : '') + '</span>';
      lbBox.appendChild(el); m.el = el;
    });

    // drag
    let drag = null, vel = { x: 0, y: 0 }, idle = 99, reveal = 0;
    box.addEventListener('pointerdown', e => {
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; vel.x = vel.y = 0; idle = 0;
      box.classList.add('drag'); box.setPointerCapture(e.pointerId);
    });
    box.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
      vel.y = dx * .0065; vel.x = dy * .004;
      spin.rotation.y += vel.y; tilt.rotation.x = THREE.MathUtils.clamp(tilt.rotation.x + vel.x, -.2, 1.0);
    });
    const end = () => { drag = null; box.classList.remove('drag'); };
    box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);

    s.onEnter = () => { s.revealStart = s.t; };
    const tmp = new THREE.Vector3(), camDir = new THREE.Vector3();
    s.resize = (w, h) => { camera.position.z = w < 520 ? 6.1 : 4.7; camera.aspect = w / h; camera.updateProjectionMatrix(); dotMat.uniforms.uPx.value = Math.max(1, Math.min(w, h) / 560) * DPR; };
    s.update = (dt, t) => {
      reveal = reduce ? 1 : Math.min(1, (t - (s.revealStart || 0)) / 2.2);
      dotMat.uniforms.uReveal.value = reveal; dotMat.uniforms.uT.value = t;
      const ap = reduce ? 1 : THREE.MathUtils.clamp((t - (s.revealStart || 0) - .8) / 1.8, 0, 1);
      arcMats.forEach((m, i) => { m.uniforms.uT.value = t; m.uniforms.uProg.value = THREE.MathUtils.smoothstep(ap * (1.05 + .08 * (arcMats.length - 1)) - i * .08, 0, 1) * 1.001; });
      if (!drag) {
        idle += dt;
        spin.rotation.y += vel.y; tilt.rotation.x = THREE.MathUtils.clamp(tilt.rotation.x + vel.x, -.2, 1.0);
        vel.x *= .92; vel.y *= .94;
        if (idle > 2.2 && !reduce) {
          const ty = HOME.y + Math.sin(t * .16) * .2, tx = HOME.x + Math.sin(t * .11) * .04;
          // shortest way back
          let d = ty - spin.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
          spin.rotation.y += d * .012; tilt.rotation.x += (tx - tilt.rotation.x) * .012;
        }
      }
      markers.forEach(m => {
        const k = (t * .7 + m.phase) % 1.6;
        m.ring.scale.setScalar(1 + k * 1.6); m.ring.material.opacity = Math.max(0, .8 - k * .6) * reveal;
        tmp.copy(m.v); spin.localToWorld(tmp);
        camDir.copy(camera.position).sub(tmp).normalize();
        const facing = tmp.clone().normalize().dot(camDir);
        tmp.project(camera);
        const x = (tmp.x * .5 + .5) * s.w, y = (-tmp.y * .5 + .5) * s.h;
        m.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        m.el.style.opacity = (THREE.MathUtils.smoothstep(facing, .12, .35) * Math.min(1, ap * 1.6)).toFixed(3);
      });
    };
  });
  if (!s) box.classList.add('globe-fallback');
}

/* =====================================================================
   2. LANTERNS
   ===================================================================== */
function lanternGeometry(R, H, N = 12) {
  const U = 156, V = 72, pos = [], uv = [], idx = [];
  for (let j = 0; j <= V; j++) {
    const v = j / V, yy = (.5 - v) * 2;            // 1 .. -1
    let rp = Math.pow(Math.max(0, 1 - yy * yy), .5);
    rp = Math.max(rp, .0) * .96 + .04;
    for (let i = 0; i <= U; i++) {
      const u = i / U, a = u * Math.PI * 2;
      const crease = Math.pow(Math.abs(Math.sin(u * Math.PI * N)), .45);
      const r = R * rp * (.955 + .045 * crease);
      pos.push(Math.cos(a) * r, yy * H, Math.sin(a) * r);
      uv.push(u, 1 - v);
    }
  }
  for (let j = 0; j < V; j++) for (let i = 0; i < U; i++) {
    const a = j * (U + 1) + i, b = a + U + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

function buildLantern(scale, glowTex, colorTex) {
  const R = .62 * scale, H = .56 * scale, capR = R * .58;
  const g = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xd7a443, metalness: 1, roughness: .28 });
  const silk = new THREE.MeshStandardMaterial({ color: 0xffffff, map: colorTex, roughness: .62, emissive: 0xffffff, emissiveMap: glowTex, emissiveIntensity: 1.05 });
  const body = new THREE.Mesh(lanternGeometry(R, H), silk); g.add(body);
  const capH = .11 * scale;
  const capT = new THREE.Mesh(new THREE.CylinderGeometry(capR * .9, capR, capH, 48), gold); capT.position.y = H * .985 + capH / 2 - .01; g.add(capT);
  const capB = new THREE.Mesh(new THREE.CylinderGeometry(capR, capR * .9, capH, 48), gold); capB.position.y = -H * .985 - capH / 2 + .01; g.add(capB);
  const lipT = new THREE.Mesh(new THREE.TorusGeometry(capR, .016 * scale, 10, 64), gold); lipT.rotation.x = Math.PI / 2; lipT.position.y = capT.position.y - capH / 2; g.add(lipT);
  const lipB = lipT.clone(); lipB.position.y = capB.position.y + capH / 2; g.add(lipB);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(.05 * scale, .07 * scale, .1 * scale, 24), gold); knob.position.y = capT.position.y + capH / 2 + .05 * scale; g.add(knob);
  const hook = new THREE.Mesh(new THREE.TorusGeometry(.045 * scale, .012 * scale, 8, 24), gold); hook.position.y = knob.position.y + .09 * scale; g.add(hook);
  // tassel
  const bead = new THREE.Mesh(new THREE.SphereGeometry(.06 * scale, 24, 16), gold); bead.position.y = capB.position.y - capH / 2 - .06 * scale; g.add(bead);
  const bind = new THREE.Mesh(new THREE.CylinderGeometry(.05 * scale, .055 * scale, .07 * scale, 24), gold); bind.position.y = bead.position.y - .12 * scale; g.add(bind);
  const strands = 46, len = .62 * scale;
  const sg = new THREE.CylinderGeometry(.0065 * scale, .005 * scale, len, 5); sg.translate(0, -len / 2, 0);
  const sm = new THREE.MeshStandardMaterial({ color: 0xc8231a, roughness: .55, emissive: 0x5a0703, emissiveIntensity: .6 });
  const inst = new THREE.InstancedMesh(sg, sm, strands);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < strands; i++) {
    const a = i / strands * Math.PI * 2 + Math.random() * .2, rr = .03 * scale * (.6 + Math.random() * .5);
    e.set(Math.sin(a) * .1, 0, -Math.cos(a) * .1); q.setFromEuler(e);
    m4.compose(new THREE.Vector3(Math.cos(a) * rr, bind.position.y - .02 * scale, Math.sin(a) * rr), q, new THREE.Vector3(1, .9 + Math.random() * .2, 1));
    inst.setMatrixAt(i, m4);
  }
  g.add(inst);
  const glow = glowSprite('rgba(255,120,60,.85)', R * 5.2, .55); glow.position.z = -.25; g.add(glow);
  g.userData = { top: hook.position.y, glow, body };
  return g;
}

function initLanterns() {
  const box = document.getElementById('lanternBox'), canvas = document.getElementById('lanterns');
  const section = document.getElementById('roadmap'), mark = document.getElementById('tlNewYear');
  if (!box || !canvas) return;


  const s = stage(box, canvas, s => {
    const scene = s.scene = new THREE.Scene();
    const camera = s.camera = new THREE.PerspectiveCamera(30, 1, .1, 60);
    camera.position.set(0, 0, 10);
    envFor(s.renderer, scene, .55);
    s.renderer.toneMapping = THREE.ACESFilmicToneMapping; s.renderer.toneMappingExposure = 1.05;
    const key = new THREE.DirectionalLight(0xffe2c0, 1.4); key.position.set(-3, 4, 6); scene.add(key);
    scene.add(new THREE.AmbientLight(0x30345a, .6));

    const colorTex = canvasTex(1024, 512, (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, '#5e0905'); gr.addColorStop(.18, '#a3140c'); gr.addColorStop(.5, '#cf2a17'); gr.addColorStop(.82, '#a3140c'); gr.addColorStop(1, '#5e0905');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      // silk fibres
      g.globalAlpha = .06; for (let i = 0; i < 1400; i++) { g.fillStyle = Math.random() > .5 ? '#fff' : '#000'; g.fillRect(Math.random() * w, Math.random() * h, 1, 6 + Math.random() * 30); }
      g.globalAlpha = 1;
      // gold bands
      [.1, .9].forEach(y => { g.fillStyle = '#e0ad4c'; g.fillRect(0, y * h - 5, w, 10); g.fillStyle = 'rgba(224,173,76,.5)'; g.fillRect(0, y * h + (y < .5 ? 10 : -16), w, 3); });
      // ribs
      for (let i = 0; i < 12; i++) { const x = (i / 12) * w; g.fillStyle = 'rgba(40,0,0,.35)'; g.fillRect(x - 2, 0, 4, h); }
    });
    const glowTex = canvasTex(1024, 512, (g, w, h) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 12; i++) {
        const x0 = i / 12 * w, x1 = (i + 1) / 12 * w;
        const gr = g.createRadialGradient((x0 + x1) / 2, h * .52, 4, (x0 + x1) / 2, h * .52, h * .62);
        gr.addColorStop(0, '#ff9a52'); gr.addColorStop(.45, '#c9330f'); gr.addColorStop(1, '#2a0200');
        g.fillStyle = gr; g.fillRect(x0, 0, x1 - x0, h);
        g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x0 - 2, 0, 4, h);
      }
      [.1, .9].forEach(y => { g.fillStyle = '#000'; g.fillRect(0, y * h - 6, w, 12); });
    });

    const cord = new THREE.MeshStandardMaterial({ color: 0xc89236, metalness: .8, roughness: .35 });
    let rope = null;
    const lanterns = [
      { scale: 1.0, z: 0, len: .8, phase: 0 },
      { scale: .72, z: -1.4, len: .32, phase: 1.7 }
    ];
    lanterns.forEach(L => {
      L.pivot = new THREE.Group();
      L.obj = buildLantern(L.scale, glowTex, colorTex);
      L.string = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1, 6), cord);
      L.pivot.add(L.obj, L.string); scene.add(L.pivot);
      L.th = reduce ? 0 : .32 + L.phase * .05; L.w = 0; L.ph = 0; L.pw = 0; L.light = new THREE.PointLight(0xff7a3a, 2.2, 3.5 * L.scale, 2);
      L.obj.add(L.light);
    });

    let vh = 5, vw = 5;
    const ropeY = x => vh / 2 - .28 - .42 * (1 - Math.pow(x / (vw / 2 + .6), 2));
    s.resize = (w, h) => {
      camera.aspect = w / h; camera.updateProjectionMatrix();
      vh = 2 * Math.tan(THREE.MathUtils.degToRad(15)) * 10; vw = vh * camera.aspect;
      if (rope) { scene.remove(rope); rope.geometry.dispose(); }
      // the cord spans the canvas; its ends leave the frame so it reads as one long festive line
      const pts = []; for (let i = 0; i <= 40; i++) { const x = -vw / 2 - .6 + (vw + 1.2) * i / 40; pts.push(new THREE.Vector3(x, ropeY(x), -.6)); }
      rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, .016, 8, false), cord); scene.add(rope);
      // hang them right of the heading, never over it
      const cr = canvas.getBoundingClientRect(), hd = section.querySelector('.h2').getBoundingClientRect();
      const wide = w > 1000;
      const px1 = wide ? Math.max(hd.right - cr.left + 110, w * .5) : w * .66;
      const pxs = [px1, px1 + (wide ? 200 : Math.min(150, w * .2))];
      lanterns.forEach((L, i) => {
        const x = (pxs[i] / w - .5) * vw * (i ? 1.08 : 1);
        L.anchor = new THREE.Vector3(x, ropeY(x), L.z * .6);
        L.pivot.position.copy(L.anchor);
        L.obj.position.y = -L.len - L.obj.userData.top;
        L.string.scale.y = L.len; L.string.position.y = -L.len / 2;
      });
    };
    const v = new THREE.Vector3();
    s.update = (dt, t) => {
      lanterns.forEach((L, i) => {
        if (!reduce) {
          // pendulum: gravity, damping, a breath of air, scroll and pointer pushes
          const om = 3.6 / (L.len + 1.2);
          let f = -om * L.th - .55 * L.w + Math.sin(t * .9 + L.phase) * .012 - scrollV * .0009;
          v.copy(L.pivot.position).add(L.obj.position).project(camera);
          const r = s.canvas.getBoundingClientRect();
          const sx = r.left + (v.x * .5 + .5) * r.width, sy = r.top + (-v.y * .5 + .5) * r.height;
          const d = Math.hypot(pointer.x - sx, pointer.y - sy);
          if (d < 170) f += pointer.vx * .0035 * (1 - d / 170);
          L.w += f * dt * 6; L.th += L.w * dt;
          const fp = -om * L.ph - .5 * L.pw + scrollV * .0012;
          L.pw += fp * dt * 6; L.ph += L.pw * dt;
          L.pivot.rotation.z = L.th; L.pivot.rotation.x = L.ph * .6;
          L.obj.rotation.y = Math.sin(t * .25 + L.phase) * .5;
        }
        const flick = .92 + Math.sin(t * 7.3 + i) * .03 + Math.sin(t * 13.1 + i * 2) * .02;
        L.obj.userData.body.material.emissiveIntensity = 1.05 * flick;
        L.obj.userData.glow.material.opacity = .5 * flick;
        L.light.intensity = 2.2 * flick;
      });
    };
  });
  if (!s) box.style.display = 'none';
}

/* =====================================================================
   3. SEAL
   ===================================================================== */
function jadeTexture() {
  return canvasTex(512, 512, (g, w, h) => {
    const img = g.createImageData(w, h), d = img.data;
    const rnd = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const noise = (x, y) => {
      const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      const a = rnd(xi, yi), b = rnd(xi + 1, yi), c = rnd(xi, yi + 1), e = rnd(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v;
    };
    const fbm = (x, y, o = 5) => { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += noise(x, y) * a; x *= 2.02; y *= 2.02; a *= .5; } return s; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const cloud = fbm(x / 150, y / 190);             // large milky areas
      const warp = fbm(x / 70 + 3, y / 70);
      const vein = Math.pow(Math.max(0, 1 - Math.abs(Math.sin((x / 210 + y / 380 + warp * 2.4) * Math.PI)) * 9), 2);
      const m = Math.max(0, Math.min(1, (cloud - .38) * 2.1));
      let r = 16 + m * 70, gg = 74 + m * 104, b = 58 + m * 78;  // deep jade -> pale celadon
      r += vein * 70; gg += vein * 60; b += vein * 44;
      const fine = (fbm(x / 9, y / 9, 3) - .5) * 10;
      const i = (y * w + x) * 4; d[i] = r + fine; d[i + 1] = gg + fine; d[i + 2] = b + fine; d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
}
function sealFaceTexture(forImprint) {
  return canvasTex(512, 512, (g, w, h) => {
    const red = '#c0281f';
    g.clearRect(0, 0, w, h);
    if (!forImprint) { g.fillStyle = '#5c120d'; g.fillRect(0, 0, w, h); }
    // frame
    g.strokeStyle = red; g.lineWidth = 30; g.strokeRect(44, 44, w - 88, h - 88);
    // characters (zhuwen: red characters inside a red frame), read top to bottom
    g.fillStyle = red; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 178px "Noto Serif SC", "Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", serif';
    g.save();
    if (!forImprint) { g.translate(w, 0); g.scale(-1, 1); }   // the stone face is mirrored
    g.fillText('东', w / 2, h * .31 + 6); g.fillText('亚', w / 2, h * .69 - 4);
    g.restore();
    // ink texture: knock out specks so it reads as a real impression
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
    for (let i = 0; i < 2600; i++) { g.globalAlpha = Math.random() * .8; const r = Math.random() * 2.6; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, r, 0, 7); g.fill(); }
    g.globalAlpha = .3; for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 8 + Math.random() * 22, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  });
}

async function initSeal() {
  const box = document.getElementById('sealBox'), canvas = document.getElementById('seal');
  if (!box || !canvas) return;
  try { await document.fonts.load('900 196px "Noto Serif SC"', '东亚'); } catch (e) {}
  const s = stage(box, canvas, s => {
    const r = s.renderer;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.0;
    const scene = s.scene = new THREE.Scene();
    const camera = s.camera = new THREE.PerspectiveCamera(30, 1.2, .1, 50);
    camera.position.set(0, 2.55, 4.3); camera.lookAt(-.05, .58, 0);
    envFor(r, scene, .9);
    const key = new THREE.DirectionalLight(0xfff1dc, 2.2); key.position.set(2.5, 5, 3.5); key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.camera.left = -3; key.shadow.camera.right = 3; key.shadow.camera.top = 3; key.shadow.camera.bottom = -3; key.shadow.bias = -.0005;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffd2a0, .5); fill.position.set(-4, 2, 2); scene.add(fill);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: .22 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    const stone = new THREE.MeshPhysicalMaterial({ map: jadeTexture(), roughness: .2, clearcoat: 1, clearcoatRoughness: .12, sheen: .4, sheenColor: new THREE.Color(0x9fe0c4), ior: 1.6, specularIntensity: .8 });
    const seal = new THREE.Group();
    const BW = .9, BH = 1.12;
    const body = new THREE.Mesh(new RoundedBoxGeometry(BW, BH, BW, 6, .06), stone); body.position.y = BH / 2; body.castShadow = true; seal.add(body);
    // stepped shoulder and a bridge knob, the classic form of a square seal
    const step = new THREE.Mesh(new RoundedBoxGeometry(BW * .78, .14, BW * .78, 4, .05), stone); step.position.y = BH + .06; step.castShadow = true; seal.add(step);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(.22, .085, 24, 64, Math.PI), stone); loop.position.y = BH + .12; loop.castShadow = true; seal.add(loop);
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(.62, .08, .24, 3, .03), stone); plinth.position.y = BH + .15; seal.add(plinth);
    // red silk cord through the knob, two tails with tassels down the back
    const silk = new THREE.MeshStandardMaterial({ color: 0xc2261c, roughness: .5, emissive: 0x3a0503, emissiveIntensity: .4 });
    const cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.06, .36, 0], [0, .28, .02], [.05, .2, .08], [.08, .1, .2], [.12, -.05, .32], [.16, -.3, .38]].map(p => new THREE.Vector3(p[0], BH + p[1], p[2]))), 48, .018, 8), silk); seal.add(cord);
    const cord2 = cord.clone(); cord2.scale.x = -1; seal.add(cord2);
    [-1, 1].forEach(sx => { const ts = new THREE.Mesh(new THREE.ConeGeometry(.045, .22, 16, 1, true), silk); ts.position.set(.16 * sx, BH - .4, .38); seal.add(ts); const kn = new THREE.Mesh(new THREE.SphereGeometry(.03, 12, 8), silk); kn.position.set(.16 * sx, BH - .29, .38); seal.add(kn); });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(BW * .92, BW * .92), new THREE.MeshStandardMaterial({ map: sealFaceTexture(false), roughness: .8 }));
    face.rotation.x = Math.PI / 2; face.position.y = -.001; seal.add(face);
    scene.add(seal);

    const imprintTex = sealFaceTexture(true);
    const imprint = new THREE.Mesh(new THREE.PlaneGeometry(BW * .92, BW * .92), new THREE.MeshBasicMaterial({ map: imprintTex, transparent: true, opacity: 0, depthWrite: false }));
    imprint.rotation.x = -Math.PI / 2; imprint.position.y = .003; scene.add(imprint);

    const REST = new THREE.Vector3(.68, 0, -.1), SPOT = new THREE.Vector3(-.74, 0, .22);
    seal.position.copy(REST); seal.rotation.y = -.5;
    imprint.position.x = SPOT.x; imprint.position.z = SPOT.z; imprint.rotation.z = .12;

    let anim = null, hover = 0, hoverT = 0;
    box.addEventListener('pointerenter', () => { hoverT = 1; });
    box.addEventListener('pointerleave', () => { hoverT = 0; });
    const stamp = () => {
      if (anim) return;
      box.classList.add('used');
      anim = { t0: s.t, had: imprint.material.opacity > .05 };
      if (!s.visible) { imprint.material.opacity = .92; anim = null; s.renderer.render(scene, camera); }
    };
    box.addEventListener('click', stamp);
    document.addEventListener('eabcc:stamp', () => { box.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); setTimeout(stamp, reduce ? 0 : 500); });

    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const lerp = (a, b, k) => a + (b - a) * k;
    s.resize = (w, h) => { camera.aspect = w / h; camera.updateProjectionMatrix(); };
    s.update = (dt, t) => {
      hover += (hoverT - hover) * Math.min(1, dt * 6);
      if (anim && reduce) { imprint.material.opacity = .92; anim = null; }
      if (anim) {
        const a = t - anim.t0;
        // 0-.55 lift and travel, .55-.75 press, .75-1.0 hold, 1.0-1.55 return
        const lift = 1.0;
        if (a < .55) {
          const k = ease(a / .55);
          seal.position.set(lerp(REST.x, SPOT.x, k), Math.sin(k * Math.PI * .5) * lift, lerp(REST.z, SPOT.z, k));
          seal.rotation.y = lerp(-.5, .12, k); seal.rotation.z = Math.sin(k * Math.PI) * .18;
          if (anim.had) imprint.material.opacity = Math.max(0, .92 * (1 - k * 1.6));
        } else if (a < .75) {
          const k = (a - .55) / .2, kk = k * k;
          seal.position.set(SPOT.x, lift * (1 - kk), SPOT.z); seal.rotation.z = 0; seal.rotation.y = .12;
        } else if (a < 1.0) {
          const k = (a - .75) / .25;
          seal.position.y = 0; seal.scale.set(1 + .02 * Math.sin(k * Math.PI), 1 - .03 * Math.sin(k * Math.PI), 1 + .02 * Math.sin(k * Math.PI));
          imprint.material.opacity = .92;
        } else if (a < 1.55) {
          const k = ease((a - 1.0) / .55);
          seal.scale.set(1, 1, 1);
          seal.position.set(lerp(SPOT.x, REST.x, k), Math.sin(k * Math.PI) * .7, lerp(SPOT.z, REST.z, k));
          seal.rotation.y = lerp(.12, -.5, k); seal.rotation.z = -Math.sin(k * Math.PI) * .12;
        } else { anim = null; seal.position.copy(REST); seal.rotation.set(0, -.5, 0); }
      } else {
        seal.position.y = hover * .12 + (reduce ? 0 : Math.sin(t * 1.2) * .004);
        seal.rotation.y = -.5 + (reduce ? 0 : Math.sin(t * .35) * .18);
        seal.rotation.z = hover * .04;
      }
    };
  });
  if (!s) box.classList.add('seal-fallback');
}

/* Build each scene only when its section comes near the screen, so the hero intro never waits for 3D */
function whenNear(id, init) {
  const el = document.getElementById(id);
  if (!el) return;
  const run = () => { const go = () => init(); (window.requestIdleCallback || setTimeout)(go, { timeout: 400 }); };
  if (!('IntersectionObserver' in window)) { run(); return; }
  const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); run(); } }, { rootMargin: '120% 0px' });
  io.observe(el);
}
whenNear('globeBox', initGlobe);
whenNear('roadmap', initLanterns);
whenNear('sealBox', initSeal);
requestAnimationFrame(loop);
