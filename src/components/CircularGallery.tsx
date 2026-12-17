import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from 'ogl';
import { useEffect, useRef, useState } from 'react';
import { ResearchItem } from '../data/portfolioData';

type GL = Renderer['gl'];

function debounce<T extends (...args: unknown[]) => void>(func: T, wait: number) {
  let timeout: number;
  return function (this: unknown, ...args: Parameters<T>) {
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => func.apply(this, args), wait);
  };
}

function lerp(p1: number, p2: number, t: number): number {
  return p1 + (p2 - p1) * t;
}

function autoBind(instance: Record<string, unknown>): void {
  const proto = Object.getPrototypeOf(instance);
  Object.getOwnPropertyNames(proto).forEach((key) => {
    if (key !== 'constructor' && typeof instance[key] === 'function') {
      instance[key] = (instance[key] as (...args: unknown[]) => unknown).bind(instance);
    }
  });
}

function getFontSize(font: string): number {
  const match = font.match(/(\d+)px/);
  return match ? parseInt(match[1], 10) : 28;
}

/**
 * Generates a high-resolution (1024x1220) lavender research-card texture when no custom image URL is set.
 */
export function buildResearchCardTextureUrl(item: ResearchItem, index: number): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1220;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Rich silky lavender editorial gradient
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  const tints = [
    ['#FFF9FE', '#EFE3FD'],
    ['#FCF7FF', '#E5D5FA'],
    ['#FEF9FF', '#ECE0FC'],
    ['#FFF9FE', '#E8D9FB'],
  ];
  const [topC, botC] = tints[index % tints.length];
  grad.addColorStop(0, topC);
  grad.addColorStop(1, botC);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Specular corner ambient highlight
  const spec = ctx.createRadialGradient(220, 140, 20, 220, 140, 480);
  spec.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
  spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = spec;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle orbital glow orb in top-right
  const orb = ctx.createRadialGradient(820, 220, 10, 820, 220, 290);
  orb.addColorStop(0, 'rgba(200, 173, 240, 0.65)');
  orb.addColorStop(1, 'rgba(200, 173, 240, 0)');
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Delicate inner editorial border
  ctx.strokeStyle = 'rgba(23, 22, 30, 0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);

  // Top row: Number & Track
  ctx.fillStyle = 'rgba(23, 22, 30, 0.8)';
  ctx.font = '700 54px "JetBrains Mono", monospace';
  ctx.fillText(`0${index + 1}`, 82, 132);

  ctx.fillStyle = '#3B384A';
  ctx.font = '600 26px "Outfit", sans-serif';
  ctx.fillText(item.track.toUpperCase().slice(0, 42), 82, 204);

  // Divider accent
  ctx.fillStyle = '#C8ADF0';
  ctx.fillRect(82, 236, 96, 6);

  // Main Title (adapts size gracefully for full formal IEEE paper titles)
  const isLongTitle = item.title.length > 72;
  const titleFontSize = isLongTitle ? 38 : 50;
  const titleLineHeight = isLongTitle ? 48 : 62;
  ctx.fillStyle = '#17161E';
  ctx.font = `800 ${titleFontSize}px "Outfit", sans-serif`;
  const words = item.title.split(' ');
  let line = '';
  let y = 314;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > canvas.width - 164) {
      ctx.fillText(line, 82, y);
      line = word;
      y += titleLineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, 82, y);
    y += titleLineHeight;
  }

  // Metric Callout Box
  const metricY = Math.max(y + 18, 540);
  ctx.fillStyle = 'rgba(255, 249, 254, 0.86)';
  ctx.fillRect(82, metricY, canvas.width - 164, 74);
  ctx.strokeStyle = 'rgba(200, 173, 240, 0.9)';
  ctx.lineWidth = 2;
  ctx.strokeRect(82, metricY, canvas.width - 164, 74);

  ctx.fillStyle = '#17161E';
  ctx.font = '700 28px "JetBrains Mono", monospace';
  ctx.fillText(item.keyMetric, 108, metricY + 46);

  // Methodology / Summary lines bounded cleanly above the bottom bar
  ctx.fillStyle = '#23212E';
  ctx.font = '400 28px "Outfit", sans-serif';
  const summaryWords = item.methodologySummary.split(' ');
  let sLine = '';
  let sy = metricY + 124;
  const maxSy = canvas.height - 214;
  for (const w of summaryWords) {
    if (sy > maxSy) break;
    const test = sLine ? `${sLine} ${w}` : w;
    if (ctx.measureText(test).width > canvas.width - 164) {
      ctx.fillText(sLine, 82, sy);
      sLine = w;
      sy += 40;
    } else {
      sLine = test;
    }
  }
  if (sLine && sy <= maxSy) {
    ctx.fillText(sLine, 82, sy);
  }

  // Bottom bar: Methods + Interactive CTA
  ctx.strokeStyle = 'rgba(23, 22, 30, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(82, canvas.height - 178);
  ctx.lineTo(canvas.width - 82, canvas.height - 178);
  ctx.stroke();

  ctx.fillStyle = '#3B384A';
  ctx.font = '600 24px "JetBrains Mono", monospace';
  ctx.fillText(item.modelsAndMethods.slice(0, 3).join(' · '), 82, canvas.height - 126);

  ctx.fillStyle = '#17161E';
  ctx.font = '700 28px "Outfit", sans-serif';
  ctx.fillText(
    item.figureOrPaperUrl ? 'Click Card to Read Research Paper →' : 'Click Card to Inspect & Embed Paper →',
    82,
    canvas.height - 76
  );

  return canvas.toDataURL('image/png');
}

function createTextTexture(
  gl: GL,
  text: string,
  font: string = 'bold 28px Outfit, sans-serif',
  color: string = '#17161E'
): { texture: Texture; width: number; height: number } {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not get 2d context');
  const scale = 2;
  const baseSize = getFontSize(font);
  const hiResFont = font.replace(/(\d+)px/, `${baseSize * scale}px`);
  context.font = hiResFont;
  const metrics = context.measureText(text);
  const textWidth = Math.ceil(metrics.width);
  const textHeight = Math.ceil(baseSize * scale * 1.35);
  canvas.width = textWidth + 64;
  canvas.height = textHeight + 40;
  context.font = hiResFont;
  context.fillStyle = color;
  context.textBaseline = 'middle';
  context.textAlign = 'center';
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillText(text, canvas.width / 2, canvas.height / 2);
  const texture = new Texture(gl, { generateMipmaps: true });
  texture.image = canvas;
  return { texture, width: canvas.width / scale, height: canvas.height / scale };
}

interface TitleProps {
  gl: GL;
  plane: Mesh;
  renderer: Renderer;
  text: string;
  textColor?: string;
  font?: string;
}

class Title {
  gl: GL;
  plane: Mesh;
  renderer: Renderer;
  text: string;
  textColor: string;
  font: string;
  mesh!: Mesh;

  constructor({
    gl,
    plane,
    renderer,
    text,
    textColor = '#17161E',
    font = '700 28px Outfit, sans-serif',
  }: TitleProps) {
    autoBind(this as unknown as Record<string, unknown>);
    this.gl = gl;
    this.plane = plane;
    this.renderer = renderer;
    this.text = text;
    this.textColor = textColor;
    this.font = font;
    this.createMesh();
  }

  createMesh() {
    const { texture, width, height } = createTextTexture(this.gl, this.text, this.font, this.textColor);
    const geometry = new Plane(this.gl);
    const program = new Program(this.gl, {
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform sampler2D tMap;
        varying vec2 vUv;
        void main() {
          vec4 color = texture2D(tMap, vUv);
          if (color.a < 0.08) discard;
          gl_FragColor = color;
        }
      `,
      uniforms: { tMap: { value: texture } },
      transparent: true,
    });
    this.mesh = new Mesh(this.gl, { geometry, program });
    const aspect = width / height;
    const textHeightScaled = this.plane.scale.y * 0.115;
    const textWidthScaled = textHeightScaled * aspect;
    this.mesh.scale.set(textWidthScaled, textHeightScaled, 1);
    this.mesh.position.y = -this.plane.scale.y * 0.5 - textHeightScaled * 0.5 - 0.16;
    this.mesh.setParent(this.plane);
  }
}

interface ScreenSize {
  width: number;
  height: number;
}

interface Viewport {
  width: number;
  height: number;
}

interface MediaProps {
  geometry: Plane;
  gl: GL;
  image: string;
  index: number;
  length: number;
  renderer: Renderer;
  scene: Transform;
  screen: ScreenSize;
  text: string;
  viewport: Viewport;
  bend: number;
  textColor: string;
  borderRadius?: number;
  font?: string;
}

class Media {
  extra: number = 0;
  geometry: Plane;
  gl: GL;
  image: string;
  index: number;
  length: number;
  renderer: Renderer;
  scene: Transform;
  screen: ScreenSize;
  text: string;
  viewport: Viewport;
  bend: number;
  textColor: string;
  borderRadius: number;
  font?: string;
  program!: Program;
  plane!: Mesh;
  title!: Title;
  scale!: number;
  baseScaleX: number = 1;
  baseScaleY: number = 1;
  hoverFactor: number = 1;
  hoverZ: number = 0;
  floatPhase: number = 0;
  padding!: number;
  width!: number;
  widthTotal!: number;
  x!: number;
  speed: number = 0;
  isBefore: boolean = false;
  isAfter: boolean = false;

  constructor({
    geometry,
    gl,
    image,
    index,
    length,
    renderer,
    scene,
    screen,
    text,
    viewport,
    bend,
    textColor,
    borderRadius = 0,
    font,
  }: MediaProps) {
    this.geometry = geometry;
    this.gl = gl;
    this.image = image;
    this.index = index;
    this.length = length;
    this.renderer = renderer;
    this.scene = scene;
    this.screen = screen;
    this.text = text;
    this.viewport = viewport;
    this.bend = bend;
    this.textColor = textColor;
    this.borderRadius = borderRadius;
    this.font = font;
    this.floatPhase = index * 1.4;
    this.createShader();
    this.createMesh();
    this.createTitle();
    this.onResize();
  }

  createShader() {
    const texture = new Texture(this.gl, {
      generateMipmaps: true,
    });
    this.program = new Program(this.gl, {
      depthTest: true,
      depthWrite: true,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime;
        uniform float uSpeed;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          // Subtle physical paper flex proportional to angular scroll velocity
          p.z += (sin(p.x * 3.2 + uTime * 0.7) * 0.28 + cos(p.y * 2.2 + uTime * 0.7) * 0.18) * min(abs(uSpeed) * 0.65, 0.25);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        uniform float uHoverGlow;
        uniform float uDepthFocus;
        uniform vec2 uLightPos;
        varying vec2 vUv;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }

        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);

          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          float edgeSmooth = 0.0022;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);

          // Realistic moving studio specular sheen & subtle glass rim edge
          float distToLight = distance(vUv, uLightPos);
          float sheen = smoothstep(0.95, 0.0, distToLight) * (0.045 + uHoverGlow * 0.09);
          float rim = smoothstep(-0.022, -0.002, d) * (1.0 - smoothstep(-0.002, 0.003, d));
          vec3 rimHighlight = vec3(1.0, 0.985, 1.0) * rim * (0.28 + uHoverGlow * 0.35);

          // Atmospheric studio depth attenuation for distant side cards
          vec3 depthLit = mix(color.rgb * 0.91, color.rgb, uDepthFocus);
          vec3 litColor = min(depthLit + vec3(sheen) + rimHighlight, vec3(1.0));

          gl_FragColor = vec4(litColor, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [1, 1] },
        uImageSizes: { value: [1024, 1220] },
        uSpeed: { value: 0 },
        uTime: { value: 100 * Math.random() },
        uBorderRadius: { value: this.borderRadius },
        uHoverGlow: { value: 0 },
        uDepthFocus: { value: 1 },
        uLightPos: { value: [0.25, 0.8] },
      },
      transparent: true,
    });
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = this.image;
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [img.naturalWidth, img.naturalHeight];
    };
  }

  createMesh() {
    this.plane = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.program,
    });
    this.plane.setParent(this.scene);
  }

  createTitle() {
    this.title = new Title({
      gl: this.gl,
      plane: this.plane,
      renderer: this.renderer,
      text: this.text,
      textColor: this.textColor,
      font: this.font,
    });
  }

  update(
    scroll: { current: number; last: number },
    direction: 'right' | 'left',
    isHovered: boolean,
    mouseWorldX: number,
    mouseWorldY: number,
    timeSec: number
  ) {
    this.plane.position.x = this.x - scroll.current - this.extra;
    const x = this.plane.position.x;
    const H = Math.max(this.viewport.width / 2, 1);

    let arc = 0;
    let targetRotX = 0;
    let targetRotY = 0;
    let targetRotZ = 0;

    if (this.bend === 0) {
      this.plane.position.y = 0;
    } else {
      const B_abs = Math.abs(this.bend);
      const R = (H * H + B_abs * B_abs) / (2 * B_abs);
      const effectiveX = Math.min(Math.abs(x), H);
      arc = R - Math.sqrt(Math.max(R * R - effectiveX * effectiveX, 0));
      const orbitalFloat = Math.sin(timeSec * 1.25 + this.floatPhase) * 0.07;
      if (this.bend > 0) {
        this.plane.position.y = -arc * 0.85 + orbitalFloat + 0.35;
        targetRotZ = -Math.sign(x) * Math.asin(effectiveX / R) * 0.65;
      } else {
        this.plane.position.y = arc * 0.85 + orbitalFloat;
        targetRotZ = Math.sign(x) * Math.asin(effectiveX / R) * 0.65;
      }
      // Realistic 3D cylindrical yaw along the orbital curve
      targetRotY = -Math.max(-0.52, Math.min(0.52, x * 0.052));
    }

    // Distance from pointer determines exact card enlargement and 3D mouse-follow tilt
    const pointerDistX = Math.abs(x - mouseWorldX);
    const isDirectHover = isHovered && pointerDistX < this.baseScaleX * 0.62;
    const centerFocus = Math.max(0, 1 - Math.abs(x) / (this.viewport.width * 0.48));

    const targetScale = isDirectHover ? 1.14 : 0.94 + 0.07 * centerFocus;
    const targetZ = (isDirectHover ? 1.45 : -arc * 1.05) + 0.3 * centerFocus;

    this.hoverFactor = lerp(this.hoverFactor, targetScale, 0.12);
    this.hoverZ = lerp(this.hoverZ, targetZ, 0.12);

    this.plane.scale.x = this.baseScaleX * this.hoverFactor;
    this.plane.scale.y = this.baseScaleY * this.hoverFactor;
    this.plane.position.z = this.hoverZ;

    if (isDirectHover) {
      const localNormX = Math.max(-1, Math.min(1, (mouseWorldX - x) / (this.baseScaleX * 0.5)));
      const localNormY = Math.max(
        -1,
        Math.min(1, (mouseWorldY - this.plane.position.y) / (this.baseScaleY * 0.5))
      );
      targetRotY = localNormX * 0.16;
      targetRotX = -localNormY * 0.13;
      targetRotZ = 0;
      this.program.uniforms.uLightPos.value = [
        0.5 + localNormX * 0.35,
        0.5 + localNormY * 0.35,
      ];
    } else {
      this.program.uniforms.uLightPos.value = [
        lerp(this.program.uniforms.uLightPos.value[0], 0.25 - x * 0.02, 0.08),
        lerp(this.program.uniforms.uLightPos.value[1], 0.82, 0.08),
      ];
    }

    this.plane.rotation.x = lerp(this.plane.rotation.x, targetRotX, 0.12);
    this.plane.rotation.y = lerp(this.plane.rotation.y, targetRotY, 0.12);
    this.plane.rotation.z = lerp(this.plane.rotation.z, targetRotZ, 0.12);

    this.program.uniforms.uHoverGlow.value = lerp(
      this.program.uniforms.uHoverGlow.value,
      isDirectHover ? 1 : 0,
      0.1
    );
    this.program.uniforms.uDepthFocus.value = lerp(
      this.program.uniforms.uDepthFocus.value,
      isDirectHover ? 1 : 0.35 + 0.65 * centerFocus,
      0.1
    );

    this.speed = scroll.current - scroll.last;
    this.program.uniforms.uTime.value += 0.028;
    this.program.uniforms.uSpeed.value = this.speed;

    const planeOffset = this.plane.scale.x / 2;
    const viewportOffset = this.viewport.width / 2;
    this.isBefore = this.plane.position.x + planeOffset < -viewportOffset - 1.5;
    this.isAfter = this.plane.position.x - planeOffset > viewportOffset + 1.5;

    if (direction === 'right' && this.isBefore) {
      this.extra -= this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
    if (direction === 'left' && this.isAfter) {
      this.extra += this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
  }

  onResize({ screen, viewport }: { screen?: ScreenSize; viewport?: Viewport } = {}) {
    if (screen) this.screen = screen;
    if (viewport) {
      this.viewport = viewport;
      if (this.plane.program.uniforms.uViewportSizes) {
        this.plane.program.uniforms.uViewportSizes.value = [this.viewport.width, this.viewport.height];
      }
    }
    this.scale = Math.max(this.screen.height, 440) / 1180;
    this.baseScaleY = (this.viewport.height * (860 * this.scale)) / Math.max(this.screen.height, 1);
    this.baseScaleX = this.baseScaleY * 0.84;
    this.plane.scale.y = this.baseScaleY;
    this.plane.scale.x = this.baseScaleX;
    this.plane.program.uniforms.uPlaneSizes.value = [this.baseScaleX, this.baseScaleY];
    this.padding = 1.85;
    this.width = this.baseScaleX + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * this.index;
  }
}

interface AppConfig {
  items: { image: string; text: string }[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  font?: string;
  scrollSpeed?: number;
  scrollEase?: number;
  autoStepMs?: number;
  onSelectIndex?: (index: number) => void;
}

class AppCore {
  container: HTMLElement;
  scrollSpeed: number;
  autoStepMs: number;
  onSelectIndex?: (index: number) => void;
  itemCount: number;
  scroll: {
    ease: number;
    current: number;
    target: number;
    last: number;
    position?: number;
  };
  onCheckDebounce: (...args: unknown[]) => void;
  renderer!: Renderer;
  gl!: GL;
  camera!: Camera;
  scene!: Transform;
  planeGeometry!: Plane;
  medias: Media[] = [];
  mediasImages: { image: string; text: string }[] = [];
  screen!: { width: number; height: number };
  viewport!: { width: number; height: number };
  raf: number = 0;
  autoTimer: number = 0;
  isHovered: boolean = false;
  isDown: boolean = false;
  start: number = 0;
  dragDistance: number = 0;
  mouseWorldX: number = 0;
  mouseWorldY: number = 0;
  startTime: number = performance.now();

  boundOnResize!: () => void;
  boundOnWheel!: (e: Event) => void;
  boundOnTouchDown!: (e: MouseEvent | TouchEvent) => void;
  boundOnTouchMove!: (e: MouseEvent | TouchEvent) => void;
  boundOnTouchUp!: (e: MouseEvent | TouchEvent) => void;
  boundOnHoverMove!: (e: MouseEvent) => void;
  boundOnMouseEnter!: () => void;
  boundOnMouseLeave!: () => void;

  constructor(
    container: HTMLElement,
    {
      items,
      bend = 3,
      textColor = '#17161E',
      borderRadius = 0.08,
      font = 'bold 28px Outfit, sans-serif',
      scrollSpeed = 2.2,
      scrollEase = 0.055,
      autoStepMs = 3000,
      onSelectIndex,
    }: AppConfig
  ) {
    this.container = container;
    this.scrollSpeed = scrollSpeed;
    this.autoStepMs = autoStepMs;
    this.onSelectIndex = onSelectIndex;
    this.itemCount = items.length;
    this.scroll = { ease: scrollEase, current: 0, target: 0, last: 0 };
    this.onCheckDebounce = debounce(this.onCheck.bind(this), 200);
    this.createRenderer();
    this.createCamera();
    this.createScene();
    this.onResize();
    this.createGeometry();
    this.createMedias(items, bend, textColor, borderRadius, font);
    this.update();
    this.addEventListeners();
    this.startAutoOrbit();
  }

  createRenderer() {
    this.renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
    this.gl = this.renderer.gl;
    this.gl.clearColor(0, 0, 0, 0);
    this.container.appendChild(this.renderer.gl.canvas as HTMLCanvasElement);
  }

  createCamera() {
    this.camera = new Camera(this.gl);
    this.camera.fov = 45;
    this.camera.position.z = 20;
  }

  createScene() {
    this.scene = new Transform();
  }

  createGeometry() {
    this.planeGeometry = new Plane(this.gl, {
      heightSegments: 36,
      widthSegments: 72,
    });
  }

  createMedias(
    items: { image: string; text: string }[],
    bend: number,
    textColor: string,
    borderRadius: number,
    font: string
  ) {
    this.mediasImages = items.concat(items);
    this.medias = this.mediasImages.map((data, index) => {
      return new Media({
        geometry: this.planeGeometry,
        gl: this.gl,
        image: data.image,
        index,
        length: this.mediasImages.length,
        renderer: this.renderer,
        scene: this.scene,
        screen: this.screen,
        text: data.text,
        viewport: this.viewport,
        bend,
        textColor,
        borderRadius,
        font,
      });
    });
  }

  startAutoOrbit() {
    if (this.autoStepMs <= 0) return;
    this.autoTimer = window.setInterval(() => {
      if (!this.isHovered && !this.isDown && this.medias[0]) {
        this.scroll.target += this.medias[0].width;
      }
    }, this.autoStepMs);
  }

  onMouseEnter() {
    this.isHovered = true;
  }

  onMouseLeave() {
    this.isHovered = false;
  }

  onHoverMove(e: MouseEvent) {
    const rect = this.container.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const normY = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
    this.mouseWorldX = normX * (this.viewport.width / 2);
    this.mouseWorldY = normY * (this.viewport.height / 2);
  }

  onTouchDown(e: MouseEvent | TouchEvent) {
    this.isDown = true;
    this.dragDistance = 0;
    this.scroll.position = this.scroll.current;
    this.start = 'touches' in e ? e.touches[0].clientX : e.clientX;
  }

  onTouchMove(e: MouseEvent | TouchEvent) {
    if (!this.isDown) return;
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    this.dragDistance = Math.max(this.dragDistance, Math.abs(this.start - x));
    const distance = (this.start - x) * (this.scrollSpeed * 0.025);
    this.scroll.target = (this.scroll.position ?? 0) + distance;
  }

  onTouchUp(e: MouseEvent | TouchEvent) {
    if (!this.isDown) return;
    this.isDown = false;
    if (this.dragDistance < 8 && this.onSelectIndex && this.itemCount > 0 && this.medias.length > 0) {
      let clickWorldX = this.mouseWorldX;
      if ('changedTouches' in e && e.changedTouches[0]) {
        const rect = this.container.getBoundingClientRect();
        const normX =
          ((e.changedTouches[0].clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
        clickWorldX = normX * (this.viewport.width / 2);
      }
      // Pick the rendered card closest to the user's click coordinate
      let bestIdx = 0;
      let bestDist = Infinity;
      this.medias.forEach((m) => {
        const d = Math.abs(m.plane.position.x - clickWorldX);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = m.index % this.itemCount;
        }
      });
      this.onSelectIndex(bestIdx);
    }
    this.onCheck();
  }

  onWheel(e: Event) {
    const wheelEvent = e as WheelEvent;
    const delta =
      Math.abs(wheelEvent.deltaX) > Math.abs(wheelEvent.deltaY)
        ? wheelEvent.deltaX
        : wheelEvent.deltaY;
    this.scroll.target += (delta > 0 ? this.scrollSpeed : -this.scrollSpeed) * 0.18;
    this.onCheckDebounce();
  }

  onCheck() {
    if (!this.medias || !this.medias[0]) return;
    const width = this.medias[0].width;
    const itemIndex = Math.round(this.scroll.target / width);
    this.scroll.target = width * itemIndex;
  }

  onResize() {
    this.screen = {
      width: Math.max(this.container.clientWidth, 1),
      height: Math.max(this.container.clientHeight, 1),
    };
    this.renderer.setSize(this.screen.width, this.screen.height);
    this.camera.perspective({
      aspect: this.screen.width / this.screen.height,
    });
    const fov = (this.camera.fov * Math.PI) / 180;
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z;
    const width = height * this.camera.aspect;
    this.viewport = { width, height };
    if (this.medias) {
      this.medias.forEach((media) =>
        media.onResize({ screen: this.screen, viewport: this.viewport })
      );
    }
  }

  update() {
    this.scroll.current = lerp(this.scroll.current, this.scroll.target, this.scroll.ease);
    const direction = this.scroll.current > this.scroll.last ? 'right' : 'left';
    const timeSec = (performance.now() - this.startTime) * 0.001;
    if (this.medias) {
      this.medias.forEach((media) =>
        media.update(
          this.scroll,
          direction,
          this.isHovered,
          this.mouseWorldX,
          this.mouseWorldY,
          timeSec
        )
      );
    }
    this.renderer.render({ scene: this.scene, camera: this.camera });
    this.scroll.last = this.scroll.current;
    this.raf = window.requestAnimationFrame(this.update.bind(this));
  }

  addEventListeners() {
    this.boundOnResize = this.onResize.bind(this);
    this.boundOnWheel = this.onWheel.bind(this);
    this.boundOnTouchDown = this.onTouchDown.bind(this);
    this.boundOnTouchMove = this.onTouchMove.bind(this);
    this.boundOnTouchUp = this.onTouchUp.bind(this);
    this.boundOnHoverMove = this.onHoverMove.bind(this);
    this.boundOnMouseEnter = this.onMouseEnter.bind(this);
    this.boundOnMouseLeave = this.onMouseLeave.bind(this);

    window.addEventListener('resize', this.boundOnResize);
    this.container.addEventListener('wheel', this.boundOnWheel, { passive: true });
    this.container.addEventListener('mouseenter', this.boundOnMouseEnter);
    this.container.addEventListener('mouseleave', this.boundOnMouseLeave);
    this.container.addEventListener('mousemove', this.boundOnHoverMove);
    this.container.addEventListener('mousedown', this.boundOnTouchDown);
    window.addEventListener('mousemove', this.boundOnTouchMove);
    window.addEventListener('mouseup', this.boundOnTouchUp);
    this.container.addEventListener('touchstart', this.boundOnTouchDown, { passive: true });
    window.addEventListener('touchmove', this.boundOnTouchMove, { passive: true });
    window.addEventListener('touchend', this.boundOnTouchUp);
  }

  destroy() {
    window.cancelAnimationFrame(this.raf);
    window.clearInterval(this.autoTimer);
    window.removeEventListener('resize', this.boundOnResize);
    this.container.removeEventListener('wheel', this.boundOnWheel);
    this.container.removeEventListener('mouseenter', this.boundOnMouseEnter);
    this.container.removeEventListener('mouseleave', this.boundOnMouseLeave);
    this.container.removeEventListener('mousemove', this.boundOnHoverMove);
    this.container.removeEventListener('mousedown', this.boundOnTouchDown);
    window.removeEventListener('mousemove', this.boundOnTouchMove);
    window.removeEventListener('mouseup', this.boundOnTouchUp);
    this.container.removeEventListener('touchstart', this.boundOnTouchDown);
    window.removeEventListener('touchmove', this.boundOnTouchMove);
    window.removeEventListener('touchend', this.boundOnTouchUp);
    if (this.renderer && this.renderer.gl && this.renderer.gl.canvas.parentNode) {
      this.renderer.gl.canvas.parentNode.removeChild(
        this.renderer.gl.canvas as HTMLCanvasElement
      );
    }
  }
}

export interface CircularGalleryProps {
  items: { image: string; text: string }[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  font?: string;
  scrollSpeed?: number;
  scrollEase?: number;
  autoStepMs?: number;
  className?: string;
  onSelectIndex?: (index: number) => void;
}

export function CircularGallery({
  items,
  bend = 3,
  textColor = '#17161E',
  borderRadius = 0.08,
  font = 'bold 28px Outfit, sans-serif',
  scrollSpeed = 2.2,
  scrollEase = 0.055,
  autoStepMs = 3000,
  className = '',
  onSelectIndex,
}: CircularGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (!containerRef.current || items.length === 0) return;
    let app: AppCore | null = null;
    try {
      app = new AppCore(containerRef.current, {
        items,
        bend,
        textColor,
        borderRadius,
        font,
        scrollSpeed,
        scrollEase,
        autoStepMs,
        onSelectIndex,
      });
    } catch {
      setWebglFailed(true);
    }
    return () => {
      app?.destroy();
    };
  }, [items, bend, textColor, borderRadius, font, scrollSpeed, scrollEase, autoStepMs, onSelectIndex]);

  if (webglFailed) {
    return null;
  }

  return (
    <div
      className={`w-full h-full overflow-hidden cursor-grab active:cursor-grabbing ${className}`}
      ref={containerRef}
    />
  );
}

export default CircularGallery;
