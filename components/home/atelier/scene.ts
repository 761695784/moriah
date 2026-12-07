/**
 * Atelier de gravure en 3D (Three.js, sans React).
 * Trois objets modélisés à partir des visuels d'inspiration MG07–MG09 (carnet, gourde, mug) :
 * ce ne sont pas des scans de produits, l'aperçu de gravure reste indicatif.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";

export type ObjetId = "carnet" | "gourde" | "mug";
export type EcritureId = "script" | "serif" | "sans";

export interface AtelierApi {
  setObjet: (id: ObjetId) => void;
  setTexte: (texte: string, ecriture: EcritureId) => void;
  graver: () => void;
  setActive: (active: boolean) => void;
  /** Rotation au clavier (en radians, bornée). */
  tourner: (delta: number) => void;
  dispose: () => void;
}

/* ---------- Matières ---------- */

function noiseTexture(size: number, strength: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 255 * strength;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* ---------- Gravure : texte dessiné dans un canvas, révélé au passage du « laser » ---------- */

type Sens = "horizontal" | "vertical";

class Gravure {
  readonly canvas = document.createElement("canvas");
  readonly glow = document.createElement("canvas");
  readonly map: THREE.CanvasTexture;
  readonly glowMap: THREE.CanvasTexture;
  private full = document.createElement("canvas");
  private extent = { start: 0, length: 1 };
  progress = 1;

  constructor(
    w: number,
    h: number,
    private sens: Sens,
    private couleur: string,
    private taille: number,
  ) {
    for (const c of [this.canvas, this.glow, this.full]) {
      c.width = w;
      c.height = h;
    }
    this.map = new THREE.CanvasTexture(this.canvas);
    this.map.colorSpace = THREE.SRGBColorSpace;
    this.map.anisotropy = 4;
    this.glowMap = new THREE.CanvasTexture(this.glow);
    this.glowMap.colorSpace = THREE.SRGBColorSpace;
  }

  /** Prépare le texte complet (hors champ). */
  compose(texte: string, ecriture: EcritureId) {
    const { width: W, height: H } = this.full;
    const ctx = this.full.getContext("2d")!;
    ctx.clearRect(0, 0, W, H);
    const css = getComputedStyle(document.documentElement);
    const famille =
      ecriture === "script"
        ? css.getPropertyValue("--font-pinyon")
        : ecriture === "serif"
          ? css.getPropertyValue("--font-bodoni")
          : css.getPropertyValue("--font-jost");
    const along = this.sens === "horizontal" ? W : H;
    const across = this.sens === "horizontal" ? H : W;
    let px = across * this.taille * (ecriture === "script" ? 1 : 0.55);
    const contenu = ecriture === "script" ? texte : texte.toUpperCase();
    const poids = ecriture === "sans" ? "500" : "400";
    ctx.font = `${poids} ${px}px ${famille || "serif"}`;
    if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = ecriture === "script" ? "0px" : `${px * 0.14}px`;
    let tw = ctx.measureText(contenu).width;
    const max = along * 0.82;
    if (tw > max) {
      px *= max / tw;
      ctx.font = `${poids} ${px}px ${famille || "serif"}`;
      tw = ctx.measureText(contenu).width;
    }
    ctx.fillStyle = this.couleur;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.translate(W / 2, H / 2);
    if (this.sens === "vertical") ctx.rotate(-Math.PI / 2);
    ctx.fillText(contenu, 0, ecriture === "script" ? px * 0.08 : 0);
    ctx.restore();
    this.extent = { start: (along - tw) / 2, length: tw };
    this.draw();
  }

  /** Position de la tête de gravure (0–1 dans le sens du texte). */
  head() {
    const along = this.sens === "horizontal" ? this.full.width : this.full.height;
    return (this.extent.start + this.extent.length * this.progress) / along;
  }

  draw() {
    const { width: W, height: H } = this.canvas;
    const ctx = this.canvas.getContext("2d")!;
    const g = this.glow.getContext("2d")!;
    ctx.clearRect(0, 0, W, H);
    g.clearRect(0, 0, W, H);
    const p = this.progress;
    const along = this.sens === "horizontal" ? W : H;
    const headPx = this.extent.start + this.extent.length * p;

    ctx.save();
    ctx.beginPath();
    if (this.sens === "horizontal") ctx.rect(0, 0, headPx, H);
    else ctx.rect(0, H - headPx, W, headPx); // le texte vertical se lit de bas en haut
    ctx.clip();
    ctx.drawImage(this.full, 0, 0);
    ctx.restore();

    if (p > 0 && p < 1) {
      // Métal encore chaud derrière la tête, puis l'étincelle
      const trail = this.extent.length * 0.35;
      g.save();
      g.beginPath();
      if (this.sens === "horizontal") g.rect(headPx - trail, 0, trail, H);
      else g.rect(0, H - headPx, W, trail);
      g.clip();
      g.drawImage(this.full, 0, 0);
      g.globalCompositeOperation = "source-in";
      const grad =
        this.sens === "horizontal"
          ? g.createLinearGradient(headPx - trail, 0, headPx, 0)
          : g.createLinearGradient(0, H - headPx + trail, 0, H - headPx);
      grad.addColorStop(0, "rgba(255,150,60,0)");
      grad.addColorStop(1, "rgba(255,214,150,1)");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H);
      g.restore();

      const cx = this.sens === "horizontal" ? headPx : W / 2;
      const cy = this.sens === "horizontal" ? H / 2 : H - headPx;
      const r = (this.sens === "horizontal" ? H : W) * 0.28;
      const spark = g.createRadialGradient(cx, cy, 0, cx, cy, r);
      spark.addColorStop(0, "rgba(255,255,245,1)");
      spark.addColorStop(0.25, "rgba(255,220,160,0.85)");
      spark.addColorStop(1, "rgba(255,160,80,0)");
      g.fillStyle = spark;
      g.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    void along;
    this.map.needsUpdate = true;
    this.glowMap.needsUpdate = true;
  }
}

/* ---------- Objets ---------- */

interface Objet {
  id: ObjetId;
  group: THREE.Group;
  gravure: Gravure;
  /** Rotation de repos (montre l'objet de trois quarts). */
  yaw: number;
  scale: number;
  /** Largeur de l'ombre au sol. */
  shadow: number;
  /** Cadrage : hauteur visée et distance de la caméra. */
  focus: [number, number];
  /** Point de la tête de gravure en coordonnées locales. */
  headLocal: (t: number) => THREE.Vector3;
}

function engravingMaterial(g: Gravure, metal: boolean) {
  return new THREE.MeshStandardMaterial({
    map: g.map,
    transparent: true,
    metalness: metal ? 0.85 : 0,
    roughness: metal ? 0.32 : 0.55,
    emissive: new THREE.Color("#ffffff"),
    emissiveMap: g.glowMap,
    emissiveIntensity: 2.2,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
}

function lathe(points: [number, number][], segments = 96) {
  return new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    segments,
  );
}

function makeGourde(): Objet {
  const group = new THREE.Group();
  // Profil élancé (visuel MG08) : corps droit, longue épaule, col, bouchon laiton
  const R = 0.62, N = 0.4;
  const profil: [number, number][] = [[0, 0.02], [R - 0.06, 0], [R - 0.01, 0.04], [R, 0.12], [R - 0.012, 0.15], [R, 0.18], [R, 2.25]];
  for (let i = 1; i <= 24; i++) {
    const t = i / 24;
    profil.push([R - (R - N) * (3 * t * t - 2 * t * t * t), 2.25 + 1.55 * t]);
  }
  profil.push([N, 3.86], [N - 0.02, 3.9], [0, 3.9]);
  const corps = new THREE.Mesh(
    lathe(profil),
    new THREE.MeshPhysicalMaterial({ color: "#5a0e1c", roughness: 0.6, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.5 }),
  );
  const laiton = new THREE.MeshStandardMaterial({ color: "#c8a36a", metalness: 1, roughness: 0.3 });
  const bouchon = new THREE.Mesh(lathe([[0, 3.86], [N + 0.01, 3.86], [N + 0.02, 3.9], [N + 0.02, 4.5], [N, 4.55], [0, 4.56]]), laiton);
  const gravure = new Gravure(512, 1536, "vertical", "#ecca90", 0.72);
  const arc = 1.5;
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.006, R + 0.006, 1.9, 96, 1, true, -arc / 2, arc), engravingMaterial(gravure, true));
  shell.position.y = 1.25;
  group.add(corps, bouchon, shell);
  group.scale.setScalar(0.84);
  group.position.y = -0.2;
  return {
    id: "gourde",
    group,
    gravure,
    yaw: 0.2,
    scale: 0.84,
    shadow: 1.3,
    focus: [1.62, 9.0],
    headLocal: (t) => new THREE.Vector3(0, 0.3 + t * 1.9, R + 0.03),
  };
}

function makeMug(): Objet {
  const group = new THREE.Group();
  const ceramique = new THREE.MeshPhysicalMaterial({ color: "#f2ebdf", roughness: 0.24, clearcoat: 0.9, clearcoatRoughness: 0.12, side: THREE.DoubleSide });
  const tasse = new THREE.Mesh(
    lathe([[0, 0.02], [0.9, 0], [0.99, 0.07], [1.02, 0.28], [1.03, 2.06], [1.01, 2.17], [0.96, 2.2], [0.92, 2.16], [0.91, 0.3], [0.8, 0.24], [0, 0.22]]),
    ceramique,
  );
  const anse = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.11, 20, 64, Math.PI), ceramique);
  anse.rotation.z = -Math.PI / 2;
  anse.scale.set(1, 1.08, 1);
  anse.position.set(0.98, 1.15, 0);
  const gravure = new Gravure(1536, 512, "horizontal", "#6f1322", 0.62);
  const arc = 1.35;
  const shell = new THREE.Mesh(
    new THREE.CylinderGeometry(1.034, 1.034, 1.1, 96, 1, true, -arc / 2, arc),
    engravingMaterial(gravure, false),
  );
  shell.position.y = 1.14;
    group.add(tasse, anse, shell);
  group.scale.setScalar(1.08);
  group.position.y = -0.23;
  return {
    id: "mug",
    group,
    gravure,
    yaw: -0.22,
    scale: 1.08,
    shadow: 2.6,
    focus: [1.15, 9.6],
    headLocal: (t) => {
      const a = -arc / 2 + t * arc;
      return new THREE.Vector3(1.05 * Math.sin(a), 1.14, 1.05 * Math.cos(a));
    },
  };
}

function makeCarnet(): Objet {
  const group = new THREE.Group();
  const W = 2.15, H = 2.95, D = 0.34;
  const toile = noiseTexture(256, 0.5);
  toile.repeat.set(3, 4);
  const couverture = new THREE.MeshStandardMaterial({ color: "#0d0b0c", roughness: 0.82, bumpMap: toile, bumpScale: 0.6 });
  const forme = new THREE.Shape();
  const r = 0.12;
  forme.moveTo(-W / 2 + r, -H / 2);
  forme.lineTo(W / 2 - r, -H / 2);
  forme.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + r);
  forme.lineTo(W / 2, H / 2 - r);
  forme.quadraticCurveTo(W / 2, H / 2, W / 2 - r, H / 2);
  forme.lineTo(-W / 2, H / 2);
  forme.lineTo(-W / 2, -H / 2);
  const plat = new THREE.ExtrudeGeometry(forme, { depth: 0.04, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 10 });
  plat.translate(0, 0, -0.02);
  const avant = new THREE.Mesh(plat, couverture);
  avant.position.z = D / 2;
  const arriere = new THREE.Mesh(plat, couverture);
  arriere.position.z = -D / 2;
  const dos = new THREE.Mesh(new THREE.BoxGeometry(0.06, H + 0.02, D + 0.06), couverture);
  dos.position.x = -W / 2;
  const pages = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.1, H - 0.1, D - 0.04),
    new THREE.MeshStandardMaterial({ color: "#efe4cf", roughness: 0.95, bumpMap: noiseTexture(128, 0.25) }),
  );
  pages.position.x = -0.03;
  const elastique = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, H + 0.04, D + 0.1),
    new THREE.MeshStandardMaterial({ color: "#6d1220", roughness: 0.6 }),
  );
  elastique.position.x = W / 2 - 0.42;
  const gravure = new Gravure(1536, 640, "horizontal", "#ece7de", 0.7);
  const zone = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.73), engravingMaterial(gravure, true));
  zone.position.set(-0.18, 0.15, D / 2 + 0.035);
  zone.rotation.z = 0.12;
    group.add(avant, arriere, dos, pages, elastique, zone);
  group.position.y = 1.29;
  group.rotation.x = -0.06;
  return {
    id: "carnet",
    group,
    gravure,
    yaw: -0.38,
    scale: 1,
    shadow: 3.0,
    focus: [1.3, 8.3],
    headLocal: (t) => {
      const x = -0.875 + t * 1.75;
      return new THREE.Vector3(-0.18 + x * Math.cos(0.12), 0.15 + x * Math.sin(0.12), D / 2 + 0.06);
    },
  };
}

/* ---------- Étincelles ---------- */

class Sparks {
  readonly points: THREE.Points;
  private pos: Float32Array;
  private vel: Float32Array;
  private life: Float32Array;
  private next = 0;
  constructor(private count = 90) {
    this.pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,240,1)");
    grad.addColorStop(0.3, "rgba(255,210,140,0.9)");
    grad.addColorStop(1, "rgba(255,150,60,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    const mat = new THREE.PointsMaterial({
      size: 0.09,
      map: new THREE.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.pos.fill(9999);
  }
  emit(at: THREE.Vector3, n: number) {
    for (let k = 0; k < n; k++) {
      const i = this.next++ % this.count;
      this.pos[i * 3] = at.x;
      this.pos[i * 3 + 1] = at.y;
      this.pos[i * 3 + 2] = at.z;
      this.vel[i * 3] = (Math.random() - 0.5) * 1.6;
      this.vel[i * 3 + 1] = Math.random() * 1.4 + 0.2;
      this.vel[i * 3 + 2] = Math.random() * 1.2 + 0.2;
      this.life[i] = 0.35 + Math.random() * 0.4;
    }
  }
  update(dt: number) {
    for (let i = 0; i < this.count; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      this.vel[i * 3 + 1] -= 3.2 * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      if (this.life[i] <= 0) this.pos[i * 3 + 1] = 9999;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}

/* ---------- Scène ---------- */

export function createAtelier(canvas: HTMLCanvasElement, initial: ObjetId): AtelierApi {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 2.1, 10.2);
  const target = new THREE.Vector3(0, 1.62, 0);
  camera.lookAt(target);

  const key = new THREE.DirectionalLight("#fff0dc", 2.4);
  key.position.set(4, 7, 6);
  const rim = new THREE.DirectionalLight("#f3d9b1", 2.6);
  rim.position.set(-6, 4, -5);
  scene.add(key, rim);

  // Ombre de contact douce (texture radiale), plus légère qu'une carte d'ombres
  const blobCanvas = document.createElement("canvas");
  blobCanvas.width = blobCanvas.height = 128;
  {
    const g = blobCanvas.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, "rgba(40,8,14,0.55)");
    grad.addColorStop(0.45, "rgba(40,8,14,0.22)");
    grad.addColorStop(1, "rgba(40,8,14,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
  }
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(blobCanvas), transparent: true, depthWrite: false, toneMapped: false }),
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = -0.199;
  scene.add(blob);
  const setBlob = (w: number) => gsap.to(blob.scale, { x: w, y: w * 0.42, duration: 0.8, ease: "power2.out" });

  const pivot = new THREE.Group();
  scene.add(pivot);
  const objets: Record<ObjetId, Objet> = { carnet: makeCarnet(), gourde: makeGourde(), mug: makeMug() };
  for (const o of Object.values(objets)) {
    o.group.visible = false;
    pivot.add(o.group);
  }

  const sparks = new Sparks();
  scene.add(sparks.points);

  let current = objets[initial];
  current.group.visible = true;
  target.y = current.focus[0];
  camera.position.set(0, target.y + 0.5, current.focus[1]);
  camera.lookAt(target);
  blob.scale.set(current.shadow, current.shadow * 0.42, 1);
  let yaw = current.yaw;
  let drag = 0;
  let dragging = false;
  let lastX = 0;
  let pointerX = 0;
  let active = false;
  let raf = 0;
  let clock = performance.now();
  let texte = "";
  let ecriture: EcritureId = "script";
  let engraveTween: gsap.core.Tween | null = null;

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Cadrage : l'objet tient dans l'image quelle que soit la largeur
    camera.fov = w / h < 0.9 ? 34 : 28;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    if (!dragging) return;
    drag = THREE.MathUtils.clamp(drag + (e.clientX - lastX) * 0.008, -1.1, 1.1);
    lastX = e.clientX;
  };
  const onUp = () => (dragging = false);
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);

  const tmp = new THREE.Vector3();
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    const dt = Math.min((now - clock) / 1000, 0.05);
    clock = now;
    if (!dragging) drag *= 0.985;
    const goal = current.yaw + drag + pointerX * 0.18 + Math.sin(now / 2400) * 0.06;
    yaw += (goal - yaw) * 0.06;
    pivot.rotation.y = yaw;
    target.y += (current.focus[0] - target.y) * 0.05;
    camera.position.z += (current.focus[1] - camera.position.z) * 0.05;
    camera.position.y = target.y + 0.5;
    camera.lookAt(target);
    const g = current.gravure;
    if (g.progress > 0 && g.progress < 1) {
      tmp.copy(current.headLocal(g.head()));
      current.group.localToWorld(tmp);
      sparks.emit(tmp, 2);
    }
    sparks.update(dt);
    renderer.render(scene, camera);
  };

  const fontsReady = () => {
    const css = getComputedStyle(document.documentElement);
    return Promise.all(
      ["--font-pinyon", "--font-bodoni", "--font-jost"].map((v) => document.fonts.load(`40px ${css.getPropertyValue(v)}`).catch(() => [])),
    );
  };

  const recompose = () => {
    for (const o of Object.values(objets)) o.gravure.compose(texte, ecriture);
  };

  const api: AtelierApi = {
    setObjet(id) {
      if (current.id === id) return;
      const prev = current;
      const next = objets[id];
      gsap.killTweensOf(prev.group.scale);
      gsap.killTweensOf(next.group.scale);
      current = next;
      gsap.to(prev.group.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.45, ease: "power2.in", onComplete: () => void (prev.group.visible = false) });
      const s = next.scale;
      setBlob(next.shadow);
      next.group.visible = true;
      next.group.scale.setScalar(0.001);
      yaw = next.yaw - 1.6;
      gsap.to(next.group.scale, { x: s, y: s, z: s, duration: 0.9, delay: 0.25, ease: "back.out(1.4)", onComplete: () => api.graver() });
    },
    setTexte(t, e) {
      texte = t;
      ecriture = e;
      fontsReady().then(recompose);
    },
    graver() {
      const g = current.gravure;
      engraveTween?.kill();
      for (const o of Object.values(objets)) if (o !== current) { o.gravure.progress = 1; o.gravure.draw(); }
      g.progress = 0;
      g.draw();
      engraveTween = gsap.to(g, {
        progress: 1,
        duration: 1.1 + Math.min(texte.length, 16) * 0.06,
        ease: "power1.inOut",
        onUpdate: () => g.draw(),
        onComplete: () => g.draw(),
      });
    },
    tourner(delta) {
      drag = THREE.MathUtils.clamp(drag + delta, -1.1, 1.1);
    },
    setActive(a) {
      if (a === active) return;
      active = a;
      if (a) {
        clock = performance.now();
        raf = requestAnimationFrame(loop);
      } else cancelAnimationFrame(raf);
    },
    dispose() {
      cancelAnimationFrame(raf);
      engraveTween?.kill();
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        for (const mat of mats) {
          for (const v of Object.values(mat)) if (v instanceof THREE.Texture) v.dispose();
          mat.dispose();
        }
      });
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };

  renderer.render(scene, camera);
  return api;
}
