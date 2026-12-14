// 3D intro: a low-poly room with Kashish at her desk. Scrolling moves the camera over her shoulder into the laptop.
import * as THREE from './three.module.min.js';

const section = document.getElementById('intro3d');
const canvas = document.getElementById('room');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
if (!section || !canvas || reduce || !webglOK()) {
  if (section) section.remove();
} else {
  start();
}

function start() {
  const small = matchMedia('(max-width: 760px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#f5f4fb');
  scene.fog = new THREE.Fog('#f5f4fb', 14, 26);
  const camera = new THREE.PerspectiveCamera(small ? 46 : 34, 1, 0.05, 60);

  // ---------- helpers ----------
  const M = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05, flatShading: true, ...opts });
  function mesh(geo, mat, pos = [0, 0, 0], rot = [0, 0, 0], parent = scene, shadow = true) {
    const m = new THREE.Mesh(geo, mat); m.position.set(...pos); m.rotation.set(...rot);
    m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  }
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const C = { pink: '#e8336d', ink: '#17162f', con: '#1b1a35', mint: '#5ce1c6', lilac: '#b9b5ff', peach: '#ffb37a', indigo: '#2f2a9e' };

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight('#ffffff', '#cfcbe8', 1.4));
  const sun = new THREE.DirectionalLight('#ffffff', 2.2);
  sun.position.set(5, 9, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -5; sun.shadow.camera.right = 5;
  sun.shadow.camera.top = 5; sun.shadow.camera.bottom = -5; sun.shadow.bias = -0.0005;
  scene.add(sun);
  const screenGlow = new THREE.PointLight(C.pink, 1.2, 3.2); screenGlow.position.set(0.95, 1.2, 0.1); scene.add(screenGlow);

  // ---------- room shell ----------
  mesh(box(4.6, 0.3, 4.6), M('#e9e6f8'), [0, -0.15, 0]);                 // floor block
  mesh(box(0.2, 3.2, 4.6), M('#dcd8f3'), [-2.4, 1.45, 0]);               // left wall
  mesh(box(4.6, 3.2, 0.2), M('#e4e1f6'), [-0.1, 1.45, -2.4]);            // back wall
  mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.02, 40), M('#ffd9e4'), [0.2, 0.01, 0.1]); // rug

  // window on back wall
  const sky = canvasTex(256, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2f2a9e'); gr.addColorStop(1, '#e8336d');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 30; i++) g.fillRect(Math.random() * w, Math.random() * h * 0.6, 2, 2);
    g.fillStyle = '#17162f'; [[20, 120], [60, 90], [100, 140], [140, 70], [185, 110], [220, 95]].forEach(([x, top]) => g.fillRect(x, top, 34, h - top));
    g.fillStyle = '#ffd36b'; for (let i = 0; i < 40; i++) g.fillRect(24 + Math.floor(Math.random() * 6) * 36, 100 + Math.random() * 140, 5, 6);
  });
  mesh(box(1.5, 1.1, 0.05), new THREE.MeshBasicMaterial({ map: sky }), [0.6, 1.9, -2.28], [0, 0, 0], scene, false);
  mesh(box(1.62, 0.08, 0.12), M('#ffffff'), [0.6, 1.33, -2.25]);
  mesh(box(1.62, 0.08, 0.12), M('#ffffff'), [0.6, 2.47, -2.25]);
  mesh(box(0.08, 1.2, 0.12), M('#ffffff'), [-0.17, 1.9, -2.25]);
  mesh(box(0.08, 1.2, 0.12), M('#ffffff'), [1.37, 1.9, -2.25]);
  mesh(box(0.06, 1.1, 0.1), M('#ffffff'), [0.6, 1.9, -2.25]);

  // poster on back wall
  const poster = canvasTex(256, 340, (g, w, h) => {
    g.fillStyle = '#1b1a35'; g.fillRect(0, 0, w, h);
    g.fillStyle = C.pink; g.font = 'bold 30px Arial'; g.fillText('DATA →', 22, 52);
    g.fillStyle = '#ffffff'; g.fillText('DECISIONS', 22, 90);
    const bars = [70, 110, 90, 150, 130, 190];
    bars.forEach((b, i) => { g.fillStyle = i === 5 ? C.mint : C.lilac; g.fillRect(26 + i * 36, 300 - b, 24, b); });
    g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(20, 302, 216, 3);
  });
  mesh(box(0.85, 1.12, 0.04), new THREE.MeshStandardMaterial({ map: poster }), [-1.35, 1.95, -2.27]);

  // shelf with books on left wall
  mesh(box(0.42, 0.06, 1.6), M('#ffffff'), [-2.1, 1.85, -0.6]);
  mesh(box(0.42, 0.06, 1.6), M('#ffffff'), [-2.1, 1.25, -0.6]);
  const bookCols = [C.pink, C.indigo, C.mint, C.peach, C.lilac, '#17162f', C.pink, C.mint];
  let bz = -1.3;
  bookCols.forEach((col, i) => { const h = 0.32 + (i % 3) * 0.06; mesh(box(0.3, h, 0.1), M(col), [-2.1, 1.88 + h / 2, bz]); bz += 0.13; });
  bz = -1.25;
  ['SQL', 'PY', 'R', 'BI'].forEach((t, i) => {
    const tex = canvasTex(64, 128, (g, w, h) => { g.fillStyle = bookCols[i + 2]; g.fillRect(0, 0, w, h); g.fillStyle = '#17162f'; g.font = 'bold 26px Arial'; g.textAlign = 'center'; g.fillText(t, w / 2, h / 2 + 8); });
    const mats = [M(bookCols[i + 2]), M(bookCols[i + 2]), M(bookCols[i + 2]), M(bookCols[i + 2]), M(bookCols[i + 2]), new THREE.MeshStandardMaterial({ map: tex })];
    const b = new THREE.Mesh(box(0.3, 0.42, 0.14), mats); b.position.set(-2.1, 1.49, bz); b.rotation.y = Math.PI / 2; b.castShadow = true; scene.add(b); bz += 0.18;
  });
  // plant on shelf + floor plant
  mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.2, 10), M('#ffffff'), [-2.1, 1.98, -0.05]);
  mesh(new THREE.IcosahedronGeometry(0.2, 0), M('#3fbf8f'), [-2.1, 2.18, -0.05]);
  mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.45, 12), M(C.peach), [1.7, 0.22, -1.7]);
  for (let i = 0; i < 5; i++) mesh(new THREE.ConeGeometry(0.16, 0.9, 6), M(i % 2 ? '#3fbf8f' : '#2fa37a'), [1.7 + Math.cos(i * 1.3) * 0.12, 0.85, -1.7 + Math.sin(i * 1.3) * 0.12], [Math.cos(i * 1.3) * 0.3, 0, Math.sin(i * 1.3) * 0.3]);

  // ---------- desk (along z, at x = 1.0) ----------
  const wood = M('#ffffff');
  mesh(box(0.9, 0.07, 2.2), wood, [1.05, 0.76, 0]);
  [[0.66, -1.02], [1.44, -1.02], [0.66, 1.02], [1.44, 1.02]].forEach(([x, z]) => mesh(box(0.06, 0.74, 0.06), M('#2a2955'), [x, 0.37, z]));
  // laptop facing -x (toward her)
  const laptop = new THREE.Group(); laptop.position.set(0.98, 0.8, 0.15); scene.add(laptop);
  mesh(box(0.42, 0.025, 0.6), M('#c9c6db', { metalness: 0.4, roughness: 0.4 }), [0, 0, 0], [0, 0, 0], laptop);
  const lapScreenTex = canvasTex(1024, 680, (g, w, h) => {
    g.scale(2, 2); w = 512; h = 340;
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1b1a35'; g.fillRect(0, 0, w, 44);
    g.fillStyle = C.pink; g.beginPath(); g.arc(26, 22, 10, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.font = 'bold 20px Arial'; g.fillText('Kashish Kamble', 46, 29);
    g.fillStyle = '#17162f'; g.font = 'bold 34px Arial'; g.fillText('I make the numbers', 26, 100); g.fillText('run them better.', 26, 140);
    g.fillStyle = C.pink; g.fillRect(26, 168, 150, 34); g.fillStyle = '#fff'; g.font = 'bold 17px Arial'; g.fillText('See my work', 44, 191);
    [60, 95, 75, 120, 105, 150].forEach((b, i) => { g.fillStyle = i === 5 ? C.pink : C.lilac; g.fillRect(300 + i * 30, 320 - b, 20, b); });
    g.fillStyle = '#5d5b78'; g.font = '15px Arial'; g.fillText('SQL · Python · R · Tableau', 26, 240);
  });
  const lapScreen = new THREE.Group(); lapScreen.position.set(0.21, 0.01, 0); lapScreen.rotation.z = 0.32; laptop.add(lapScreen);
  mesh(box(0.025, 0.4, 0.6), M('#2a2955'), [0, 0.2, 0], [0, 0, 0], lapScreen);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.37), new THREE.MeshBasicMaterial({ map: lapScreenTex }));
  scr.position.set(-0.014, 0.2, 0); scr.rotation.y = -Math.PI / 2; lapScreen.add(scr);
  // monitor
  const monTex = canvasTex(512, 300, (g, w, h) => {
    g.fillStyle = '#1b1a35'; g.fillRect(0, 0, w, h);
    g.strokeStyle = C.mint; g.lineWidth = 6; g.beginPath(); [20, 60, 45, 90, 80, 130, 120, 170, 190].forEach((y, i) => i ? g.lineTo(30 + i * 56, 250 - y) : g.moveTo(30, 250 - y)); g.stroke();
    g.strokeStyle = C.pink; g.beginPath(); [40, 50, 70, 60, 95, 85, 110, 100, 120].forEach((y, i) => i ? g.lineTo(30 + i * 56, 250 - y) : g.moveTo(30, 250 - y)); g.stroke();
    g.fillStyle = '#ffffff'; g.font = 'bold 26px Arial'; g.fillText('Dashboard', 26, 40);
    g.fillStyle = C.lilac; g.font = '18px monospace'; g.fillText('accuracy  96% → 17%', 280, 40);
  });
  mesh(box(0.08, 0.3, 0.08), M('#2a2955'), [1.32, 0.95, -0.62]);
  mesh(box(0.25, 0.03, 0.3), M('#2a2955'), [1.32, 0.8, -0.62]);
  mesh(box(0.05, 0.52, 0.9), M('#17162f'), [1.32, 1.32, -0.62]);
  const mon = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.47), new THREE.MeshBasicMaterial({ map: monTex }));
  mon.position.set(1.29, 1.32, -0.62); mon.rotation.y = -Math.PI / 2; scene.add(mon);
  // mug + notebook
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.13, 14), M(C.pink), [0.85, 0.86, 0.85]);
  mesh(box(0.28, 0.03, 0.36), M(C.mint), [0.88, 0.81, -0.05], [0, 0.3, 0]);
  // desk lamp
  mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.03, 16), M('#17162f'), [1.3, 0.81, 0.8]);
  mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 8), M('#17162f'), [1.3, 1.04, 0.8], [0, 0, 0.2]);
  mesh(new THREE.ConeGeometry(0.11, 0.16, 16, 1, true), M(C.peach, { side: THREE.DoubleSide, emissive: C.peach, emissiveIntensity: 0.3 }), [1.22, 1.27, 0.8], [0, 0, 2.1]);

  // ---------- chair ----------
  const chair = new THREE.Group(); chair.position.set(-0.05, 0, 0.12); scene.add(chair);
  mesh(box(0.55, 0.08, 0.55), M(C.indigo), [0, 0.5, 0], [0, 0, 0], chair);
  mesh(box(0.08, 0.62, 0.52), M(C.indigo), [-0.27, 0.85, 0], [0, 0, 0.06], chair);
  mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.42, 8), M('#2a2955'), [0, 0.27, 0], [0, 0, 0], chair);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; mesh(box(0.34, 0.04, 0.05), M('#2a2955'), [Math.cos(a) * 0.16, 0.05, Math.sin(a) * 0.16], [0, -a, 0], chair); }

  // ---------- avatar (built facing +z, then turned to face the desk at +x) ----------
  const skin = M('#a8704f', { flatShading: false, roughness: 0.6 });
  const hairM = M('#1c120c', { flatShading: false, roughness: 0.55 });
  const blazer = M('#2b2b33', { flatShading: false, roughness: 0.8 });
  const trousers = M('#1f1f26', { flatShading: false });
  const stripes = canvasTex(64, 64, (g, w, h) => { g.fillStyle = '#f7f6f2'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f1f26'; for (let y = 0; y < h; y += 12) g.fillRect(0, y, w, 5); });
  stripes.wrapS = stripes.wrapT = THREE.RepeatWrapping; stripes.repeat.set(1, 2);
  const shirt = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.8 });

  const av = new THREE.Group(); av.position.set(-0.02, 0.54, 0.12); av.rotation.y = Math.PI / 2; scene.add(av);
  // torso
  mesh(new THREE.CapsuleGeometry(0.2, 0.34, 6, 14), blazer, [0, 0.42, 0], [0, 0, 0], av).scale.set(1.15, 1, 0.78);
  mesh(new THREE.PlaneGeometry(0.15, 0.36), shirt, [0, 0.48, 0.158], [-0.05, 0, 0], av);              // striped top between lapels
  mesh(box(0.08, 0.04, 0.01), M('#ffffff'), [0.11, 0.55, 0.165], [0, 0.25, 0], av);                    // name badge
  // neck + head
  mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.12, 12), skin, [0, 0.8, 0], [0, 0, 0], av);
  const head = new THREE.Group(); head.position.set(0, 0.98, 0); av.add(head);
  mesh(new THREE.SphereGeometry(0.17, 24, 18), skin, [0, 0, 0], [0, 0, 0], head).scale.set(0.92, 1.05, 0.95);
  const hairCap = mesh(new THREE.SphereGeometry(0.182, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), hairM, [0, 0.025, -0.02], [-1.05, 0, 0], head);
  hairCap.scale.set(0.97, 1.06, 1.0);
  mesh(new THREE.SphereGeometry(0.11, 14, 12), hairM, [0, 0.05, -0.15], [0, 0, 0], head);               // bun / tie
  mesh(new THREE.CapsuleGeometry(0.055, 0.22, 4, 10), hairM, [0, -0.12, -0.18], [0.35, 0, 0], head);    // ponytail
  [-0.055, 0.055].forEach(x => {
    mesh(new THREE.SphereGeometry(0.02, 10, 8), M('#17162f', { flatShading: false }), [x, 0.015, 0.152], [0, 0, 0], head, false);
    mesh(new THREE.SphereGeometry(0.03, 10, 8), M('#e07a6a', { flatShading: false, transparent: true, opacity: 0.45 }), [x * 1.6, -0.04, 0.13], [0, 0, 0], head, false);
  });
  mesh(new THREE.TorusGeometry(0.04, 0.009, 8, 16, Math.PI), M('#5a2620', { flatShading: false }), [0, -0.055, 0.155], [0, 0, Math.PI], head, false);
  mesh(new THREE.SphereGeometry(0.016, 8, 8), M('#e8c46a', { metalness: 0.8, roughness: 0.3 }), [0, -0.21, 0.12], [0, 0, 0], head, false); // pendant
  // legs (seated: thighs forward, shins down)
  [-0.1, 0.1].forEach(x => {
    mesh(new THREE.CapsuleGeometry(0.075, 0.32, 4, 10), trousers, [x, 0.0, 0.2], [Math.PI / 2, 0, 0], av);
    mesh(new THREE.CapsuleGeometry(0.065, 0.36, 4, 10), trousers, [x, -0.25, 0.4], [0, 0, 0], av);
    mesh(box(0.1, 0.06, 0.2), M('#17162f'), [x, -0.5, 0.45], [0, 0, 0], av);
  });
  // arms: pivot groups at the shoulders
  function arm(side) {
    const sh = new THREE.Group(); sh.position.set(side * 0.27, 0.66, 0); av.add(sh);
    const upper = mesh(new THREE.CapsuleGeometry(0.06, 0.24, 4, 10), blazer, [0, -0.16, 0], [0, 0, 0], sh);
    const el = new THREE.Group(); el.position.set(0, -0.32, 0); sh.add(el);
    mesh(new THREE.CapsuleGeometry(0.052, 0.22, 4, 10), blazer, [0, -0.13, 0], [0, 0, 0], el);
    mesh(new THREE.SphereGeometry(0.05, 12, 10), skin, [0, -0.29, 0], [0, 0, 0], el);
    return { sh, el, upper };
  }
  const L = arm(1), R = arm(-1);   // local +x is her left, -x her right (toward the camera)
  // rest pose: both forearms reach to the keyboard
  L.sh.rotation.set(-0.5, 0, 0.12); L.el.rotation.set(-1.0, 0, 0);
  R.sh.rotation.set(-0.5, 0, -0.12); R.el.rotation.set(-1.0, 0, 0);

  // floating skill tokens above the desk
  const tokens = [];
  ['SQL', 'Python', 'R', 'Tableau', 'Power BI', 'ML'].forEach((t, i) => {
    const tex = canvasTex(256, 96, (g, w, h) => {
      g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(4, 4, w - 8, h - 8, 44); g.fill();
      g.fillStyle = [C.pink, C.indigo, C.ink, C.pink, C.indigo, C.ink][i]; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.fillText(t, w / 2, h / 2 + 14);
    });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    sp.scale.set(0.62, 0.23, 1); scene.add(sp);
    tokens.push({ sp, a: i / 6 * Math.PI * 2, r: 1.55 + (i % 2) * 0.25, y: 2.25 + (i % 3) * 0.22 });
  });

  // ---------- camera path driven by scroll ----------
  const keys = [
    { p: 0.0, pos: new THREE.Vector3(6.4, 4.4, 6.6), look: new THREE.Vector3(0.1, 1.05, -0.1) },
    { p: 0.45, pos: new THREE.Vector3(2.6, 2.3, 3.0), look: new THREE.Vector3(0.5, 1.1, 0.0) },
    { p: 0.8, pos: new THREE.Vector3(-0.45, 1.55, 0.38), look: new THREE.Vector3(1.12, 1.02, 0.15) },
    { p: 1.0, pos: new THREE.Vector3(0.62, 1.07, 0.15), look: new THREE.Vector3(1.4, 0.98, 0.15) }
  ];
  if (small) { keys[0].pos.set(8.2, 6.6, 8.8); keys[0].look.set(0.3, 2.3, 0.2); keys[1].pos.set(3.4, 2.8, 3.9); }
  else if (innerWidth > 900) { keys[0].look.set(-1.15, 1.0, 1.1); }
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();
  function camAt(p) {
    let i = 0; while (i < keys.length - 2 && p > keys[i + 1].p) i++;
    const a = keys[i], b = keys[i + 1], t = ease(Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p))));
    tmpP.lerpVectors(a.pos, b.pos, t); tmpL.lerpVectors(a.look, b.look, t);
    camera.position.copy(tmpP); camera.lookAt(tmpL);
  }

  const panel = section.querySelector('.i3s');
  const veil = document.getElementById('i3veil'), txt = document.getElementById('i3text'), hint = document.getElementById('i3hint');
  let progress = 0, target = 0, mx = 0, my = 0, visible = true, t0 = performance.now();
  function readScroll() {
    const r = section.getBoundingClientRect(), span = r.height - innerHeight;
    target = Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
  }
  addEventListener('scroll', readScroll, { passive: true });
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize(); readScroll();
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(section);

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = (now - t0) / 1000;
    progress += (target - progress) * 0.12;
    camAt(progress);
    if (progress < 0.6) { camera.position.x += mx * 0.5 * (1 - progress); camera.position.y -= my * 0.35 * (1 - progress); }
    // avatar: turns to the camera and waves at the start, then gets back to work
    const greet = Math.max(0, 1 - progress / 0.35);
    head.rotation.y = -0.75 * greet + Math.sin(t * 0.8) * 0.05;
    head.rotation.x = -0.08 * greet + 0.1 * (1 - greet);
    R.sh.rotation.x = -0.5 * (1 - greet) + (-0.2) * greet;
    R.sh.rotation.z = -0.12 * (1 - greet) + (-2.5) * greet;
    R.el.rotation.x = -1.0 * (1 - greet);
    R.el.rotation.z = greet * (0.35 * Math.sin(t * 7));
    const typing = 1 - greet;
    L.el.rotation.x = -1.0 + Math.sin(t * 14) * 0.06 * typing;
    av.position.y = 0.54 + Math.sin(t * 1.6) * 0.008;
    tokens.forEach((k, i) => { const a = k.a + t * 0.25; k.sp.position.set(0.55 + Math.cos(a) * k.r, k.y + Math.sin(t * 1.2 + i) * 0.06, Math.sin(a) * k.r); k.sp.material.opacity = 1 - Math.min(1, progress * 2.2); });
    screenGlow.intensity = 1.0 + Math.sin(t * 3) * 0.15 + progress * 2;
    if (txt) txt.style.opacity = String(Math.max(0, 1 - progress * 3.2));
    if (hint) hint.style.opacity = String(Math.max(0, 1 - progress * 6));
    const white = Math.min(1, Math.max(0, (progress - 0.8) / 0.1)), fade = Math.min(1, Math.max(0, (progress - 0.9) / 0.09));
    if (veil) veil.style.opacity = String(white);
    panel.style.opacity = String(1 - fade); panel.style.visibility = fade >= 0.99 ? 'hidden' : 'visible';
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  section.classList.add('ready');
}
