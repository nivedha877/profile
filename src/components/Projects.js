import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/projects';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const out = (t) => 1 - (1 - t) ** 3;
const span = (p, a, b) => clamp((p - a) / (b - a));

const CARD_VS = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CARD_FS = `
  uniform sampler2D map;
  uniform vec2 cover;
  uniform float aspect, ready, radius;
  varying vec2 vUv;
  void main() {
    vec2 q = (abs(vUv - 0.5) - 0.5) * vec2(aspect, 1.0) + radius;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float px = fwidth(d);
    float a = 1.0 - smoothstep(-px, px, d);
    if (a < 0.01) discard;
    vec2 uv = vUv;
    if (!gl_FrontFacing) uv.x = 1.0 - uv.x;
    vec3 c = mix(vec3(0.075), texture2D(map, (uv - 0.5) * cover + 0.5).rgb, ready);
    float edge = smoothstep(-0.012 - px, -0.012, d);
    gl_FragColor = vec4(mix(c, vec3(1.0), edge * 0.1), a);
  }
`;

const createProjectCanvasTexture = (project) => {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 960, 600);
  grad.addColorStop(0, '#1B2238');
  grad.addColorStop(1, '#101320');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, 600);

  ctx.strokeStyle = 'rgba(141, 185, 216, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, 896, 536);

  ctx.fillStyle = '#A99AE8';
  ctx.font = '600 24px monospace';
  ctx.fillText(project.category.toUpperCase(), 64, 110);

  ctx.fillStyle = '#F4F1EA';
  ctx.font = 'bold 48px sans-serif';
  const words = project.title.split(' ');
  let line = '';
  let y = 210;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 820) {
      ctx.fillText(line, 64, y);
      line = w;
      y += 60;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 64, y);

  ctx.fillStyle = '#8DB9D8';
  ctx.font = '500 24px monospace';
  ctx.fillText(project.tech.join(' · '), 64, 500);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  return tex;
};

const Projects = () => {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const l1Ref = useRef(null);
  const l2Ref = useRef(null);
  const capRef = useRef(null);
  const glowRef = useRef(null);
  const crossRef = useRef(null);
  const ruleRef = useRef(null);
  const nameRef = useRef(null);

  const [detailProject, setDetailProject] = useState(null);

  // Use first 8 projects for the ribbon (first 6 land in the 3x2 grid)
  const ribbonProjects = PROJECTS.slice(0, 8);

  const scrollToPlayground = () => {
    setDetailProject(null);
    const el = document.getElementById('games');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDetailProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

    const scene = new THREE.Scene();
    const FOV = 35;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

    // Ribbon Path (exact Vante CatmullRomCurve3 math)
    let path;
    let PATH_L = 1;
    const SAMPLES = 1200;
    const pathP = [];
    const pathT = [];
    const PH0 = -1.5;
    const PH1 = Math.PI * 2 + 1.35;

    const buildPath = () => {
      const pts = [];
      for (let i = 0; i <= 160; i++) {
        const t = i / 160;
        const ph = mix(PH0, PH1, t);
        const cs = Math.cos(ph);
        const u = 2 * t - 1;
        const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
        const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
        pts.push(
          new THREE.Vector3(
            edge * Math.sin(ph) * depth * 0.561,
            0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
            -depth
          )
        );
      }
      path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      path.arcLengthDivisions = 1500;
      PATH_L = path.getLength();
      pathP.length = 0;
      pathT.length = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const u = i / SAMPLES;
        pathP.push(path.getPointAt(u));
        pathT.push(path.getTangentAt(u));
      }
    };

    const at = (s, opVec, otVec) => {
      const f = clamp(s / PATH_L) * SAMPLES;
      const i = Math.min(SAMPLES - 1, Math.floor(f));
      const k = f - i;
      opVec.lerpVectors(pathP[i], pathP[i + 1], k);
      otVec.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
    };

    // Cards
    const CARD_W = 2.1;
    const CARD_H = 1.32;
    const GAP = 0.03;
    const STEP = CARD_W + GAP;
    const NX = 28;
    const NY = 3;

    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');

    const cards = ribbonProjects.map((project, i) => {
      const fallbackTex = createProjectCanvasTexture(project);
      const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
      const mat = new THREE.ShaderMaterial({
        vertexShader: CARD_VS,
        fragmentShader: CARD_FS,
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          map: { value: fallbackTex },
          cover: { value: new THREE.Vector2(1, 1) },
          aspect: { value: CARD_W / CARD_H },
          ready: { value: 1 },
          radius: { value: 0.018 },
        },
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);

      if (project.image) {
        const imgSrc = project.image.startsWith('/')
          ? `${process.env.PUBLIC_URL}${project.image}`
          : project.image;
        texLoader.load(
          imgSrc,
          (loadedTex) => {
            loadedTex.colorSpace = THREE.NoColorSpace;
            loadedTex.minFilter = THREE.LinearFilter;
            loadedTex.magFilter = THREE.LinearFilter;
            loadedTex.generateMipmaps = false;
            const img = loadedTex.image;
            if (img && img.width && img.height) {
              const va = img.width / img.height;
              const ca = CARD_W / CARD_H;
              mat.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca);
            }
            mat.uniforms.map.value = loadedTex;
            fallbackTex.dispose();
          },
          undefined,
          () => {
            // Keep procedural canvas texture on error
          }
        );
      }

      return { i, project, title: project.title, geo, mat, mesh, rect: null };
    });

    // Layout & Resize
    const GZ = 8;
    let W = 1;
    let H = 1;
    let asp = 1;
    let cols = 3;
    let rows = 2;
    let tanH = 0.3153;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      W = Math.max(300, rect.width);
      H = Math.max(400, rect.height);
      asp = W / H;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(W, H, false);
      camera.aspect = asp;
      camera.fov = asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
      camera.updateProjectionMatrix();
      tanH = Math.tan((camera.fov * Math.PI) / 360);
      cols = asp < 0.9 ? 2 : 3;
      rows = asp < 0.9 ? 3 : 2;
    };

    resize();
    buildPath();
    window.addEventListener('resize', resize);

    const grid = (i) => {
      const vh = 2 * GZ * tanH;
      const vw = vh * asp;
      const gw = vw * (cols === 3 ? 0.74 : 0.88);
      const gap = gw * 0.017;
      const cw = (gw - gap * (cols - 1)) / cols;
      const ch = cw / (CARD_W / CARD_H);
      const gh = ch * rows + gap * 1.6 * (rows - 1);
      const c = i % cols;
      const r = Math.floor(i / cols);
      return {
        x: -gw / 2 + cw / 2 + c * (cw + gap),
        y: gh / 2 - ch / 2 - r * (ch + gap * 1.6),
        w: cw,
        h: ch,
        vw,
        vh,
        c,
        r,
      };
    };

    // Scroll Progress
    let target = 0;
    let p = 0;

    const readScroll = () => {
      const rect = track.getBoundingClientRect();
      const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
      target = clamp(-rect.top / maxScroll, 0, 1);
    };
    window.addEventListener('scroll', readScroll, { passive: true });
    readScroll();

    // Pose Functions
    const op = new THREE.Vector3();
    const ot = new THREE.Vector3();
    const up = new THREE.Vector3();
    const Y = new THREE.Vector3(0, 1, 0);
    const vp = new THREE.Vector3();

    const poseRibbon = (c, head) => {
      const pos = c.geo.attributes.position;
      const centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const lu = ix / NX - 0.5;
          const lv = 0.5 - iy / NY;
          at(centre + lu * CARD_W, op, ot);
          up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
          vp.copy(op).addScaledVector(up, lv * CARD_H);
          pos.setXYZ(k, vp.x, vp.y, vp.z);
        }
      }
      pos.needsUpdate = true;
    };

    const poseGrid = (c, q) => {
      const g = grid(c.i);
      const pos = c.geo.attributes.position;
      const dx = (g.c - (cols - 1) / 2) * 1.2;
      const dy = g.r < rows / 2 ? 1 : -1;
      const ox = dx * g.vw * 0.62 * (1 - q);
      const oy = dy * g.vh * (g.c === 1 ? 0.95 : 0.34) * (1 - q);
      const tilt = (1 - q) * 0.22 * (g.c - 1 || 0.5) * dy;
      const cs = Math.cos(tilt);
      const sn = Math.sin(tilt);

      for (let iy = 0; iy <= NY; iy++) {
        for (let ix = 0; ix <= NX; ix++) {
          const k = iy * (NX + 1) + ix;
          const x = (ix / NX - 0.5) * g.w;
          const y = (0.5 - iy / NY) * g.h;
          pos.setXYZ(
            k,
            g.x + ox + x * cs - y * sn,
            g.y + oy + x * sn + y * cs,
            -GZ - (1 - q) * 0.6 * Math.sin((ix / NX) * Math.PI)
          );
        }
      }
      pos.needsUpdate = true;
      c.rect = g;
    };

    const RIB_A = 0.14;
    const RIB_B = 0.63;

    const renderFrame = () => {
      const pp = p;
      const rise = 1 - out(span(pp, 0, 0.12));
      const run = mix(-50, 76, span(pp, 0, 0.58));

      if (l1Ref.current) {
        l1Ref.current.style.transform = `translate3d(${run}vw, ${rise * 34}vh, 0)`;
      }
      if (l2Ref.current) {
        l2Ref.current.style.transform = `translate3d(${-run}vw, ${rise * 34}vh, 0)`;
      }
      if (capRef.current) {
        capRef.current.style.opacity = String(1 - span(pp, 0.52, 0.57));
        capRef.current.style.transform = `translate(-50%, calc(-50% + ${rise * 34}vh))`;
      }

      const intro = 1 - span(pp, 0, 0.05);
      if (glowRef.current) glowRef.current.style.opacity = String(intro);
      if (crossRef.current) crossRef.current.style.opacity = String(intro);
      if (ruleRef.current) {
        ruleRef.current.style.transform = `scaleX(${ease(span(pp, 0.72, 0.86))})`;
      }

      const pr = span(pp, RIB_A, RIB_B);
      const head = mix(0, PATH_L + cards.length * STEP, pr);

      for (const c of cards) {
        const s = head - c.i * STEP;
        const end = PATH_L - CARD_W;
        if (s < end) {
          c.mesh.visible = s > CARD_W;
          c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else if (c.i < cols * rows) {
          const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (PATH_L + cards.length * STEP));
          const q = out(span(pp, st, st + 0.13));
          c.mesh.visible = q > 0.001;
          if (c.mesh.visible) poseGrid(c, q);
        } else {
          c.mesh.visible = false;
          c.rect = null;
        }
      }

      renderer.render(scene, camera);
    };

    // Hover & Click picking on landed 3x2 grid
    const handlePointerMove = (e) => {
      const nameEl = nameRef.current;
      if (!nameEl) return;
      const rect = stage.getBoundingClientRect();
      let hit = null;

      if (p > 0.82) {
        const nx = (e.clientX - rect.left) / W - 0.5;
        const ny = 0.5 - (e.clientY - rect.top) / H;
        for (const c of cards) {
          const g = c.rect;
          if (!g) continue;
          const x = nx * g.vw;
          const y = ny * g.vh;
          if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) {
            hit = c;
          }
        }
      }

      stage.style.cursor = hit ? 'pointer' : 'default';
      nameEl.style.opacity = hit ? '1' : '0';
      if (hit) {
        nameEl.textContent = `${hit.title} · Click to inspect`;
        nameEl.style.transform = `translate(${e.clientX - rect.left + 14}px, ${
          e.clientY - rect.top + 16
        }px)`;
      }
    };

    const handleStageClick = (e) => {
      if (p <= 0.82) return;
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / W - 0.5;
      const ny = 0.5 - (e.clientY - rect.top) / H;
      for (const c of cards) {
        const g = c.rect;
        if (!g) continue;
        const x = nx * g.vw;
        const y = ny * g.vh;
        if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) {
          setDetailProject(c.project);
          break;
        }
      }
    };

    stage.addEventListener('pointermove', handlePointerMove);
    stage.addEventListener('click', handleStageClick);

    let rafId;
    const loop = () => {
      p += (target - p) * 0.09;
      if (Math.abs(target - p) < 0.00005) p = target;
      renderFrame();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', readScroll);
      stage.removeEventListener('pointermove', handlePointerMove);
      stage.removeEventListener('click', handleStageClick);
      cards.forEach((c) => {
        c.geo.dispose();
        c.mat.dispose();
      });
      renderer.dispose();
    };
  }, [ribbonProjects]);

  return (
    <section
      id="projects"
      className="relative z-10 text-[#f4f1ea]"
      style={{
        background: 'linear-gradient(180deg, rgba(22,27,48,0.62) 0%, rgba(23,25,35,0.58) 55%, rgba(21,23,38,0.62) 100%)',
      }}
    >
      {/* Scroll Track for Sticky 3D Ribbon -> 3x2 Grid */}
      <div id="track" ref={trackRef} className="relative h-[550vh]">
        <div
          ref={stageRef}
          className="sticky top-0 h-screen overflow-hidden"
          style={{
            background: 'transparent',
          }}
        >
          {/* Opposing Headlines */}
          <h2 aria-label="Featured Projects" className="pointer-events-none">
            <div
              ref={l1Ref}
              className="absolute left-0 right-0 top-[calc(50%-0.98em)] font-normal text-[clamp(40px,6.7vw,120px)] leading-none tracking-[-0.055em] whitespace-nowrap text-center will-change-transform"
            >
              <span className="inline-block mr-[15vw]">FEATURED</span>
            </div>
            <div
              ref={l2Ref}
              className="absolute left-0 right-0 top-[calc(50%+0.03em)] font-normal text-[clamp(40px,6.7vw,120px)] leading-none tracking-[-0.055em] whitespace-nowrap text-center will-change-transform"
            >
              <span className="inline-block ml-[15vw]">PROJECTS</span>
            </div>
          </h2>

          {/* Center Caption */}
          <div
            ref={capRef}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[18em] text-center text-[clamp(10px,0.78vw,13px)] font-medium leading-[1.35] tracking-[0.04em] uppercase text-[#f4f1ea]"
          >
            Scroll to spiral through selected works &amp; live builds.
          </div>

          {/* Intro Top Glow & Crosshair */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#f4f1ea]/10 to-transparent"
          />
          <div
            ref={crossRef}
            className="pointer-events-none absolute left-8 right-8 top-[37.5%] h-px bg-[#f4f1ea]/15"
          >
            <i className="not-italic absolute left-1/2 -top-[0.62em] -ml-[0.3em] font-mono text-[13px] text-[#8d8b86] bg-[#171923] px-1">
              +
            </i>
          </div>

          {/* Mid Rule Drawn Between Grid Rows */}
          <div
            ref={ruleRef}
            className="pointer-events-none absolute left-[3.5vw] right-[3.5vw] top-1/2 h-px bg-[#f4f1ea]/15 origin-left scale-x-0"
          />

          {/* Three.js 3D Ribbon & Grid Canvas */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

          {/* Bottom Editorial Bar */}
          <div className="pointer-events-none absolute left-6 right-6 bottom-6 flex items-end justify-between text-xs text-[#8d8b86] font-mono uppercase tracking-[0.06em]">
            <span className="hidden sm:inline">Selected Works · Scroll Driven</span>
            <span>Websites / Dashboards / Apps / Games</span>
          </div>

          {/* Hover Pill */}
          <div
            ref={nameRef}
            className="pointer-events-none absolute top-0 left-0 px-3 py-1.5 bg-[#f4f1ea] text-[#0a0a0b] rounded-full text-xs font-semibold tracking-[0.04em] opacity-0 transition-opacity duration-150 whitespace-nowrap z-20"
          />
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-[70] bg-midnight/90 backdrop-blur-md flex items-center justify-center p-5 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full rounded-3xl overflow-hidden bg-[#1D2338] border border-sky/25 shadow-2xl"
            >
              {detailProject.image && (
                <div className="w-full aspect-[16/9] bg-midnight border-b border-sky/15 overflow-hidden">
                  <img
                    src={
                      detailProject.image.startsWith('/')
                        ? `${process.env.PUBLIC_URL}${detailProject.image}`
                        : detailProject.image
                    }
                    alt={`${detailProject.title} screenshot`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-sky font-semibold">
                      {detailProject.category} · {detailProject.status}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-cream mt-1">
                      {detailProject.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setDetailProject(null)}
                    className="px-3.5 py-1.5 rounded-full bg-midnight/85 border border-sky/25 text-xs text-cream/85 hover:text-white"
                  >
                    Close
                  </button>
                </div>

                <p className="text-cream/85 text-sm sm:text-base leading-relaxed mb-5">
                  {detailProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {detailProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs bg-midnight/85 border border-sky/20 text-sky"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {detailProject.liveUrl && (
                    <a
                      href={detailProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-cream text-midnight text-xs font-bold hover:bg-white transition-colors"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {detailProject.scrollTarget && (
                    <button
                      onClick={scrollToPlayground}
                      className="px-5 py-2.5 rounded-full bg-lavender text-midnight text-xs font-bold hover:bg-cream transition-colors"
                    >
                      Play in Playground
                    </button>
                  )}
                  {detailProject.githubUrl && (
                    <a
                      href={detailProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-full bg-midnight/85 border border-sky/30 text-cream text-xs font-semibold hover:border-lavender transition-colors"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
