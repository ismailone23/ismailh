"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type CubeProps = {
  shuffle?: boolean;
  className?: string;
};

const BODY = 0.96; // cubie edge
const STICKER = 0.86; // sticker edge
const SURFACE = BODY / 2 + 0.006; // sticker offset from cubie centre

type FaceDef = {
  normal: [number, number, number];
  rot: [number, number, number];
  on: (x: number, y: number, z: number) => boolean;
};

const H = Math.PI / 2;
const FACES: FaceDef[] = [
  { normal: [0, 0, 1], rot: [0, 0, 0], on: (_x, _y, z) => z === 1 },
  { normal: [1, 0, 0], rot: [0, H, 0], on: (x) => x === 1 },
  { normal: [0, 0, -1], rot: [0, Math.PI, 0], on: (_x, _y, z) => z === -1 },
  { normal: [-1, 0, 0], rot: [0, -H, 0], on: (x) => x === -1 },
  { normal: [0, 1, 0], rot: [-H, 0, 0], on: (_x, y) => y === 1 },
  { normal: [0, -1, 0], rot: [H, 0, 0], on: (_x, y) => y === -1 },
];

function roundedRectShape(size: number, r: number) {
  const s = new THREE.Shape();
  const h = size / 2;
  s.moveTo(-h + r, -h);
  s.lineTo(h - r, -h);
  s.absarc(h - r, -h + r, r, -Math.PI / 2, 0, false);
  s.lineTo(h, h - r);
  s.absarc(h - r, h - r, r, 0, Math.PI / 2, false);
  s.lineTo(-h + r, h);
  s.absarc(-h + r, h - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-h, -h + r);
  s.absarc(-h + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Draw = (ctx: CanvasRenderingContext2D, n: number, r: () => number) => void;

function paint(draw: Draw, repeat: number, aniso: number) {
  const n = 256;
  const c = document.createElement("canvas");
  c.width = c.height = n;
  draw(c.getContext("2d")!, n, rng(11));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

const drawCarbon: Draw = (ctx, n) => {
  ctx.fillStyle = "#060607";
  ctx.fillRect(0, 0, n, n);
  const cell = 16;
  for (let j = 0; j < n / cell; j++)
    for (let i = 0; i < n / cell; i++) {
      const x = i * cell,
        y = j * cell;
      const horizontal = ((i + (j >> 1)) & 1) === 0;
      const g = horizontal
        ? ctx.createLinearGradient(x, 0, x + cell, 0)
        : ctx.createLinearGradient(0, y, 0, y + cell);
      g.addColorStop(0, "#1c1c1f");
      g.addColorStop(0.5, "#6c6c72");
      g.addColorStop(1, "#1c1c1f");
      ctx.fillStyle = g;
      ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
    }
};

const drawMesh: Draw = (ctx, n) => {
  ctx.fillStyle = "#4a4b50";
  ctx.fillRect(0, 0, n, n);
  const cols = 8,
    rows = 10;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const x = (i + (j % 2 ? 0.5 : 0.25)) * (n / cols);
      const y = (j + 0.5) * (n / rows);
      ctx.beginPath();
      ctx.arc(x, y, 9, 0, Math.PI * 2);
      ctx.fillStyle = "#040405";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#7a7b82";
      ctx.stroke();
    }
};

const drawSpeckle: Draw = (ctx, n, r) => {
  ctx.fillStyle = "#1d1d20";
  ctx.fillRect(0, 0, n, n);
  for (let k = 0; k < 4200; k++) {
    const v = 50 + r() * 150;
    ctx.fillStyle = `rgba(${v},${v},${v + 8},${0.4 + r() * 0.5})`;
    const sz = r() < 0.06 ? 2 : 1;
    ctx.fillRect(r() * n, r() * n, sz, sz);
  }
};

const drawBrushed: Draw = (ctx, n, r) => {
  ctx.fillStyle = "#26262a";
  ctx.fillRect(0, 0, n, n);
  for (let x = 0; x < n; x++) {
    const v = 30 + r() * 90;
    ctx.fillStyle = `rgb(${v},${v},${v + 6})`;
    ctx.fillRect(x, 0, 1, n);
  }
};

const drawMatte: Draw = (ctx, n, r) => {
  ctx.fillStyle = "#101012";
  ctx.fillRect(0, 0, n, n);
  for (let k = 0; k < 6000; k++) {
    const v = 25 + r() * 35;
    ctx.fillStyle = `rgba(${v},${v},${v},0.5)`;
    ctx.fillRect(r() * n, r() * n, 1, 1);
  }
};

function createSurfaces(maxAniso: number) {
  const textures = [
    paint(drawCarbon, 2, maxAniso),
    paint(drawMesh, 2, maxAniso),
    paint(drawSpeckle, 2, maxAniso),
    paint(drawBrushed, 2, maxAniso),
    paint(drawMatte, 2, maxAniso),
  ];
  const [carbon, mesh, speckle, brushed, matte] = textures;
  const std = (p: THREE.MeshStandardMaterialParameters) =>
    new THREE.MeshStandardMaterial({ color: 0xffffff, ...p });

  const phys = (p: THREE.MeshPhysicalMaterialParameters) =>
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, ...p });

  const materials: THREE.Material[] = [
    std({ color: "#060607", metalness: 0.3, roughness: 0.1 }),
    phys({
      map: carbon,
      bumpMap: carbon,
      bumpScale: 2,
      metalness: 0.55,
      roughness: 0.38,
      anisotropy: 0.9,
      anisotropyRotation: Math.PI / 4,
    }),
    // 2 perforated mesh
    std({
      map: mesh,
      bumpMap: mesh,
      bumpScale: 3,
      metalness: 0.9,
      roughness: 0.38,
    }),
    // 3 speckle / sparkle
    std({ map: speckle, metalness: 0.6, roughness: 0.55 }),
    // 4 brushed
    phys({
      map: brushed,
      metalness: 0.9,
      roughness: 0.35,
      anisotropy: 1,
      anisotropyRotation: 0,
    }),
    // 5 matte
    std({ map: matte, roughness: 0.9, metalness: 0.1 }),
  ];
  return {
    materials,
    dispose: () => {
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}

const SURFACE_POOL = [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 5];

function normalizeUV(geo: THREE.BufferGeometry) {
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++)
    uv.setXY(i, pos.getX(i) / STICKER + 0.5, pos.getY(i) / STICKER + 0.5);
  uv.needsUpdate = true;
}

function buildEnvironment(renderer: THREE.WebGLRenderer) {
  const env = new THREE.Scene();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const panel = (
    w: number,
    h: number,
    color: string,
    power: number,
    pos: [number, number, number],
  ) => {
    const g = new THREE.PlaneGeometry(w, h);
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(power),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(...pos);
    mesh.lookAt(0, 0, 0);
    env.add(mesh);
    geos.push(g);
    mats.push(m);
  };
  panel(9, 5, "#ffffff", 7, [-6, 7, 5]); // big softbox, upper left: the diagonal sheen
  panel(1, 12, "#bcd0ff", 8, [9, 2, -2]); // thin cool strip, back right
  panel(12, 1.2, "#ffffff", 3, [0, -7, 4]); // faint low bar
  panel(6, 6, "#ffd8c0", 1.5, [-9, -3, -4]); // warm rim

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(env, 0.02);
  pmrem.dispose();
  geos.forEach((g) => g.dispose());
  mats.forEach((m) => m.dispose());
  return target;
}

export default function Cube({
  shuffle = true,
  className = "relative max-w-2xl aspect-square w-full",
}: CubeProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const lowEnd = (navigator.hardwareConcurrency ?? 8) <= 4;
    const pixelRatio = Math.min(window.devicePixelRatio, lowEnd ? 1 : 1.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: pixelRatio < 1.5, // MSAA is wasted on denser screens
        alpha: true,
        powerPreference: "default", // don't force the discrete GPU on laptops
      });
    } catch {
      return; // no WebGL: render nothing
    }
    // the error check reads shader logs synchronously, which defeats compileAsync
    renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab;";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Interactive 3D cube");
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const envTarget = buildEnvironment(renderer);
    scene.environment = envTarget.texture;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);

    const cube = new THREE.Group();
    cube.quaternion.setFromEuler(new THREE.Euler(0.55, -0.6, 0.12));
    scene.add(cube);
    const pivot = new THREE.Group();
    cube.add(pivot);

    const bodyGeo = new RoundedBoxGeometry(BODY, BODY, BODY, 2, 0.1);
    // standard, not physical: 27 bodies use no physical-only features
    const bodyMat = new THREE.MeshStandardMaterial({
      color: "#0b0b0d",
      metalness: 0.4,
      roughness: 0.45,
    });
    const baseGeo = new THREE.ShapeGeometry(roundedRectShape(STICKER, 0.07), 4);
    normalizeUV(baseGeo);
    const surfaces = createSurfaces(
      Math.min(4, renderer.capabilities.getMaxAnisotropy()),
    );
    const pickSurface = (() => {
      const r = rng(7);
      return () => SURFACE_POOL[Math.floor(r() * SURFACE_POOL.length)];
    })();

    const cubies: THREE.Mesh[] = [];
    const axisValues = [-1, 0, 1];

    for (const x of axisValues)
      for (const y of axisValues)
        for (const z of axisValues) {
          const body = new THREE.Mesh(bodyGeo, bodyMat);
          body.position.set(x, y, z);
          cube.add(body);
          cubies.push(body);

          for (const face of FACES) {
            if (!face.on(x, y, z)) continue;
            const sticker = new THREE.Mesh(
              baseGeo,
              surfaces.materials[pickSurface()],
            );
            sticker.rotation.set(...face.rot);
            sticker.position.set(...face.normal).multiplyScalar(SURFACE);
            body.add(sticker);
          }
        }

    let dirty = true;
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.set(0, 0, 11 / Math.min(1, camera.aspect));
      camera.updateProjectionMatrix();
      dirty = true;
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    let dragging = false;
    let lastX = 0,
      lastY = 0;
    let vx = 0,
      vy = 0; // radians per frame at 60fps
    const tmpQ = new THREE.Quaternion();
    const tmpE = new THREE.Euler();
    const spin = (yaw: number, pitch: number) => {
      tmpQ.setFromEuler(tmpE.set(pitch, yaw, 0));
      cube.quaternion.premultiply(tmpQ);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      vx = vy = 0;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      vx = (e.clientX - lastX) * 0.008;
      vy = (e.clientY - lastY) * 0.008;
      lastX = e.clientX;
      lastY = e.clientY;
      spin(vx, vy);
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      canvas.style.cursor = "grab";
      if (canvas.hasPointerCapture(e.pointerId))
        canvas.releasePointerCapture(e.pointerId);
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const IDLE_SPEED = 0.22; // radians per second
    const idleAxis = new THREE.Vector3();
    let idleT = 0;

    type Move = {
      axis: "x" | "y" | "z";
      layer: number;
      dir: 1 | -1;
      t: number;
      pieces: THREE.Mesh[];
    };
    let move: Move | null = null;
    let prev = { axis: "", layer: 9 };
    let wait = 1.2;
    const TURN_TIME = 0.6;
    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const startMove = () => {
      const axes = ["x", "y", "z"] as const;
      let axis: "x" | "y" | "z";
      let layer: number;
      do {
        axis = axes[Math.floor(Math.random() * 3)];
        layer = axisValues[Math.floor(Math.random() * 3)];
      } while (axis === prev.axis && layer === prev.layer);
      prev = { axis, layer };
      const pieces = cubies.filter(
        (c) => Math.round(c.position[axis]) === layer,
      );
      pieces.forEach((p) => pivot.attach(p));
      move = { axis, layer, dir: Math.random() < 0.5 ? 1 : -1, t: 0, pieces };
    };

    const snap = (o: THREE.Object3D) => {
      o.position.set(
        Math.round(o.position.x),
        Math.round(o.position.y),
        Math.round(o.position.z),
      );
      const m = new THREE.Matrix4().makeRotationFromQuaternion(o.quaternion);
      m.fromArray(m.elements.map((v) => Math.round(v)));
      o.quaternion.setFromRotationMatrix(m);
    };

    const finishMove = (m: Move) => {
      pivot.rotation[m.axis] = (m.dir * Math.PI) / 2;
      pivot.updateMatrixWorld(true);
      m.pieces.forEach((p) => {
        cube.attach(p);
        snap(p);
      });
      pivot.rotation.set(0, 0, 0);
      move = null;
      wait = 0.25 + Math.random() * 0.5;
    };

    let raf = 0;
    let lastRender = 0;
    let ready = false;
    let disposed = false;
    let visible = true;

    // render every vsync: a fixed fps cap judders on 75/90/144Hz screens
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - lastRender) / 1000, 0.1);
      lastRender = now;

      if (!dragging) {
        // inertia after a drag
        spin(vx * dt * 60, vy * dt * 60);
        const decay = Math.pow(0.04, dt);
        vx *= decay;
        vy *= decay;

        // idle: tumble around an axis that drifts through X, Y and Z
        if (!reduced && Math.hypot(vx, vy) < 0.003) {
          idleT += dt;
          idleAxis
            .set(
              Math.sin(idleT * 0.31),
              Math.cos(idleT * 0.23 + 1),
              Math.sin(idleT * 0.17 + 2),
            )
            .normalize();
          tmpQ.setFromAxisAngle(idleAxis, IDLE_SPEED * dt);
          cube.quaternion.premultiply(tmpQ).normalize();
        }
      }

      // layer turns
      if (shuffle && !reduced) {
        if (move) {
          move.t = Math.min(1, move.t + dt / TURN_TIME);
          pivot.rotation[move.axis] = move.dir * ease(move.t) * (Math.PI / 2);
          if (move.t >= 1) finishMove(move);
        } else if (!dragging) {
          wait -= dt;
          if (wait <= 0) startMove();
        }
      }

      // Reduced motion: only draw while the user is actually moving it.
      const moving = dragging || Math.hypot(vx, vy) > 0.0005;
      if (reduced && !moving && !dirty) return;
      dirty = false;
      renderer.render(scene, camera);
    };

    const start = () => {
      if (raf || !ready || !visible) return;
      lastRender = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(mount);
    // compile shaders off the main thread before the first frame, so the page doesn't freeze
    renderer
      .compileAsync(scene, camera)
      .catch(() => {})
      .then(() => {
        if (disposed) return;
        ready = true;
        start();
      });

    return () => {
      disposed = true;
      stop();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      bodyGeo.dispose();
      bodyMat.dispose();
      baseGeo.dispose();
      surfaces.dispose();
      envTarget.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [shuffle]);

  return <div ref={mountRef} className={className} />;
}
