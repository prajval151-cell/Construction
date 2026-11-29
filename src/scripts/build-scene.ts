/**
 * Procedural 3D build scene for the hero: an Aarav G+1 home that builds itself as you scroll.
 * Plot → footings → RCC frame → brick walls (with bamboo scaffolding) → roof → plastered home at dusk.
 * No models or textures to download: everything is simple geometry, so it stays light on phones.
 * Drive it with setProgress(0..1); it renders only while something changes.
 */
import * as THREE from 'three';

type Anim =
  | { kind: 'grow'; m: THREE.Object3D; s: number; e: number; h: number; hide?: [number, number] } // scale.y 0 → h
  | { kind: 'drop'; m: THREE.Object3D; s: number; e: number; y: number }                          // falls into place
  | { kind: 'pop'; m: THREE.Object3D; s: number; e: number; sc: THREE.Vector3; hide?: [number, number] };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const win = (p: number, s: number, e: number) => clamp((p - s) / (e - s));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export class BuildScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.5, 400);
  private anims: Anim[] = [];
  private target = 0;
  private current = -1;
  private raf = 0;
  private dirty = true;

  // things that change with time of day / finishing
  private mats: Record<string, THREE.MeshStandardMaterial> = {};
  private sun!: THREE.DirectionalLight;
  private hemi!: THREE.HemisphereLight;
  private glow!: THREE.PointLight;
  private strings!: THREE.LineSegments;
  private day = new THREE.Color('#e9e4da');
  private dusk = new THREE.Color('#1b2130');
  private brick = new THREE.Color('#b4573c');
  private plaster = new THREE.Color('#efe9df');

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, innerWidth < 768 ? 1.5 : 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.scene.background = this.day.clone();
    this.scene.fog = new THREE.Fog(this.day.clone(), 45, 120);
    this.build();
    new ResizeObserver(() => { this.resize(); this.kick(); }).observe(canvas);
    this.resize();
  }

  // ---------------------------------------------------------------- helpers
  private mat(name: string, color: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) {
    return (this.mats[name] ??= new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o }));
  }
  private unit = (() => { const g = new THREE.BoxGeometry(1, 1, 1); g.translate(0, 0.5, 0); return g; })();
  /** Box with its base at y. */
  private box(w: number, h: number, d: number, x: number, y: number, z: number, m: THREE.Material, parent: THREE.Object3D = this.scene) {
    const mesh = new THREE.Mesh(this.unit, m);
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  private grow(m: THREE.Object3D, s: number, e: number, hide?: [number, number]) {
    this.anims.push({ kind: 'grow', m, s, e, h: m.scale.y, hide });
    m.scale.y = 0.0001; m.visible = false;
  }
  private drop(m: THREE.Object3D, s: number, e: number) {
    this.anims.push({ kind: 'drop', m, s, e, y: m.position.y });
    m.visible = false;
  }
  private pop(m: THREE.Object3D, s: number, e: number, hide?: [number, number]) {
    this.anims.push({ kind: 'pop', m, s, e, sc: m.scale.clone(), hide });
    m.visible = false;
  }

  // ---------------------------------------------------------------- the build
  private build() {
    const S = this.scene;
    const concrete = this.mat('concrete', '#b8b3aa', { roughness: 0.95 });
    const slab = this.mat('slab', '#c9c4bb', { roughness: 0.9 });
    const wall = this.mat('wall', '#b4573c');                       // brick → plaster
    const feature = this.mat('feature', '#a9503a', { roughness: 0.8 }); // stays brick (Aarav feature wall)
    const glass = this.mat('glass', '#2c3644', { roughness: 0.12, metalness: 0.3, emissive: new THREE.Color('#ffb25e'), emissiveIntensity: 0 });
    const railGlass = new THREE.MeshStandardMaterial({ color: '#9fb4c4', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35 });
    const dark = this.mat('dark', '#2a2622', { roughness: 0.6 });
    const wood = this.mat('wood', '#6b4429', { roughness: 0.6 });
    const bamboo = this.mat('bamboo', '#b48c58');
    const soil = this.mat('soil', '#9c5a3c', { roughness: 1 });
    const ground = this.mat('ground', '#d3cabb', { roughness: 1 });
    const trunk = this.mat('trunk', '#8a6a48');
    const leaf = this.mat('leaf', '#4d7a3c', { side: THREE.DoubleSide });
    const neighbour = this.mat('neighbour', '#e3ddd2');

    // Lights
    this.hemi = new THREE.HemisphereLight('#e8eef7', '#b39b82', 1.6);
    S.add(this.hemi);
    this.sun = new THREE.DirectionalLight('#fff2df', 3.2);
    this.sun.position.set(18, 26, 14);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 5, far: 80 });
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    S.add(this.sun);
    this.glow = new THREE.PointLight('#ffb36b', 0, 16, 1.6);
    this.glow.position.set(0, 2.5, 8.5);
    S.add(this.glow);

    // Ground, plot, neighbours, trees
    const g = this.box(400, 0.1, 400, 0, -0.1, 0, ground); g.castShadow = false;
    this.box(15, 0.04, 19, 0, -0.02, 1, soil).castShadow = false;
    this.box(9, 9, 11, -17, 0, 0, neighbour);
    this.box(9, 6, 10, 17, 0, -1, neighbour);
    this.box(8, 7, 9, -3, 0, -17, neighbour);
    for (const [x, z, r] of [[-11, -3, 0.1], [11.5, -8, -0.08], [12, 4, -0.1], [-10.5, -10, -0.06]] as const) this.palm(x, z, r, trunk, leaf);

    // Setting out: pegs + string lines (they disappear once walls are plastered)
    const pts: number[] = [];
    const outline = [[-5.4, -6.4], [5.4, -6.4], [5.4, 6.4], [-5.4, 6.4]];
    outline.forEach(([x, z], i) => {
      const [nx, nz] = outline[(i + 1) % 4];
      pts.push(x, 0.25, z, nx, 0.25, nz);
      this.pop(this.box(0.08, 0.35, 0.08, x, 0, z, wood), 0.02 + i * 0.01, 0.06 + i * 0.01, [0.7, 0.74]);
    });
    this.strings = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 }));
    S.add(this.strings);

    // Grid
    const xs = [-5, 0, 5], zs = [-6, -2, 2, 6];
    const cols: [number, number][] = xs.flatMap((x) => zs.map((z) => [x, z] as [number, number]));
    const PL = 0.9, F1 = 4.0, T1 = 0.25, F2 = F1 + T1 + 3.1, T2 = 0.25; // plinth top, slab levels

    // Footings (staggered from the back) + plinth beams
    cols.forEach(([x, z], i) => this.grow(this.box(1.4, 0.5, 1.4, x, 0, z, concrete), 0.1 + (i % 4) * 0.012 + Math.floor(i / 4) * 0.008, 0.15 + (i % 4) * 0.012 + Math.floor(i / 4) * 0.008));
    zs.forEach((z, i) => this.grow(this.box(10.35, 0.4, 0.3, 0, 0.5, z, concrete), 0.17 + i * 0.008, 0.2 + i * 0.008));
    xs.forEach((x, i) => this.grow(this.box(0.3, 0.4, 12.35, x, 0.5, 0, concrete), 0.18 + i * 0.008, 0.21 + i * 0.008));
    this.drop(this.box(10.35, 0.12, 12.35, 0, PL - 0.12, 0, slab), 0.205, 0.22);

    // Ground-floor columns → first slab (with front balcony) → first-floor columns → roof slab (with sunshade)
    cols.forEach(([x, z], i) => this.grow(this.box(0.35, F1 - PL, 0.35, x, PL, z, concrete), 0.22 + i * 0.004, 0.27 + i * 0.004));
    this.drop(this.box(10.6, T1, 12.6, 0, F1, 0, slab), 0.28, 0.32);
    this.drop(this.box(6.2, T1, 1.6, -2, F1, 7.0, slab), 0.3, 0.33);
    cols.forEach(([x, z], i) => this.grow(this.box(0.35, F2 - F1 - T1, 0.35, x, F1 + T1, z, concrete), 0.32 + i * 0.004, 0.38 + i * 0.004));
    this.drop(this.box(11.2, T2, 13.2, 0, F2, 0.2, slab), 0.58, 0.62);

    // Bamboo scaffolding on the front (goes up with the walls, comes down before handover)
    for (let i = 0; i < 9; i++) this.grow(this.box(0.07, 8.8, 0.07, -5.6 + i * 1.4, 0, 8.3, bamboo), 0.38 + i * 0.004, 0.42 + i * 0.004, [0.76 + i * 0.002, 0.8]);
    for (let k = 0; k < 5; k++) this.pop(this.box(11.4, 0.06, 0.06, 0, 1.6 + k * 1.75, 8.3, bamboo), 0.42 + k * 0.02, 0.44 + k * 0.02, [0.76, 0.8]);

    // Walls: bays between columns, with windows/doors. wallMat lerps brick → plaster.
    const bays = (level: 0 | 1, s: number, e: number) => {
      const y = level ? F1 + T1 : PL;
      const h = level ? F2 - F1 - T1 : F1 - PL;
      // front (z = 6): left bay = door (GF) / balcony door (FF), right bay = feature brick wall with window
      this.bayX(-5, 0, 6, y, h, level ? { w: 2.4, sill: 0, head: 2.4 } : { w: 1.3, sill: 0, head: 2.4, door: true }, wall, glass, wood, s, e);
      this.bayX(0, 5, 6, y, h, { w: 2.2, sill: 0.9, head: 2.2 }, feature, glass, wood, s + 0.01, e + 0.01);
      // back (z = -6)
      this.bayX(-5, 0, -6, y, h, { w: 1.6, sill: 1.0, head: 2.2 }, wall, glass, wood, s + 0.015, e + 0.015);
      this.bayX(0, 5, -6, y, h, { w: 1.6, sill: 1.0, head: 2.2 }, wall, glass, wood, s + 0.02, e + 0.02);
      // sides (x = ±5), three bays each
      for (const x of [-5, 5]) [[-6, -2], [-2, 2], [2, 6]].forEach(([a, b], j) =>
        this.bayZ(a, b, x, y, h, j === 1 ? { w: 1.8, sill: 0.9, head: 2.2 } : { w: 0, sill: 0, head: 0 }, wall, glass, s + 0.01 * j, e + 0.01 * j));
    };
    bays(0, 0.41, 0.48);
    bays(1, 0.48, 0.55);

    // Balcony glass railing
    this.pop(this.box(6.2, 1.0, 0.05, -2, F1 + T1, 7.78, railGlass), 0.8, 0.83);
    this.pop(this.box(0.06, 1.05, 1.6, -5.07, F1 + T1, 7.0, dark), 0.8, 0.83);

    // Roof: parapet, staircase headroom, pergola
    const R = F2 + T2;
    for (const [w, d, x, z] of [[10.6, 0.15, 0, 6.2], [10.6, 0.15, 0, -6.2], [0.15, 12.4, 5.25, 0], [0.15, 12.4, -5.25, 0]] as const)
      this.grow(this.box(w, 0.9, d, x, R, z, wall), 0.62, 0.66);
    this.grow(this.box(3.4, 2.6, 3.4, -3.4, R, -4.3, wall), 0.64, 0.68);
    this.drop(this.box(3.8, 0.15, 3.8, -3.4, R + 2.6, -4.3, slab), 0.67, 0.69);
    for (let i = 0; i < 6; i++) this.pop(this.box(0.12, 0.15, 3.6, 0.8 + i * 0.75, R + 2.4, 2.4, dark), 0.69 + i * 0.004, 0.71 + i * 0.004);
    for (const [x, z] of [[0.8, 0.8], [4.6, 0.8], [0.8, 4.0], [4.6, 4.0]] as const) this.grow(this.box(0.12, 2.4, 0.12, x, R, z, dark), 0.68, 0.7);

    // Compound wall + gate
    const cw = this.mat('cw', '#e8e1d5');
    const cwParts: [number, number, number, number][] = [[-7.2, -8.6, 14.4, 0.2], [-7.2, -8.6, 0.2, 18.8], [7.0, -8.6, 0.2, 18.8], [-7.2, 10.0, 6.2, 0.2], [3.0, 10.0, 4.2, 0.2]];
    cwParts.forEach(([x, z, w, d], i) => this.grow(this.box(w, 1.5, d, x + w / 2, 0, z + d / 2, cw), 0.82 + i * 0.008, 0.86 + i * 0.008));
    for (let i = 0; i < 9; i++) this.pop(this.box(0.06, 1.4, 0.08, -0.9 + i * 0.47, 0.05, 10.1, dark), 0.86 + i * 0.002, 0.88 + i * 0.002);
  }

  /** Wall bay along X at depth z, from x0 to x1, with an optional opening in the middle. */
  private bayX(x0: number, x1: number, z: number, y: number, h: number, o: { w: number; sill: number; head: number; door?: boolean }, m: THREE.Material, glass: THREE.Material, wood: THREE.Material, s: number, e: number) {
    const t = 0.23, L = x1 - x0 - 0.35, cx = (x0 + x1) / 2;
    const parts: THREE.Mesh[] = [];
    if (!o.w) parts.push(this.box(L, h, t, cx, y, z, m));
    else {
      const side = (L - o.w) / 2;
      parts.push(this.box(side, h, t, cx - o.w / 2 - side / 2, y, z, m), this.box(side, h, t, cx + o.w / 2 + side / 2, y, z, m));
      if (o.sill) parts.push(this.box(o.w, o.sill, t, cx, y, z, m));
      parts.push(this.box(o.w, h - o.head, t, cx, y + o.head, z, m));
      const pane = this.box(o.w - 0.1, o.head - o.sill - 0.05, 0.06, cx, y + o.sill, z + (z > 0 ? 0.05 : -0.05), o.door ? wood : glass);
      this.pop(pane, 0.78 + Math.random() * 0.02, 0.81 + Math.random() * 0.02);
    }
    parts.forEach((p) => this.grow(p, s, e));
  }
  /** Wall bay along Z at x, from z0 to z1. */
  private bayZ(z0: number, z1: number, x: number, y: number, h: number, o: { w: number; sill: number; head: number }, m: THREE.Material, glass: THREE.Material, s: number, e: number) {
    const t = 0.23, L = z1 - z0 - 0.35, cz = (z0 + z1) / 2;
    const parts: THREE.Mesh[] = [];
    if (!o.w) parts.push(this.box(t, h, L, x, y, cz, m));
    else {
      const side = (L - o.w) / 2;
      parts.push(this.box(t, h, side, x, y, cz - o.w / 2 - side / 2, m), this.box(t, h, side, x, y, cz + o.w / 2 + side / 2, m));
      parts.push(this.box(t, o.sill, o.w, x, y, cz, m), this.box(t, h - o.head, o.w, x, y + o.head, cz, m));
      this.pop(this.box(0.06, o.head - o.sill - 0.05, o.w - 0.1, x + (x > 0 ? 0.05 : -0.05), y + o.sill, cz, glass), 0.78 + Math.random() * 0.02, 0.81 + Math.random() * 0.02);
    }
    parts.forEach((p) => this.grow(p, s, e));
  }

  private palm(x: number, z: number, lean: number, trunkMat: THREE.Material, leafMat: THREE.Material) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 8, 7), trunkMat);
    trunk.position.y = 4; trunk.castShadow = true;
    tree.add(trunk);
    const frond = new THREE.PlaneGeometry(0.7, 3.6); frond.translate(0, 1.8, 0);
    for (let i = 0; i < 9; i++) {
      const f = new THREE.Mesh(frond, leafMat);
      f.position.y = 8; f.rotation.set(1.05 + (i % 2) * 0.25, (i / 9) * Math.PI * 2, 0, 'YXZ');
      f.castShadow = true;
      tree.add(f);
    }
    tree.position.set(x, 0, z); tree.rotation.z = lean;
    this.scene.add(tree);
  }

  // ---------------------------------------------------------------- runtime
  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // Leave room for the copy: house sits right of centre on wide screens, above centre on phones.
    if (w / h > 1.15) this.camera.setViewOffset(w, h, -w * 0.17, 0, w, h);
    else if (w / h < 0.9) this.camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    this.dirty = true;
  }

  setProgress(p: number) { this.target = clamp(p); this.kick(); }

  private kick() {
    if (!this.raf) this.raf = requestAnimationFrame(this.tick);
  }

  private tick = () => {
    this.raf = 0;
    const prev = this.current;
    this.current = this.current < 0 ? this.target : this.current + (this.target - this.current) * 0.14;
    if (Math.abs(this.target - this.current) < 0.0004) this.current = this.target;
    if (this.current !== prev || this.dirty) { this.apply(this.current); this.renderer.render(this.scene, this.camera); this.dirty = false; }
    if (this.current !== this.target) this.kick();
  };

  /** Render one frame now (used for the first paint and the reduced-motion still). */
  renderAt(p: number) { this.target = this.current = clamp(p); this.apply(this.current); this.renderer.render(this.scene, this.camera); }

  private apply(p: number) {
    for (const a of this.anims) {
      const t = ease(win(p, a.s, a.e));
      const gone = a.kind !== 'drop' && a.hide ? ease(win(p, a.hide[0], a.hide[1])) : 0;
      a.m.visible = t > 0.001 && gone < 0.999;
      if (a.kind === 'grow') a.m.scale.y = Math.max(0.0001, a.h * t * (1 - gone));
      else if (a.kind === 'drop') a.m.position.y = a.y + (1 - t) * 5;
      else a.m.scale.copy(a.sc).multiplyScalar(Math.max(0.0001, t * (1 - gone)));
    }
    // string lines fade in at the start, out once plastering starts
    (this.strings.material as THREE.LineBasicMaterial).opacity = 0.9 * win(p, 0.03, 0.08) * (1 - win(p, 0.7, 0.74));
    // brick → plaster
    this.mats.wall.color.copy(this.brick).lerp(this.plaster, ease(win(p, 0.72, 0.8)));
    // day → dusk
    const d = ease(win(p, 0.86, 0.97));
    (this.scene.background as THREE.Color).copy(this.day).lerp(this.dusk, d);
    (this.scene.fog as THREE.Fog).color.copy(this.scene.background as THREE.Color);
    this.sun.intensity = lerp(3.2, 0.9, d);
    this.sun.color.set('#fff2df').lerp(new THREE.Color('#ff9a5c'), d);
    this.sun.position.set(lerp(18, 26, d), lerp(26, 7, d), lerp(14, 4, d));
    this.hemi.intensity = lerp(1.6, 0.35, d);
    this.mats.glass.emissiveIntensity = 2.2 * ease(win(p, 0.9, 0.97));
    this.glow.intensity = 60 * ease(win(p, 0.9, 0.97));
    // camera: high aerial over the plot → circles round → eye-level 3/4 view of the finished home
    const portrait = this.camera.aspect < 0.9;
    const k = ease(p);
    const theta = lerp(-0.85, 0.5, k);
    const elev = lerp(0.9, 0.36, ease(win(p, 0, 0.9)));
    const radius = lerp(50, 36, k) * (portrait ? 1.6 : 1);
    const ty = lerp(0.5, 3.8, k);
    this.camera.position.set(Math.sin(theta) * Math.cos(elev) * radius, ty + Math.sin(elev) * radius, Math.cos(theta) * Math.cos(elev) * radius + 1);
    this.camera.lookAt(0, ty, portrait ? 1.5 : 1);
  }

  dispose() { cancelAnimationFrame(this.raf); this.renderer.dispose(); }
}
