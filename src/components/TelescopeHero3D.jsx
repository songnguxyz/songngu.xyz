import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { IAU_CONSTELLATIONS } from "../content/constellations";
import { useLanguage } from "../hooks/useLanguage";
import { PauseIcon, PlayIcon } from "./icons";

function getDefaultPos(width) {
  return width < 1024 ? { x: 0.5, y: 0.59 } : { x: 0.72, y: 0.5 };
}

function getLensRadius(W, H) {
  if (W < 640) {
    return Math.max(104, Math.min(126, Math.min(W * 0.31, H * 0.19)));
  }
  return Math.max(124, Math.min(205, Math.min(W * 0.28, H * 0.3)));
}

const RING_STEPS = 64;
const RING_TH = Array.from({ length: RING_STEPS + 1 }, (_, i) => (i / RING_STEPS) * Math.PI * 2);
const RING_COS = RING_TH.map((th) => Math.cos(th));
const RING_SIN = RING_TH.map((th) => Math.sin(th));
const WAVE_RADII = [34, 70, 114, 166, 226];
const WAVE_COLORS = [
  "rgba(88, 215, 227, 0.85)",
  "rgba(47, 150, 202, 0.68)",
  "rgba(94, 23, 235, 0.62)",
  "rgba(167, 139, 250, 0.36)",
  "rgba(88, 215, 227, 0.18)",
];

function traceOceanRing(ctx, baseR, t, idx, amp) {
  for (let i = 0; i <= RING_STEPS; i++) {
    const th = RING_TH[i];
    const w1 = Math.sin(th * 3 - t * 1.15 + idx * 1.1) * (amp * 0.55);
    const w2 = Math.sin(th * 5 + t * 0.85 - idx * 0.7) * (amp * 0.3);
    const w3 = Math.cos(th * 8 - t * 1.6 + idx * 1.9) * (amp * 0.15);
    const r = baseR + w1 + w2 + w3;
    const x = RING_COS[i] * r;
    const y = RING_SIN[i] * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

const FALLBACK_CLOUDS = [
  { bx: 0.16, by: 0.82, rx: 0.28, ry: 0.16, speed: 0.012, back: true },
  { bx: 0.52, by: 0.78, rx: 0.34, ry: 0.18, speed: 0.009, back: true },
  { bx: 0.86, by: 0.83, rx: 0.3, ry: 0.17, speed: 0.011, back: true },
  { bx: 0.24, by: 0.94, rx: 0.32, ry: 0.16, speed: -0.016, back: false },
  { bx: 0.66, by: 0.95, rx: 0.36, ry: 0.18, speed: -0.014, back: false },
];

function drawFallbackClouds(ctx, W, H, isDark, tSec) {
  for (const cl of FALLBACK_CLOUDS) {
    const shift = ((tSec * cl.speed) % 1.4 + 1.4) % 1.4 - 0.7;
    const cx = ((cl.bx + shift + 1.4) % 1.4 - 0.2) * W;
    const cy = cl.by * H;
    const r = Math.max(W * cl.rx, H * cl.ry);
    const g = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
    if (isDark) {
      g.addColorStop(0, cl.back ? "rgba(28, 24, 68, 0.58)" : "rgba(42, 34, 92, 0.66)");
      g.addColorStop(1, "rgba(11, 10, 31, 0)");
    } else {
      g.addColorStop(0, cl.back ? "rgba(230, 238, 250, 0.72)" : "rgba(250, 252, 255, 0.82)");
      g.addColorStop(1, "rgba(243, 246, 250, 0)");
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

// 240 ngôi sao nền có chiều sâu Z tạo hiệu ứng thị sai 3D thực
const BG_STARS = Array.from({ length: 240 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898) * 43758.5453;
  const s2 = Math.sin(i * 78.233 + 1.7) * 23421.631;
  const s3 = Math.sin(i * 39.425 + 4.1) * 19843.123;
  return {
    nx: s1 - Math.floor(s1),
    ny: s2 - Math.floor(s2),
    z: 0.45 + (s3 - Math.floor(s3)) * 0.85,
    r: 0.65 + ((i * 7) % 10) * 0.13,
    phase: (i * 1.37) % 6.28,
  };
});

function createNoiseTexture() {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  // Bộ sinh giả ngẫu nhiên xác định để tạo kết cấu nhiễu lặp liền mạch 256×256
  let seed = 1337;
  const nextByte = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed >>> 24) & 255;
  };
  for (let i = 0; i < size * size; i++) {
    const idx = i * 4;
    data[idx] = nextByte();
    data[idx + 1] = nextByte();
    data[idx + 2] = 0;
    data[idx + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

const VERTEX_SHADER = `
  precision highp float;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif
  varying vec2 vUv;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uLens;
  uniform float uLensR;
  uniform float uDark;
  uniform sampler2D uNoise;

  // Lấy mẫu nhiễu C1-smooth từ DataTexture lặp 256×256 (tránh lỗi phân mảnh FP16 trên GPU di động)
  vec2 sampleNoise(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    vec2 uv = (i + f + 0.5) / 256.0;
    return texture2D(uNoise, uv).rg;
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += amp * sampleNoise(p).r;
      p = rot * p * 2.03 + vec2(3.7, 5.3);
      amp *= 0.48;
    }
    return v;
  }

  float fbmSpace(vec2 p) {
    float v = 0.0;
    float amp = 0.56;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 2; i++) {
      v += amp * sampleNoise(p).g;
      p = rot * p * 2.05 + vec2(4.1, 2.9);
      amp *= 0.44;
    }
    return v;
  }

  vec3 renderAtmosphere(vec2 uv, float t) {
    vec3 darkZenith = vec3(0.022, 0.018, 0.078);
    vec3 darkMid    = vec3(0.043, 0.039, 0.122);
    vec3 darkHoriz  = vec3(0.098, 0.082, 0.245);

    vec3 lightZenith = vec3(0.56, 0.76, 0.94);
    vec3 lightMid    = vec3(0.82, 0.90, 0.98);
    vec3 lightHoriz  = vec3(0.953, 0.965, 0.980);

    vec3 skyDark  = mix(darkHoriz, mix(darkMid, darkZenith, smoothstep(0.35, 1.0, uv.y)), smoothstep(0.0, 0.62, uv.y));
    vec3 skyLight = mix(lightHoriz, mix(lightMid, lightZenith, smoothstep(0.32, 1.0, uv.y)), smoothstep(0.0, 0.58, uv.y));
    vec3 sky = mix(skyLight, skyDark, uDark);

    // Mây khối 3D dày hơn một chút, chuẩn tỉ lệ khung hình (không tăng số lần lấy mẫu GPU)
    float aspect = uRes.x / max(uRes.y, 1.0);
    float horizonBand = 1.0 - smoothstep(0.0, 0.66, uv.y);
    vec2 cloudUv = vec2(
      (uv.x - 0.5) * aspect * (0.95 + (1.0 - uv.y) * 0.85),
      uv.y * 2.1
    );

    vec2 frontPos = cloudUv * 3.3 + vec2(-t * 0.022 + 3.2, 1.4);
    float cBack  = fbm(cloudUv * 2.0 + vec2(t * 0.014, 0.0));
    float cFront = fbm(frontPos);
    float cFrontUp = fbm(frontPos + vec2(0.0, 0.16));

    float maskBack  = smoothstep(0.30, 0.68, cBack + horizonBand * 0.42) * smoothstep(0.66, 0.14, uv.y);
    float maskFront = smoothstep(0.36, 0.72, cFront + horizonBand * 0.48) * smoothstep(0.48, 0.02, uv.y);

    // Viền sáng mượt bằng hiệu hai giá trị fbm thô (tránh đứt gãy đa giác)
    float rimEdge = smoothstep(0.0, 0.14, cFront - cFrontUp);

    vec3 darkCloudBack  = vec3(0.088, 0.078, 0.225);
    vec3 darkCloudFront = vec3(0.145, 0.125, 0.325);
    vec3 darkRimCol     = vec3(0.345, 0.843, 0.890);

    vec3 lightCloudBack  = vec3(0.90, 0.93, 0.985);
    vec3 lightCloudFront = vec3(0.992, 0.994, 1.0);
    vec3 lightRimCol     = vec3(1.0, 1.0, 1.0);

    sky = mix(sky, mix(lightCloudBack, darkCloudBack, uDark), maskBack * 0.84);
    sky = mix(sky, mix(lightCloudFront, darkCloudFront, uDark), maskFront * 0.94);
    sky += mix(lightRimCol * 0.09, darkRimCol * 0.24, uDark) * rimEdge * maskFront;

    return sky;
  }

  vec3 renderDeepSpace(vec2 uv, float t) {
    vec3 base = vec3(0.024, 0.020, 0.075);
    float neb1 = fbmSpace(uv * 3.2 + vec2(t * 0.006, 0.4));
    float neb2 = fbmSpace(uv * 5.4 - vec2(0.0, t * 0.005));
    vec3 purpleNeb = vec3(0.369, 0.090, 0.922) * smoothstep(0.42, 0.86, neb1) * 0.24;
    vec3 oceanNeb  = vec3(0.184, 0.588, 0.792) * smoothstep(0.46, 0.88, neb2) * 0.20;
    return base + purpleNeb + oceanNeb;
  }

  void main() {
    vec2 px = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
    vec2 toLens = px - uLens;
    float dist = length(toLens);
    float nr = dist / max(uLensR, 1.0);

    vec3 col = renderAtmosphere(vUv, uTime);

    if (nr < 1.02) {
      float inside = 1.0 - smoothstep(0.985, 1.005, nr);

      // Khúc xạ cầu + tán sắc R/B nhẹ bằng 1 lần lấy mẫu phụ để tối ưu GPU di động
      vec2 dir = toLens / max(uLensR, 1.0);
      float mag = 0.84 + 0.16 * nr * nr;
      vec2 warpedG = uLens + dir * mag * uLensR;
      vec2 uvG = vec2(warpedG.x / uRes.x, 1.0 - warpedG.y / uRes.y);

      vec3 spaceCol = renderDeepSpace(uvG, uTime);
      float dispShift = sampleNoise(uvG * 4.2 + vec2(0.015, 0.0)).g - sampleNoise(uvG * 4.2 - vec2(0.015, 0.0)).g;
      spaceCol.r += dispShift * 0.06;
      spaceCol.b -= dispShift * 0.06;

      float vignette = 1.0 - smoothstep(0.58, 1.0, nr) * 0.42;
      spaceCol *= vignette;

      float edgeBand = smoothstep(0.84, 0.99, nr);
      float angle = atan(dir.y, dir.x);
      float prism = 0.5 + 0.5 * sin(angle * 2.0 + uTime * 0.45);
      vec3 chroma = mix(vec3(0.345, 0.843, 0.890), vec3(0.655, 0.545, 0.980), prism);
      spaceCol += chroma * edgeBand * 0.28;

      vec2 specCenter = dir - vec2(-0.36, -0.38);
      float spec = exp(-dot(specCenter, specCenter) * 4.2) * 0.11;
      spaceCol += vec3(0.85, 0.95, 1.0) * spec;

      col = mix(col, spaceCol, inside);
    }

    float outerGlow = exp(-pow(max(nr - 1.0, 0.0) * 6.5, 2.0)) * step(0.99, nr);
    col += vec3(0.345, 0.843, 0.890) * outerGlow * mix(0.14, 0.24, uDark);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function projectStar(baseX, baseY, z, lensPxX, lensPxY, lensR, W, H, insideLens) {
  const camDx = lensPxX - W * 0.5;
  const camDy = lensPxY - H * 0.5;
  const parallaxFactor = (z - 1.0) * 0.18;
  let x = baseX - camDx * parallaxFactor;
  let y = baseY - camDy * parallaxFactor;

  if (insideLens) {
    const dx = x - lensPxX;
    const dy = y - lensPxY;
    const d = Math.hypot(dx, dy);
    if (d < lensR * 1.12) {
      const nr = Math.min(d / lensR, 1.0);
      const mag = 1.15 - 0.11 * nr * nr;
      x = lensPxX + dx * mag;
      y = lensPxY + dy * mag;
    }
  }
  return { x, y };
}

function getConstellationCoords(c, W, H, lensR, primaryCompactY = 0.62) {
  const isCompact = W < 1024;
  // Tỉ lệ chòm sao bám theo khẩu độ thấu kính để luôn lọt gọn ở cả desktop và mobile
  const ratio = c.isPrimary ? 0.52 : c.id === "canis_minor" ? 0.24 : 0.34;
  const span = lensR * 2 * ratio;
  const scale = span / 160.0;
  let minX = 999;
  let maxX = -999;
  let minY = 999;
  let maxY = -999;
  for (const s of c.stars) {
    if (s.x < minX) minX = s.x;
    if (s.x > maxX) maxX = s.x;
    if (s.y < minY) minY = s.y;
    if (s.y > maxY) maxY = s.y;
  }
  const cxLocal = (minX + maxX) * 0.5;
  const cyLocal = (minY + maxY) * 0.5;

  let nx = c.nx;
  let ny = c.ny;
  if (isCompact) {
    if (c.isPrimary) {
      nx = 0.5;
      ny = primaryCompactY;
    } else if (c.id === "canis_major") {
      nx = 0.22;
      ny = Math.min(0.88, primaryCompactY + 0.16);
    } else if (c.id === "canis_minor") {
      nx = 0.82;
      ny = Math.min(0.88, primaryCompactY + 0.16);
    }
  }

  const anchorX = nx * W;
  const anchorY = ny * H;
  const starScale = Math.max(0.72, Math.min(1.05, lensR / 195));

  return {
    anchorX,
    anchorY,
    pts: c.stars.map((s) => ({
      ...s,
      bx: anchorX + (s.x - cxLocal) * scale,
      by: anchorY + (s.y - cyLocal) * scale,
      sr: s.r * starScale,
    })),
  };
}

function TelescopeHero3D({ isDark, children, invertedOverlay = null }) {
  const { lang, t } = useLanguage();
  const stageRef = useRef(null);
  const glCanvasRef = useRef(null);
  const starCanvasRef = useRef(null);
  const hitAreaRef = useRef(null);
  const invertedOverlayRef = useRef(null);
  const hudRef = useRef(null);

  const [paused, setPaused] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [dragging, setDragging] = useState(false);
  const [hudState, setHudState] = useState({
    lockedId: "pisces",
    discoveredCount: 1,
    moved: false,
  });

  const initialPos = getDefaultPos(
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );
  const simRef = useRef({
    defaultX: initialPos.x,
    defaultY: initialPos.y,
    targetX: initialPos.x,
    targetY: initialPos.y,
    lensX: initialPos.x,
    lensY: initialPos.y,
    userMoved: false,
    discovered: new Set(["pisces"]),
    dragOffX: 0,
    dragOffY: 0,
    isDragging: false,
    isDark,
    paused,
    elapsed: 0,
  });

  const wakeRef = useRef(null);

  useEffect(() => {
    simRef.current.isDark = isDark;
    wakeRef.current?.();
  }, [isDark]);

  useEffect(() => {
    simRef.current.paused = paused;
    wakeRef.current?.();
  }, [paused]);

  // Vòng lặp Three.js + 3D Celestial Optics Canvas (tối ưu main thread & LCP)
  useEffect(() => {
    const stage = stageRef.current;
    const glCanvas = glCanvasRef.current;
    const starCanvas = starCanvasRef.current;
    if (!stage || !glCanvas || !starCanvas) return undefined;

    const ctx = starCanvas.getContext("2d");

    let disposed = false;
    let renderer = null;
    let scene = null;
    let camera = null;
    let material = null;
    let geometry = null;
    let noiseTex = null;
    let webglDisabled = false;
    let slowGlFrames = 0;

    let rafId = 0;
    let glInitTimer = 0;
    let lastNow = performance.now();
    let lastGlRenderAt = -1000;
    let prevHudKey = "";
    let prevW = 0;
    let prevH = 0;
    let prevGlDpr = 0;
    let prevDpr = 0;

    // Cache kích thước qua ResizeObserver để KHÔNG gọi getBoundingClientRect() mỗi frame
    let cachedW = Math.max(1, stage.clientWidth || window.innerWidth || 1280);
    let cachedH = Math.max(1, stage.clientHeight || 680);
    let cachedDefault = getDefaultPos(cachedW);
    let cachedLensR = getLensRadius(cachedW, cachedH);

    // Cache DOM style strings & tài nguyên 2D canvas
    let prevHitSize = "";
    let prevHitTransform = "";
    let prevClipVal = "";
    let prevGlLensKey = "";
    let cachedFallbackGrad = null;
    let cachedFallbackKey = "";
    let cachedConstKey = "";
    let cachedConstData = null;

    const isLowPowerHardware =
      typeof navigator !== "undefined" &&
      ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
        (navigator.deviceMemory && navigator.deviceMemory <= 4));

    const handleContextLost = (e) => {
      e.preventDefault();
      renderer = null;
      webglDisabled = true;
      glCanvas.style.display = "none";
      prevFallbackRefresh();
      scheduleFrame();
    };
    glCanvas.addEventListener("webglcontextlost", handleContextLost, false);

    const prevFallbackRefresh = () => {
      cachedFallbackKey = "";
      prevGlLensKey = "";
    };

    const measureLayout = () => {
      const rect = stage.getBoundingClientRect();
      const W = Math.max(1, Math.round(rect.width));
      const H = Math.max(1, Math.round(rect.height));
      cachedW = W;
      cachedH = H;

      let nextDefault = getDefaultPos(W);
      let nextLensR = getLensRadius(W, H);
      if (W < 1024) {
        const contentEl = stage.querySelector("[data-hero-content]");
        const hudEl = hudRef.current;
        if (contentEl) {
          const cRect = contentEl.getBoundingClientRect();
          const hRect = hudEl ? hudEl.getBoundingClientRect() : null;
          const safeTop = cRect.bottom - rect.top + 18;
          const safeBottom = hRect ? hRect.top - rect.top - 18 : H - 72;
          const safeSpan = Math.max(176, safeBottom - safeTop);
          const safeMidY = safeTop + safeSpan * 0.5;
          nextDefault = {
            x: 0.5,
            y: Math.max(0.45, Math.min(0.84, safeMidY / H)),
          };
          nextLensR = Math.min(nextLensR, Math.max(82, Math.floor(safeSpan * 0.42)));
        }
      }
      cachedDefault = nextDefault;
      cachedLensR = nextLensR;
    };

    const initWebGL = () => {
      if (disposed || webglDisabled || renderer) return;
      try {
        const gl =
          glCanvas.getContext("webgl2", { alpha: false, antialias: false }) ||
          glCanvas.getContext("webgl", { alpha: false, antialias: false }) ||
          glCanvas.getContext("experimental-webgl", { alpha: false, antialias: false });
        if (!gl) {
          webglDisabled = true;
          glCanvas.style.display = "none";
          return;
        }
        // Nhận diện renderer phần mềm (SwiftShader / llvmpipe trong Lighthouse hoặc máy không có GPU rời)
        // để tránh khóa main thread 20s bằng shader toàn màn hình.
        const debugExt = gl.getExtension("WEBGL_debug_renderer_info");
        const gpuName = debugExt
          ? String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || "")
          : String(gl.getParameter(gl.RENDERER) || "");
        if (/swiftshader|llvmpipe|software|mesa offscreen|subzero/i.test(gpuName)) {
          webglDisabled = true;
          glCanvas.style.display = "none";
          scheduleFrame();
          return;
        }

        renderer = new THREE.WebGLRenderer({
          canvas: glCanvas,
          context: gl,
          alpha: false,
          antialias: false,
          powerPreference: "default",
        });
        noiseTex = createNoiseTexture();
        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

        material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms: {
            uRes: { value: new THREE.Vector2(1, 1) },
            uTime: { value: 0 },
            uLens: { value: new THREE.Vector2(0, 0) },
            uLensR: { value: 180 },
            uDark: { value: simRef.current.isDark ? 1.0 : 0.0 },
            uNoise: { value: noiseTex },
          },
          depthWrite: false,
          depthTest: false,
        });

        geometry = new THREE.PlaneGeometry(2, 2);
        scene.add(new THREE.Mesh(geometry, material));
        glCanvas.style.display = "block";
        prevGlLensKey = "";
        lastGlRenderAt = -1000;
        scheduleFrame();
      } catch {
        renderer = null;
        webglDisabled = true;
        glCanvas.style.display = "none";
      }
    };

    const scheduleFrame = () => {
      if (disposed || rafId || (typeof document !== "undefined" && document.hidden)) {
        return;
      }
      lastNow = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };
    wakeRef.current = scheduleFrame;

    const renderFrame = (now) => {
      rafId = 0;
      if (disposed || (typeof document !== "undefined" && document.hidden)) {
        return;
      }

      const dt = Math.min(Math.max((now - lastNow) * 0.001, 0), 0.05);
      lastNow = now;
      const sim = simRef.current;
      if (!sim.paused) {
        sim.elapsed += dt;
      }

      const W = cachedW;
      const H = cachedH;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Bầu trời mây mềm nên hạ DPR WebGL xuống 0.65 (mobile/máy yếu) / 1.0 (desktop) để giảm 2–2.5× số pixel shader,
      // trong khi starCanvas vẫn giữ DPR đầy đủ để sao, chữ và vòng sóng luôn sắc nét.
      const glDpr = W < 768 || isLowPowerHardware ? 0.65 : Math.min(dpr, 1.0);

      if (
        starCanvas.width !== Math.round(W * dpr) ||
        starCanvas.height !== Math.round(H * dpr) ||
        dpr !== prevDpr
      ) {
        prevDpr = dpr;
        starCanvas.width = Math.round(W * dpr);
        starCanvas.height = Math.round(H * dpr);
      }
      if (renderer && (W !== prevW || H !== prevH || glDpr !== prevGlDpr)) {
        prevW = W;
        prevH = H;
        prevGlDpr = glDpr;
        renderer.setPixelRatio(glDpr);
        renderer.setSize(W, H, false);
        prevGlLensKey = "";
      }

      if (
        Math.abs(cachedDefault.x - sim.defaultX) > 0.002 ||
        Math.abs(cachedDefault.y - sim.defaultY) > 0.002
      ) {
        sim.defaultX = cachedDefault.x;
        sim.defaultY = cachedDefault.y;
        if (!sim.userMoved) {
          sim.targetX = cachedDefault.x;
          sim.targetY = cachedDefault.y;
          sim.lensX = cachedDefault.x;
          sim.lensY = cachedDefault.y;
        }
      }

      const ease = sim.paused ? 1 : 0.16;
      const dxTarget = sim.targetX - sim.lensX;
      const dyTarget = sim.targetY - sim.lensY;
      sim.lensX += dxTarget * ease;
      sim.lensY += dyTarget * ease;
      const settled = Math.hypot(sim.targetX - sim.lensX, sim.targetY - sim.lensY) < 0.0005;
      if (settled) {
        sim.lensX = sim.targetX;
        sim.lensY = sim.targetY;
      }

      const lensPxX = sim.lensX * W;
      const lensPxY = sim.lensY * H;
      const lensR = cachedLensR;

      // Chỉ cập nhật DOM style khi kích thước/vị trí thực sự thay đổi
      const hitEl = hitAreaRef.current;
      if (hitEl) {
        const sizeStr = `${lensR * 2}px`;
        if (sizeStr !== prevHitSize) {
          prevHitSize = sizeStr;
          hitEl.style.width = sizeStr;
          hitEl.style.height = sizeStr;
        }
        const trStr = `translate3d(${(lensPxX - lensR).toFixed(1)}px, ${(lensPxY - lensR).toFixed(1)}px, 0)`;
        if (trStr !== prevHitTransform) {
          prevHitTransform = trStr;
          hitEl.style.transform = trStr;
        }
      }

      // Đồng bộ vòng cắt clip-path đảo màu chữ (tương thích cả Safari WebKit & Firefox)
      const invEl = invertedOverlayRef.current;
      if (invEl) {
        const clipVal = `circle(${lensR}px at ${lensPxX.toFixed(1)}px ${lensPxY.toFixed(1)}px)`;
        if (clipVal !== prevClipVal) {
          prevClipVal = clipVal;
          invEl.style.clipPath = clipVal;
          invEl.style.webkitClipPath = clipVal;
        }
      }

      // 1) Three.js WebGL Volumetric Sky + Clouds + Optical Refraction Glass
      // Giới hạn nhịp vẽ shader ở ~30fps khi thấu kính đứng yên (mây trôi chậm nên vẫn mượt như 60fps)
      if (renderer && material && scene && camera && !webglDisabled) {
        const glLensKey = `${Math.round(lensPxX)}|${Math.round(lensPxY)}|${Math.round(lensR)}|${sim.isDark ? 1 : 0}`;
        const needGlDraw = glLensKey !== prevGlLensKey || (!sim.paused && now - lastGlRenderAt >= 32);
        if (needGlDraw) {
          prevGlLensKey = glLensKey;
          lastGlRenderAt = now;
          const glT0 = performance.now();
          material.uniforms.uRes.value.set(W * glDpr, H * glDpr);
          material.uniforms.uTime.value = sim.elapsed;
          material.uniforms.uLens.value.set(lensPxX * glDpr, lensPxY * glDpr);
          material.uniforms.uLensR.value = lensR * glDpr;
          material.uniforms.uDark.value = sim.isDark ? 1.0 : 0.0;
          renderer.render(scene, camera);
          const glCost = performance.now() - glT0;
          if (glCost > 45) {
            slowGlFrames += 1;
            if (slowGlFrames >= 3) {
              webglDisabled = true;
              glCanvas.style.display = "none";
            }
          } else {
            slowGlFrames = 0;
          }
        }
      }

      // 2) 3D Parallax Stars, Tilted Alrescha Waves, Exact IAU Constellations & Optical Bezel
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);

        const tSec = sim.elapsed;

        // Nền bầu trời + mây mềm dự phòng khi WebGL tắt hoặc chạy trên GPU phần mềm
        if (!renderer || webglDisabled) {
          const fbKey = `${H}|${sim.isDark ? 1 : 0}`;
          if (fbKey !== cachedFallbackKey || !cachedFallbackGrad) {
            cachedFallbackKey = fbKey;
            const fallback = ctx.createLinearGradient(0, 0, 0, H);
            if (sim.isDark) {
              fallback.addColorStop(0, "#060514");
              fallback.addColorStop(0.58, "#0b0a1f");
              fallback.addColorStop(1, "#191540");
            } else {
              fallback.addColorStop(0, "#9ec7eb");
              fallback.addColorStop(0.56, "#d4e6f8");
              fallback.addColorStop(1, "#f3f6fa");
            }
            cachedFallbackGrad = fallback;
          }
          ctx.fillStyle = cachedFallbackGrad;
          ctx.fillRect(0, 0, W, H);
          drawFallbackClouds(ctx, W, H, sim.isDark, tSec);
        }

        // Sao nền ngoài kính ở chế độ tối
        if (sim.isDark) {
          for (const s of BG_STARS) {
            const p = projectStar(s.nx * W, s.ny * H, s.z, lensPxX, lensPxY, lensR, W, H, false);
            if (Math.hypot(p.x - lensPxX, p.y - lensPxY) < lensR) continue;
            const tw = 0.24 + 0.22 * Math.sin(tSec * 1.4 + s.phase);
            ctx.fillStyle = `rgba(255,255,255,${tw.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, s.r * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Khẩu độ bên trong thấu kính
        ctx.save();
        ctx.beginPath();
        ctx.arc(lensPxX, lensPxY, lensR - 1, 0, Math.PI * 2);
        ctx.clip();

        if (!renderer || webglDisabled) {
          ctx.fillStyle = "#08061a";
          ctx.fillRect(lensPxX - lensR, lensPxY - lensR, lensR * 2, lensR * 2);
        }

        // Sao nền 3D có thị sai bên trong kính
        for (const s of BG_STARS) {
          const p = projectStar(s.nx * W, s.ny * H, s.z, lensPxX, lensPxY, lensR, W, H, true);
          if (Math.hypot(p.x - lensPxX, p.y - lensPxY) > lensR + 4) continue;
          const tw = 0.35 + 0.4 * Math.sin(tSec * 1.8 + s.phase);
          ctx.fillStyle = `rgba(235,244,255,${tw.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, s.r * (0.7 + s.z * 0.38), 0, Math.PI * 2);
          ctx.fill();
        }

        // Chữ thập quang học tinh tế
        ctx.strokeStyle = "rgba(88, 215, 227, 0.11)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lensPxX - lensR, lensPxY);
        ctx.lineTo(lensPxX + lensR, lensPxY);
        ctx.moveTo(lensPxX, lensPxY - lensR);
        ctx.lineTo(lensPxX, lensPxY + lensR);
        ctx.stroke();

        ctx.setLineDash([2, 6]);
        ctx.beginPath();
        ctx.arc(lensPxX, lensPxY, lensR * 0.66, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Cache toạ độ gốc 5 chòm sao IAU theo (W, H, lensR, defaultY)
        const constKey = `${W}|${H}|${lensR}|${sim.defaultY.toFixed(3)}`;
        if (constKey !== cachedConstKey || !cachedConstData) {
          cachedConstKey = constKey;
          cachedConstData = IAU_CONSTELLATIONS.map((c) => ({
            c,
            data: getConstellationCoords(c, W, H, lensR, sim.defaultY),
          }));
        }

        // Vẽ 5 chòm sao IAU + phát hiện chòm sao gần tâm kính nhất
        let nearest = null;
        let nearestDist = lensR * 0.92;
        const waveScale = lensR / 205;
        const labelPx = W < 640 ? 11 : 12;
        ctx.font = `500 ${labelPx}px "Be Vietnam Pro", ui-sans-serif, system-ui, sans-serif`;

        for (const { c, data } of cachedConstData) {
          const projected = data.pts.map((pt) => ({
            ...pt,
            ...projectStar(pt.bx, pt.by, pt.z, lensPxX, lensPxY, lensR, W, H, true),
          }));

          const dCen = Math.hypot(data.anchorX - lensPxX, data.anchorY - lensPxY);
          if (dCen < nearestDist) {
            nearestDist = dCen;
            nearest = c;
          }

          // Vòng sóng biển hữu cơ + gợn lan tỏa quanh nút Alrescha (Cách 4 — Kết hợp)
          if (c.isPrimary) {
            const alr = projected[5];
            const glowR = 125 * waveScale;
            const gAlr = ctx.createRadialGradient(alr.x, alr.y, 2, alr.x, alr.y, glowR);
            gAlr.addColorStop(0, "rgba(88, 215, 227, 0.45)");
            gAlr.addColorStop(0.45, "rgba(47, 150, 202, 0.16)");
            gAlr.addColorStop(1, "rgba(11, 10, 31, 0)");
            ctx.fillStyle = gAlr;
            ctx.beginPath();
            ctx.arc(alr.x, alr.y, glowR, 0, Math.PI * 2);
            ctx.fill();

            ctx.save();
            ctx.translate(alr.x, alr.y);
            ctx.rotate(-0.18 + (sim.lensX - sim.defaultX) * 0.15);
            ctx.scale(1.0, 0.88 + (sim.lensY - sim.defaultY) * 0.12);

            for (let idx = 0; idx < WAVE_RADII.length; idx++) {
              const r = WAVE_RADII[idx] * waveScale;
              const amp = (2.6 + idx * 1.45) * waveScale;
              ctx.beginPath();
              traceOceanRing(ctx, r, tSec, idx, amp);
              ctx.strokeStyle = WAVE_COLORS[idx];
              ctx.lineWidth = idx === 0 ? 2 : 1.45;
              ctx.stroke();

              // Vệt sáng mảnh trên 3 vòng sóng trong cùng
              if (idx < 3) {
                ctx.beginPath();
                traceOceanRing(ctx, r - 2.2 * waveScale, tSec + 0.35, idx + 2, amp * 0.7);
                ctx.strokeStyle = "rgba(210, 248, 255, 0.2)";
                ctx.lineWidth = 0.85;
                ctx.stroke();
              }
            }

            // 2 gợn sóng mảnh lan tỏa đều từ Alrescha ra mép kính
            const maxRippleR = 240 * waveScale;
            for (let i = 0; i < 2; i++) {
              const phase = (tSec * 0.16 + i * 0.5) % 1;
              const r = 16 * waveScale + Math.pow(phase, 0.86) * maxRippleR;
              const fade = Math.sin(phase * Math.PI) * 0.52;
              const amp = (2 + phase * 6) * waveScale;
              ctx.beginPath();
              traceOceanRing(ctx, r, tSec * 1.15, i * 3.1 + 5, amp);
              ctx.strokeStyle = `rgba(88, 215, 227, ${fade.toFixed(3)})`;
              ctx.lineWidth = 1.35;
              ctx.stroke();
            }

            ctx.restore();
          }

          // Đường nối chuẩn IAU
          ctx.lineCap = "round";
          for (const [a, b] of c.edges) {
            const p1 = projected[a];
            const p2 = projected[b];
            const isHi =
              c.highlightEdges &&
              c.highlightEdges.some(([u, v]) => (u === a && v === b) || (u === b && v === a));

            if (isHi) {
              ctx.strokeStyle = "rgba(167, 139, 250, 0.32)";
              ctx.lineWidth = 6.5;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
            ctx.strokeStyle = isHi
              ? "#A78BFA"
              : c.isPrimary
                ? "rgba(118, 110, 190, 0.85)"
                : "rgba(88, 180, 224, 0.72)";
            ctx.lineWidth = isHi ? 2.6 : 1.45;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }

          // Các ngôi sao (chỉ gắn tên sao cho chòm Song Ngư)
          for (const st of projected) {
            const color = st.tint || (st.kind === "alrescha" ? "#58D7E3" : "#FFFFFF");
            if (st.sr >= 3.2) {
              ctx.fillStyle = "rgba(88, 215, 227, 0.2)";
              ctx.beginPath();
              ctx.arc(st.x - 1.3, st.y, st.sr * 2.05, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = "rgba(167, 139, 250, 0.16)";
              ctx.beginPath();
              ctx.arc(st.x + 1.3, st.y, st.sr * 1.95, 0, Math.PI * 2);
              ctx.fill();
            }

            if (st.kind === "alrescha") {
              ctx.strokeStyle = "#58D7E3";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.arc(st.x, st.y, 11.5 * Math.max(0.78, waveScale), 0, Math.PI * 2);
              ctx.stroke();
              ctx.fillStyle = "#58D7E3";
              ctx.beginPath();
              ctx.arc(st.x, st.y, 5 * Math.max(0.82, waveScale), 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillStyle = color;
              ctx.beginPath();
              ctx.arc(st.x, st.y, st.sr, 0, Math.PI * 2);
              ctx.fill();
            }

            if (c.isPrimary && st.label) {
              ctx.fillStyle =
                st.kind === "alrescha" ? "#58D7E3" : "rgba(235, 233, 252, 0.92)";
              ctx.textAlign = st.kind === "alrescha" ? "center" : "left";
              const ox = st.kind === "alrescha" ? 0 : 8;
              const oy = st.kind === "alrescha" ? (W < 640 ? 20 : 24) : 4;
              ctx.fillText(st.label, st.x + ox, st.y + oy);
            }
          }
        }

        // Vệt phản quang mặt kính cong
        ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(lensPxX, lensPxY, lensR - 14, Math.PI * 1.12, Math.PI * 1.48);
        ctx.stroke();

        ctx.restore();

        // Vành thấu kính quang học
        ctx.strokeStyle = sim.isDark
          ? "rgba(88, 215, 227, 0.28)"
          : "rgba(47, 150, 202, 0.35)";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 6]);
        ctx.beginPath();
        ctx.arc(lensPxX, lensPxY, lensR + 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const bezelGrad = ctx.createLinearGradient(
          lensPxX - lensR,
          lensPxY - lensR,
          lensPxX + lensR,
          lensPxY + lensR,
        );
        bezelGrad.addColorStop(0, "rgba(88, 215, 227, 0.9)");
        bezelGrad.addColorStop(0.42, "rgba(255, 255, 255, 0.35)");
        bezelGrad.addColorStop(0.75, "rgba(94, 23, 235, 0.65)");
        bezelGrad.addColorStop(1, "rgba(88, 215, 227, 0.85)");

        ctx.strokeStyle = bezelGrad;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(lensPxX, lensPxY, lensR + 7, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(88, 215, 227, 0.72)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(lensPxX, lensPxY, lensR, 0, Math.PI * 2);
        ctx.stroke();

        // Vạch chia độ quanh vành kính
        for (let deg = 0; deg < 360; deg += 15) {
          const rad = (deg * Math.PI) / 180;
          const major = deg % 90 === 0;
          const mid = deg % 45 === 0;
          const r1 = lensR + (major ? 1 : 3);
          const r2 = lensR + (major ? 16 : mid ? 12 : 8);
          ctx.strokeStyle = major
            ? "rgba(88, 215, 227, 0.85)"
            : "rgba(88, 215, 227, 0.34)";
          ctx.lineWidth = major ? 1.6 : 1;
          ctx.beginPath();
          ctx.moveTo(lensPxX + Math.cos(rad) * r1, lensPxY + Math.sin(rad) * r1);
          ctx.lineTo(lensPxX + Math.cos(rad) * r2, lensPxY + Math.sin(rad) * r2);
          ctx.stroke();
        }

        // Cập nhật HUD chỉ khi trạng thái thực sự đổi để tránh re-render React thừa
        if (nearest) sim.discovered.add(nearest.id);
        const lockedId = nearest ? nearest.id : null;
        const moved =
          Math.hypot(sim.targetX - sim.defaultX, sim.targetY - sim.defaultY) > 0.03;
        const nextKey = `${lockedId}|${sim.discovered.size}|${moved}`;
        if (nextKey !== prevHudKey) {
          prevHudKey = nextKey;
          setHudState({
            lockedId,
            discoveredCount: sim.discovered.size,
            moved,
          });
        }
      }

      // Chỉ tiếp tục vòng lặp khi đang có chuyển động hoặc đang kéo thả
      if (!sim.paused || sim.isDragging || !settled) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        scheduleFrame();
      }
    };

    const handleResize = () => {
      measureLayout();
      scheduleFrame();
    };

    measureLayout();
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        measureLayout();
        scheduleFrame();
      });
      ro.observe(stage);
      const contentEl = stage.querySelector("[data-hero-content]");
      if (contentEl) ro.observe(contentEl);
      if (hudRef.current) ro.observe(hudRef.current);
    } else {
      window.addEventListener("resize", handleResize);
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Vẽ khung đầu tiên nhẹ bằng 2D để không chặn LCP, sau đó mới khởi tạo WebGL
    scheduleFrame();
    glInitTimer = window.setTimeout(initWebGL, 0);

    return () => {
      disposed = true;
      wakeRef.current = null;
      if (glInitTimer) window.clearTimeout(glInitTimer);
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      glCanvas.removeEventListener("webglcontextlost", handleContextLost);
      if (noiseTex) noiseTex.dispose();
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (renderer) renderer.dispose();
    };
  }, []);

  const handlePointerDown = (e) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const sim = simRef.current;
    sim.isDragging = true;
    sim.userMoved = true;
    sim.dragOffX = sim.targetX - (e.clientX - rect.left) / rect.width;
    sim.dragOffY = sim.targetY - (e.clientY - rect.top) / rect.height;
    setDragging(true);
    wakeRef.current?.();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* Một số phiên bản iOS Safari từ chối pointer capture với touch tổng hợp */
    }
  };

  const handlePointerMove = (e) => {
    const sim = simRef.current;
    if (!sim.isDragging) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width + sim.dragOffX;
    const ny = (e.clientY - rect.top) / rect.height + sim.dragOffY;
    sim.targetX = Math.max(0.08, Math.min(0.92, nx));
    sim.targetY = Math.max(0.12, Math.min(0.88, ny));
    wakeRef.current?.();
  };

  const handlePointerEnd = (e) => {
    if (!simRef.current.isDragging) return;
    simRef.current.isDragging = false;
    setDragging(false);
    wakeRef.current?.();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      /* Bỏ qua nếu pointer đã được thả */
    }
  };

  const handleKeyDown = (e) => {
    const sim = simRef.current;
    const step = e.shiftKey ? 0.08 : 0.035;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      sim.userMoved = true;
      sim.targetX = Math.max(0.08, sim.targetX - step);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      sim.userMoved = true;
      sim.targetX = Math.min(0.92, sim.targetX + step);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      sim.userMoved = true;
      sim.targetY = Math.max(0.12, sim.targetY - step);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      sim.userMoved = true;
      sim.targetY = Math.min(0.88, sim.targetY + step);
    } else if (e.key === "Home") {
      e.preventDefault();
      sim.userMoved = false;
      sim.targetX = sim.defaultX;
      sim.targetY = sim.defaultY;
    } else {
      return;
    }
    wakeRef.current?.();
  };

  const resetLens = () => {
    const sim = simRef.current;
    sim.userMoved = false;
    sim.targetX = sim.defaultX;
    sim.targetY = sim.defaultY;
    wakeRef.current?.();
  };

  const lockedConstellation = IAU_CONSTELLATIONS.find(
    (c) => c.id === hudState.lockedId,
  );
  const hudLabel = lockedConstellation
    ? lockedConstellation.name[lang]
    : t.hudSkyFallback;

  return (
    <section
      ref={stageRef}
      className={`relative overflow-hidden min-h-[680px] sm:min-h-[760px] lg:min-h-[calc(100dvh-75px)] flex items-start lg:items-center bg-(--sn-bg) ${
        dragging ? "select-none" : ""
      }`}
    >
      {/* Lớp 1: Three.js 3D Volumetric Sky + Clouds + Optical Glass Refraction */}
      <canvas
        ref={glCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block z-10 pointer-events-none"
      />

      {/* Lớp 2: 3D Parallax Star Dome + Alrescha 3D Waves + Exact IAU Constellations */}
      <canvas
        ref={starCanvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block z-20 pointer-events-none"
      />

      {/* Vùng kéo thả thấu kính di động (đồng bộ qua GPU transform) */}
      <div
        ref={hitAreaRef}
        tabIndex={0}
        role="application"
        aria-label={t.lensAriaLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onKeyDown={handleKeyDown}
        className={`absolute top-0 left-0 z-25 rounded-full touch-none focus-visible:outline-2 focus-visible:outline-sn-jade ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Nội dung Hero bên trái */}
      {children}

      {/* Lớp chữ đảo màu cắt theo hình tròn thấu kính ở chế độ sáng (aria-hidden, không chặn click) */}
      {!isDark && invertedOverlay && (
        <div
          ref={invertedOverlayRef}
          aria-hidden="true"
          className="hero-lens-inverted absolute inset-0 z-30 flex items-start lg:items-center pointer-events-none select-none"
        >
          {invertedOverlay}
        </div>
      )}

      {/* Thanh HUD tối giản (không hiện tọa độ, có nút tạm dừng chuyển động & về Song Ngư) */}
      <div
        ref={hudRef}
        className="absolute bottom-4 sm:bottom-5 right-4 sm:right-5 left-4 sm:left-auto z-30 flex flex-nowrap items-center justify-between sm:justify-end gap-2 sm:gap-2.5 pointer-events-auto"
      >
        <div
          aria-live="polite"
          className="min-w-0 min-h-[40px] flex-1 sm:flex-initial px-3 sm:px-3.5 py-2 rounded-[4px] border text-[13px] sm:text-[15px] flex items-center gap-x-2 sm:gap-x-3 backdrop-blur-md"
          style={{
            backgroundColor: "var(--sn-nav-bg)",
            borderColor: "var(--sn-nav-border)",
            color: "var(--sn-ink)",
          }}
        >
          <span className="inline-flex items-center gap-2 font-medium truncate">
            <span
              className="w-2 h-2 rounded-full bg-sn-jade shrink-0"
              aria-hidden="true"
            />
            <span className="truncate">{hudLabel}</span>
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline"
            style={{ color: "var(--sn-muted)" }}
          >
            ·
          </span>
          <span
            className="hidden sm:inline"
            style={{ color: "var(--sn-muted)" }}
          >
            {t.hudDragHint}
          </span>
          <span aria-hidden="true" style={{ color: "var(--sn-muted)" }}>
            ·
          </span>
          <span className="tabular-nums font-medium text-sn-sea shrink-0">
            {hudState.discoveredCount}/5
          </span>
        </div>

        {hudState.moved && (
          <button
            type="button"
            onClick={resetLens}
            className="shrink-0 min-h-[40px] px-3 sm:px-3.5 rounded-[4px] border text-[13px] sm:text-[15px] font-medium cursor-pointer backdrop-blur-md transition-[border-color,background-color] duration-150"
            style={{
              backgroundColor: "var(--sn-nav-bg)",
              borderColor: "#58d7e3",
              color: "var(--sn-ink)",
            }}
          >
            {t.hudReset}
          </button>
        )}

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? t.hudPlayMotion : t.hudPauseMotion}
          title={paused ? t.hudPlayMotion : t.hudPauseMotion}
          className="shrink-0 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-[4px] border cursor-pointer backdrop-blur-md transition-[border-color] duration-150"
          style={{
            backgroundColor: "var(--sn-nav-bg)",
            borderColor: "var(--sn-nav-border)",
            color: "var(--sn-ink)",
          }}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </section>
  );
}

export default TelescopeHero3D;
