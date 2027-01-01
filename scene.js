/* Scène 3D : un mur de zellige (étoiles à 8 branches + croix) qui se recompose
   en image pour chaque service. Three.js est chargé depuis un CDN. */
(() => {
  'use strict';

  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.min.js';
  const root = document.documentElement;
  const canvas = document.getElementById('scene');
  const label = document.getElementById('sun-label');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = Math.min(innerWidth, innerHeight) < 500; // téléphone

  const fail = () => root.classList.add('no-3d');
  Promise.all([
    import(THREE_URL),
    document.fonts.load('800 100px Kufam', 'A').catch(() => {})
  ]).then(([T]) => start(T)).catch(fail);

  function start(T) {
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 1.8));

    const scene = new T.Scene();
    scene.fog = new T.Fog(0x06180f, 15, 29);
    const camera = new T.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.z = 16;

    /* Reflets : un petit studio (grande fenêtre, bande verte, lueur chaude) */
    const studio = new T.Scene();
    studio.background = new T.Color(0x04100a);
    const panel = (w, h, x, y, z, r, g, b) => {
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(r, g, b), side: T.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m);
    };
    panel(4.2, 1.5, -3, 9, 5, 6.5, 8.5, 7);
    panel(1.3, 7, -9, 2, 5, 2, 6, 4);
    panel(1.6, 9, 10, 1, 3, 1, 4, 2.6);
    panel(12, 1, 0, -6, 8, 2, 1.3, .5);
    const pmrem = new T.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(studio, 0.03).texture;
    scene.environmentIntensity = 0.62;

    const key = new T.DirectionalLight(0xe9fff2, 1.7);
    key.position.set(7, 7, 9);
    scene.add(key, new T.HemisphereLight(0x8fd6b3, 0x06180f, 0.7));

    /* Géométrie exacte du pavage : l'étoile et la croix s'emboîtent */
    const R = 0.5, r = R * Math.SQRT1_2 / Math.cos(Math.PI / 8);
    const starPts = [], crossPts = [];
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8, d = i % 2 ? r : R;
      starPts.push([Math.cos(a) * d, Math.sin(a) * d]);
    }
    for (let q = 0; q < 4; q++) {
      const c = Math.cos(q * Math.PI / 2), s = Math.sin(q * Math.PI / 2);
      for (const [x, y] of [[0, -R], [-.1464, -.3536], [-.1464, -.1464], [-.3536, -.1464]]) {
        crossPts.push([x * c + y * s, -x * s + y * c]);
      }
    }
    const tile = (pts, inset, depth, bevel) => {
      const sh = new T.Shape(pts.map(([x, y]) => new T.Vector2(x * inset, y * inset)));
      const g = new T.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * .8, bevelSegments: small ? 1 : 2, curveSegments: 1 });
      g.translate(0, 0, -depth / 2);
      return g;
    };
    const material = small
      ? new T.MeshStandardMaterial({ roughness: 0.22, metalness: 0 })
      : new T.MeshPhysicalMaterial({ roughness: 0.5, specularIntensity: 0.45, clearcoat: 0.85, clearcoatRoughness: 0.07 });

    const flatPhone = small && innerWidth > innerHeight, cols = flatPhone ? 34 : small ? 20 : 48, rows = flatPhone ? 16 : small ? 26 : 22, N = cols * rows, M = N * 2;
    const stars = new T.InstancedMesh(tile(starPts, .9, .15, .03), material, N);
    const crosses = new T.InstancedMesh(tile(crossPts, .84, .15, .024), material, N);
    for (const m of [stars, crosses]) {
      m.frustumCulled = false;
      m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(N * 3), 3);
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      m.instanceColor.setUsage(T.DynamicDrawUsage);
    }
    const group = new T.Group();
    group.add(stars, crosses);
    scene.add(group);

    /* Chmicha : la seule source de lumière chaude */
    const sun = new T.Mesh(tile(starPts, 1, .2, .05), new T.MeshStandardMaterial({ color: 0x2a1400, emissive: 0xf4a01c, emissiveIntensity: .8, roughness: .4, envMapIntensity: 1.1 }));
    const glow = new T.PointLight(0xffa838, 30, 15, 1.7);
    scene.add(sun, glow);

    /* ----- Hasard reproductible ----- */
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const jit = Float32Array.from({ length: M * 4 }, () => rnd() * 2 - 1);

    const C = hex => { const c = new T.Color(hex); return [c.r, c.g, c.b]; };
    const wallPalette = [
      ...Array(9).fill('#0c4a33'), ...Array(8).fill('#0f5c3f'), ...Array(6).fill('#0a3526'),
      ...Array(5).fill('#17794f'), ...Array(3).fill('#2a9a69'), '#63bd93', '#082a1e', '#082a1e'
    ].map(C);
    const cream = C('#dfe9d8');

    const blank = () => ({ p: new Float32Array(M * 3), rot: new Float32Array(M * 3), s: new Float32Array(M), c: new Float32Array(M * 3) });
    const put = (f, i, x, y, z, rz, s, col) => {
      f.p.set([x, y, z], i * 3); f.rot.set([jit[i * 4] * .085, jit[i * 4 + 1] * .085, rz], i * 3);
      f.s[i] = s; f.c.set(col, i * 3);
    };

    /* ----- Mur ----- */
    const P = small ? .74 : .8;
    const wall = blank();
    const edge = new Float32Array(M); // 0 = bien posé, 1 = coin qui se détache
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      for (let k = 0; k < 2; k++) {
        const n = (j * cols + i) + k * N;
        const x = (i - (cols - 1) / 2 + k / 2) * P, y = (j - (rows - 1) / 2 + k / 2) * P;
        const pick = rnd();
        put(wall, n, x, y, 0, 0, P, pick > .985 ? cream : wallPalette[Math.floor(rnd() * wallPalette.length)]);
        edge[n] = small ? -y / (rows * P) + .5 : (-x / 28.8 - y / (rows * P) * .9) * .62 + .5;
      }
    }

    /* ----- Images en mosaïque : on dessine en 2D, chaque carreau prend la couleur dessous ----- */
    const S = 160;
    const G = { deep: '#0f5c3f', mid: '#1f8a5e', light: '#7ccba4', pale: '#dff0e2', sun: '#f4b13e', dark: '#0a3526' };
    const sheet = draw => {
      const c = document.createElement('canvas'); c.width = c.height = S;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.lineCap = g.lineJoin = 'round';
      draw(g);
      return g.getImageData(0, 0, S, S).data;
    };
    const box = (g, c, x, y, w, h, rad = 0) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, rad); g.fill(); };
    const disc = (g, c, x, y, rad) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); };
    const poly = (g, c, pts) => { g.fillStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };

    const phone = active => g => {
      box(g, G.deep, 38, 4, 84, 152, 14);
      box(g, G.pale, 46, 16, 68, 128, 4);
      box(g, active ? G.mid : G.sun, 53, 23, 54, 40, 3);
      for (let i = 0; i < 3; i++) { box(g, active === i + 1 ? G.sun : G.light, 53, 71 + i * 16, 12, 11, 2); box(g, G.mid, 69, 73 + i * 16, 38 - i * 7, 7, 2); }
      box(g, G.deep, 53, 122, 54, 15, 6);
    };
    const mark = g => {
      box(g, G.mid, 10, 10, 140, 140, 10);
      const cx = 86, cy = 80; // le logo : un c et sept rayons
      g.strokeStyle = G.pale; g.lineWidth = 17; g.beginPath(); g.arc(cx, cy, 29, Math.PI / 4, Math.PI * 7 / 4); g.stroke();
      g.strokeStyle = G.sun; g.lineWidth = 13;
      for (let i = 1; i < 8; i++) { const c = Math.cos(i * Math.PI / 4), s = Math.sin(i * Math.PI / 4); g.beginPath(); g.moveTo(cx + c * 50, cy + s * 50); g.lineTo(cx + c * 59, cy + s * 59); g.stroke(); }
    };
    const bounce = f => g => {
      box(g, G.deep, 6, 140, 148, 12, 4);
      const at = i => [24 + i * 28, 118 - Math.abs(Math.sin(i * Math.PI / 2 * .999 + .25)) * 88];
      for (let i = 0; i < 5; i++) { const [x, y] = at(i); disc(g, i === f ? G.sun : i === f - 1 ? G.light : i === f - 2 ? G.mid : G.deep, x, y, i === f ? 22 : 12); }
    };
    const film = g => {
      box(g, G.deep, 4, 28, 152, 104, 6);
      for (let i = 0; i < 9; i++) { box(g, G.pale, 11 + i * 16, 34, 9, 9, 1); box(g, G.pale, 11 + i * 16, 117, 9, 9, 1); }
      box(g, G.light, 12, 50, 136, 60, 2);
      poly(g, G.dark, [[64, 55], [64, 105], [106, 80]]);
    };
    const cursor = g => {
      poly(g, G.pale, [[52, 44], [52, 140], [75, 119], [91, 154], [109, 146], [93, 112], [124, 110]]);
      g.lineWidth = 9; g.strokeStyle = G.sun;
      for (const [a, b, c, d] of [[52, 28, 52, 6], [35, 33, 20, 18], [30, 48, 8, 48], [69, 33, 84, 18]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
    };
    const bird = up => g => {
      const wing = (c, pts) => { g.fillStyle = c; g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i += 2) g.quadraticCurveTo(...pts[i], ...pts[i + 1]); g.closePath(); g.fill(); };
      if (up) { wing(G.dark, [[62, 86], [40, 30], [72, 4], [92, 34], [104, 84]]); wing(G.pale, [[66, 84], [56, 40], [74, 20], [88, 46], [100, 84]]); }
      g.fillStyle = G.pale; g.beginPath(); g.ellipse(80, 90, 36, 14, -.12, 0, 7); g.fill();
      g.strokeStyle = G.pale; g.lineWidth = 10; g.beginPath(); g.moveTo(108, 84); g.quadraticCurveTo(122, 74, 126, 60); g.stroke();
      disc(g, G.pale, 127, 58, 9);
      poly(g, G.sun, [[133, 52], [158, 62], [133, 65]]);
      g.strokeStyle = G.sun; g.lineWidth = 5; g.beginPath(); g.moveTo(50, 97); g.lineTo(6, 110); g.moveTo(52, 102); g.lineTo(12, 120); g.stroke();
      if (!up) { wing(G.dark, [[58, 88], [48, 140], [84, 156], [100, 124], [104, 88]]); wing(G.pale, [[62, 86], [62, 122], [84, 138], [94, 114], [100, 86]]); }
    };

    const shapes = {
      ui: { frames: [phone(0), phone(1), phone(2), phone(3)], every: 1.5 },
      brand: { frames: [mark] },
      motion: { frames: [0, 1, 2, 3, 4].map(bounce), every: .62 },
      video: { frames: [film] },
      interactive: { frames: [cursor], push: 1 },
      anim2d: { frames: [bird(true), bird(false)], every: .8 }
    };
    const LEN = 6.6; // taille d'une image en unités de scène
    for (const sh of Object.values(shapes)) {
      const data = sh.frames.map(sheet);
      const cells = (d, q, k) => {
        const out = [];
        for (let y = q * (1 + k) / 2, a = 0; y < S; y += q, a++) for (let x = q * (1 + k) / 2, b = 0; x < S; x += q, b++) {
          const o = ((y | 0) * S + (x | 0)) * 4;
          if (d[o + 3] > 130) out.push([a * 999 + b, x, y, o]);
        }
        return out;
      };
      let q = 2.4;
      while (data.some(d => cells(d, q, 0).length > N * .96 || cells(d, q, 1).length > N * .96)) q += .1;
      const col = new T.Color();
      let home = [null, null];
      sh.out = data.map(d => {
        const f = blank();
        for (let k = 0; k < 2; k++) {
          const list = cells(d, q, k), map = new Map(), used = new Uint8Array(N), late = [];
          for (const cell of list) { // un carreau déjà en place ne bouge pas d'une image à l'autre
            const n = home[k] ? home[k].get(cell[0]) : undefined;
            if (n !== undefined && !used[n]) { used[n] = 1; map.set(cell[0], n); cell.push(n); } else late.push(cell);
          }
          let free = 0;
          for (const cell of late) { while (used[free]) free++; used[free] = 1; map.set(cell[0], free); cell.push(free); }
          home[k] = map;
          for (const [, x, y, o, n] of list) {
            col.setRGB(d[o] / 255, d[o + 1] / 255, d[o + 2] / 255, T.SRGBColorSpace);
            const X = (x / S - .5) * LEN, Y = (.5 - y / S) * LEN, lum = (d[o] + d[o + 1] + d[o + 2]) / 765;
            put(f, n + k * N, X, Y, lum * .34 - X * X * .045, 0, q / S * LEN, [col.r, col.g, col.b]);
          }
          for (let n = 0; n < N; n++) if (!used[n]) { // carreaux en réserve, en orbite
            const i = n + k * N, a = jit[i * 4 + 2] * Math.PI, rad = 4.6 + Math.abs(jit[i * 4 + 3]) * 3;
            put(f, i, Math.cos(a) * rad, jit[i * 4] * 3.6, -Math.abs(Math.sin(a)) * rad * .7 - .7, a, .1 + Math.abs(jit[i * 4 + 1]) * .16, wallPalette[i % wallPalette.length]);
          }
        }
        return f;
      });
    }

    /* ----- Soleil (contact) ----- */
    const rays = blank();
    {
      const ramp = ['#f4b13e', '#d99a35', '#8fae57', '#3aa271', '#1f8a5e', '#17794f', '#0f5c3f', '#0c4a33', '#0a3526'].map(C);
      const n = [0, 0];
      for (let k = 0; n[0] < N || n[1] < N; k++) {
        const size = .5 + k * .034, rad = 1.25 + k * .5 + k * k * .017;
        const count = Math.max(8, Math.round(2 * Math.PI * rad / size / 8) * 8);
        for (let h = 0; h < 2; h++) for (let i = 0; i < count && n[h] < N; i++) {
          const a = (i + h / 2) / count * Math.PI * 2, d = rad + h * size * .5;
          const petal = Math.cos(a * 8) * .5 + .5, c = ramp[Math.min(ramp.length - 1, Math.floor(k * .8 + (1 - petal) * 1.6))];
          put(rays, n[h] + h * N, Math.cos(a) * d, Math.sin(a) * d, petal * .5 - k * .05, a, size * .94, c);
          n[h]++;
        }
      }
    }

    /* ----- État courant (chaque carreau rejoint sa cible à son rythme) ----- */
    const now = blank();
    for (let i = 0; i < M; i++) {
      now.p.set([wall.p[i * 3] * 1.5 + jit[i * 4] * 5, wall.p[i * 3 + 1] * 1.3 + jit[i * 4 + 1] * 4, 6 + jit[i * 4 + 2] * 8], i * 3);
      now.rot.set([jit[i * 4] * 3, jit[i * 4 + 1] * 3, 0], i * 3);
      now.s[i] = P * .4;
    }
    now.c.set(wall.c);

    let W = 1, H = 1, wide = true;
    function resize() {
      const w = innerWidth, h = canvas.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
      H = 2 * 16 * Math.tan(16 * Math.PI / 180); W = H * camera.aspect; wide = innerWidth > 900;
    }
    resize();
    let lastW = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== lastW || innerWidth > 900) { lastW = innerWidth; resize(); wake(); } });

    /* ----- Quelle section est à l'écran ? ----- */
    const sections = [...document.querySelectorAll('[data-scene]')];
    const items = [...document.querySelectorAll('[data-shape]')];
    let mode = 'hero', shape = 'ui', shapeAt = 0, progress = 0, visible = true;
    function look() {
      const mid = innerHeight / 2;
      let best = null, most = 0;
      for (const s of sections) {
        const b = s.getBoundingClientRect(), v = Math.min(b.bottom, innerHeight) - Math.max(b.top, 0);
        if (v > most) { most = v; best = s; }
        if (s.dataset.scene === 'hero') progress = Math.min(1, Math.max(0, -b.top / b.height));
      }
      visible = most > 0;
      label.classList.toggle('on', progress < .12);
      if (best) mode = best.dataset.scene;
      let near = items[0], gap = Infinity;
      for (const li of items) {
        const b = li.getBoundingClientRect(), d = Math.abs((b.top + b.bottom) / 2 - mid);
        if (d < gap) { gap = d; near = li; }
      }
      for (const li of items) li.classList.toggle('on', li === near);
      if (near.dataset.shape !== shape) { shape = near.dataset.shape; shapeAt = time; }
      wake();
    }
    addEventListener('scroll', look, { passive: true });

    /* ----- Pointeur ----- */
    const ndc = new T.Vector2(0, 0), soft = new T.Vector2(0, 0), ray = new T.Raycaster(), inv = new T.Matrix4();
    const hit = new T.Vector3(99, 99, 0), lr = new T.Ray(), flat = new T.Plane(new T.Vector3(0, 0, 1), 0);
    let touched = false;
    addEventListener('pointermove', e => {
      ndc.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); touched = true; wake();
    }, { passive: true });
    document.addEventListener('pointerleave', () => { touched = false; });

    const mat = new T.Matrix4(), quat = new T.Quaternion(), eul = new T.Euler(), pos = new T.Vector3(), scl = new T.Vector3();
    const gp = new T.Vector3(), gr = new T.Vector3(), sp = new T.Vector3(), v = new T.Vector3();
    const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
    let time = 0, last = 0, raf = 0, first = true, ss = 1;

    function frame(ms) {
      raf = 0;
      const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; time += dt;
      const snap = reduce, ease = k => snap ? 1 : 1 - Math.exp(-k * dt);
      soft.lerp(ndc, ease(4));

      const sh = shapes[shape];
      const target = mode === 'hero' ? wall : mode === 'contact' ? rays
        : sh.out[sh.every && !reduce ? Math.floor((time - shapeAt) / sh.every) % sh.out.length : 0];

      /* Placement de l'ensemble et du soleil selon la section */
      let size = 1, sunSize = 1.5;
      if (mode === 'hero') {
        if (wide) { gp.set(W * .1, H * .1, -2.2 + progress * 2); gr.set(-.34 - soft.y * .05, -.36 + soft.x * .09, .1); sp.set(W * .2 + soft.x * .9, H * .17 + soft.y * .6, 2); }
        else { gp.set(0, H * .2, -1.5); gr.set(-.3, -.22 + soft.x * .08, .08); sp.set(W * .17 + soft.x * .3, H * .24 + soft.y * .2, 1.4); sunSize = 1.05; }
      } else if (mode === 'services') {
        size = wide ? Math.min(1, W * .44 / LEN) : Math.min(W * .78, H * .42) / LEN;
        const turn = reduce ? 0 : Math.sin(time * .45) * .16;
        if (wide) { gp.set(W * .22, 0, 0); gr.set(-soft.y * .2, -.3 + turn + soft.x * .34, 0); sp.set(W * .22 - 3.9 * size, 2.35 * size, 1.8); sunSize = .6; }
        else { gp.set(0, H * .17, 0); gr.set(0, turn * 1.4, 0); sp.set(W * .34, -H * .075, 1); sunSize = .4; }
      } else {
        if (wide) { gp.set(W * .24, H * .04, -.5); gr.set(-soft.y * .12, -.34 + soft.x * .16, time * .03); sp.copy(gp).setZ(.5); sunSize = 1.9; }
        else { gp.set(0, H * .24, -.5); gr.set(-.12, 0, time * .03); sp.copy(gp).setZ(.5); size = .72; sunSize = 1.35; }
        if (reduce) gr.z = 0;
      }
      const e = first || snap ? 1 : ease(3.2);
      group.position.lerp(gp, e);
      group.rotation.x += (gr.x - group.rotation.x) * e;
      group.rotation.y += (gr.y - group.rotation.y) * e;
      group.rotation.z += (gr.z - group.rotation.z) * e;
      group.scale.setScalar(group.scale.x + (size - group.scale.x) * e);
      sun.position.lerp(sp, first || snap ? 1 : ease(2.6));
      ss += (sunSize - ss) * e; sun.scale.setScalar(ss);
      sun.rotation.set(soft.y * -.3, soft.x * .5, reduce ? 0 : time * .22);
      glow.position.copy(sun.position); glow.position.z += 1.2;
      glow.intensity = mode === 'services' ? 14 : 38;
      group.updateMatrixWorld();

      /* Point du mur sous le pointeur */
      if (touched) {
        ray.setFromCamera(ndc, camera); inv.copy(group.matrixWorld).invert(); lr.copy(ray.ray).applyMatrix4(inv);
        if (!lr.intersectPlane(flat, hit)) hit.set(99, 99, 0);
      } else hit.set(99, 99, 0);

      const push = mode === 'services' && sh.push, p = now.p, tp = target.p;
      for (let i = 0; i < M; i++) {
        const a = i * 3, j0 = jit[i * 4], j1 = jit[i * 4 + 1], j2 = jit[i * 4 + 2], j3 = jit[i * 4 + 3];
        let x = tp[a], y = tp[a + 1], z = tp[a + 2], s = target.s[i], loose = 0;
        if (mode === 'hero') {
          loose = smooth(.56, .98, edge[i] + j3 * .09 + progress * .62);
          x += loose * (j0 * 3.4 - 1); y += loose * (j1 * 2.6 - .5); z += loose * (2.4 + j2 * 3.2); s *= 1 - loose * .5;
          if (!reduce) z += Math.sin(x * .7 + time * .9) * Math.cos(y * .6 - time * .6) * .13;
        } else if (mode === 'contact' && !reduce) z += Math.sin(Math.hypot(x, y) * 1.5 - time * 1.7) * .14;
        const dx = x - hit.x, dy = y - hit.y, near = Math.exp(-(dx * dx + dy * dy) / (push ? 1.1 : 1.5));
        if (push) { const l = Math.hypot(dx, dy) + .001; x += dx / l * near * 1.5; y += dy / l * near * 1.5; z += near * 1.8; }
        else z += near * .75;

        const k = snap ? 1 : 1 - Math.exp(-(mode === 'services' ? 5.2 + j2 * 2.4 : 3.4 + j2 * 1.7) * dt);
        const ex = x - p[a], ey = y - p[a + 1], ez = z - p[a + 2];
        p[a] += ex * k; p[a + 1] += ey * k; p[a + 2] += ez * k;
        now.s[i] += (s - now.s[i]) * k;
        const fly = Math.min(3, Math.abs(ex) + Math.abs(ey)) * .8;
        const tr = target.rot, nr = now.rot;
        nr[a] += (tr[a] + loose * j1 * 2.2 + fly * j0 - dy * near * .5 - nr[a]) * k;
        nr[a + 1] += (tr[a + 1] + loose * j0 * 2.2 + fly * j1 + dx * near * .5 - nr[a + 1]) * k;
        nr[a + 2] += (tr[a + 2] + loose * j2 - nr[a + 2]) * k;
        for (let c = 0; c < 3; c++) now.c[a + c] += (target.c[a + c] - now.c[a + c]) * k;

        eul.set(nr[a], nr[a + 1], nr[a + 2]); quat.setFromEuler(eul);
        mat.compose(pos.set(p[a], p[a + 1], p[a + 2]), quat, scl.setScalar(now.s[i]));
        const mesh = i < N ? stars : crosses, id = i < N ? i : i - N;
        mat.toArray(mesh.instanceMatrix.array, id * 16);
        const ca = mesh.instanceColor.array;
        ca[id * 3] = now.c[a]; ca[id * 3 + 1] = now.c[a + 1]; ca[id * 3 + 2] = now.c[a + 2];
      }
      for (const m of [stars, crosses]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
      renderer.render(scene, camera);

      if (mode === 'hero') {
        v.copy(sun.position); v.y -= ss * .62; v.project(camera);
        const lw = label.offsetWidth, lx = (v.x * .5 + .5) * innerWidth - lw / 2, ly = (.5 - v.y * .5) * canvas.clientHeight;
        label.style.transform = `translate(${Math.min(innerWidth - lw - 16, Math.max(16, lx)).toFixed(1)}px, ${(ly + scrollY).toFixed(1)}px)`;
      }
      first = false;
      if (!reduce) wake();
    }
    function wake() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); }
    document.addEventListener('visibilitychange', wake);
    canvas.addEventListener('webglcontextlost', fail);
    look();
  }
})();
