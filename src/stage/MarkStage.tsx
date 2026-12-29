import { useEffect, useRef, type RefObject } from 'react';
import {
  AmbientLight,
  BoxGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShadowMaterial,
  VSMShadowMap,
  WebGLRenderer,
} from 'three';
import type { Theme } from '../theme';
import { buildMark } from './markGeometry';

const { lerp, smoothstep, damp } = MathUtils;

/** A small photo studio for the lacquer to reflect: soft boxes, and dark flags between them. */
function studio(renderer: WebGLRenderer, theme: Theme) {
  const scene = new Scene();
  const day = theme === 'light';
  scene.background = new Color(day ? 0x8a9b87 : 0x101f11);
  const box = new BoxGeometry(1, 1, 1);
  const add = (hex: number, power: number, pos: number[], size: number[]) => {
    const m = new Mesh(box, new MeshBasicMaterial({ color: new Color(hex).multiplyScalar(power), side: DoubleSide }));
    m.position.set(pos[0], pos[1], pos[2]);
    m.scale.set(size[0], size[1], size[2]);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  if (day) {
    add(0xffffff, 10, [-3, 9, 5], [10, 2.6, 0.1]);
    add(0xfff1d8, 7, [9, 3, 4], [1.3, 9, 0.1]);
    add(0xffffff, 3, [-9, 0, 3], [2, 9, 0.1]);
    add(0x0c1c0c, 1, [3, -8, 4], [16, 7, 0.1]);
    add(0x122a14, 1, [0, 0, 10], [9, 9, 0.1]);
  } else {
    add(0xffffff, 14, [-4, 9, 4], [10, 1.5, 0.1]);
    add(0xeaf6e6, 11, [9, 2, 2], [1, 10, 0.1]);
    add(0xb5d6b0, 4, [-9, -2, 3], [1.2, 9, 0.1]);
    add(0x050a05, 1, [0, -3, 10], [14, 8, 0.1]);
  }
  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene, 0.05);
  pmrem.dispose();
  box.dispose();
  return target;
}

const LOOK = {
  light: { base: 0x16391a, rough: 0.3, coat: 1, env: 0.95, sun: 0xfff1d6, power: 2.6, fill: 0.35, shade: 0x1b3a1b, shadow: 0.24 },
  dark: { base: 0xdfe6da, rough: 0.26, coat: 1, env: 0.95, sun: 0xf6fff2, power: 1.7, fill: 0.04, shade: 0x020602, shadow: 0.6 },
} as const;

interface Props {
  /** 0 is the close-up, 1 is the whole mark. Updated by the hero while scrolling. */
  progress: RefObject<number>;
  theme: Theme;
  dir: 'rtl' | 'ltr';
  calm: boolean;
  onReady: () => void;
  onFail: () => void;
}

export default function MarkStage({ progress, theme, dir, calm, onReady, onFail }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const live = useRef({ theme, dir, calm });
  live.current = { theme, dir, calm };
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    const el = host.current!;
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      onFail();
      return;
    }
    renderer.toneMapping = NeutralToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = VSMShadowMap;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.append(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(26, 1, 0.1, 60);
    camera.position.z = 10;

    const env = { light: studio(renderer, 'light'), dark: studio(renderer, 'dark') };
    const start = LOOK[live.current.theme];
    const lacquer = new MeshPhysicalMaterial({
      color: start.base,
      roughness: start.rough,
      clearcoat: start.coat,
      clearcoatRoughness: 0.12,
      envMapIntensity: start.env,
    });

    const mark = new Group();
    const parts = buildMark();
    parts.forEach((geometry) => {
      const mesh = new Mesh(geometry, lacquer);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mark.add(mesh);
    });
    scene.add(mark);

    const wall = new Mesh(new PlaneGeometry(60, 30), new ShadowMaterial({ color: start.shade, opacity: start.shadow }));
    wall.receiveShadow = true;
    scene.add(wall);

    const sun = new DirectionalLight(start.sun, start.power);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.radius = 14;
    sun.shadow.blurSamples = 25;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.02;
    const cam = sun.shadow.camera;
    cam.near = 1;
    cam.far = 40;
    scene.add(sun, sun.target);
    const fill = new AmbientLight(0xffffff, start.fill);
    scene.add(fill);

    let width = 1;
    let height = 1;
    const resize = () => {
      width = el.clientWidth || 1;
      height = el.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      wake.current();
    };

    let shown = progress.current;
    let side = live.current.dir === 'rtl' ? -1 : 1;
    let rise = live.current.calm ? 1 : 0; // the sun comes up once, when the page opens
    let shownTheme: Theme | null = null;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const tint = { base: new Color(start.base), sun: new Color(start.sun), shade: new Color(start.shade) };

    const pose = (dt: number) => {
      const now = live.current;
      const look = LOOK[now.theme];
      const ease = now.calm || shownTheme === null ? 1 : 1 - Math.exp(-5 * dt);
      if (shownTheme !== now.theme) {
        scene.environment = env[now.theme].texture;
        shownTheme = now.theme;
      }
      lacquer.color.lerp(tint.base.set(look.base), ease);
      sun.color.lerp(tint.sun.set(look.sun), ease);
      const wallMat = wall.material as ShadowMaterial;
      wallMat.color.lerp(tint.shade.set(look.shade), ease);
      lacquer.roughness = lerp(lacquer.roughness, look.rough, ease);
      lacquer.clearcoat = lerp(lacquer.clearcoat, look.coat, ease);
      lacquer.envMapIntensity = lerp(lacquer.envMapIntensity, look.env, ease);
      fill.intensity = lerp(fill.intensity, look.fill, ease);

      shown = now.calm ? progress.current : damp(shown, progress.current, 9, dt);
      rise = now.calm ? 1 : Math.min(1, rise + dt / 2.2);
      const up = 1 - (1 - rise) ** 3;
      sun.intensity = look.power * (0.25 + 0.75 * up);
      wallMat.opacity = look.shadow * up;

      side = now.dir === 'rtl' ? -1 : 1;
      pointer.sx = damp(pointer.sx, pointer.x, 4, dt);
      pointer.sy = damp(pointer.sy, pointer.y, 4, dt);

      const viewH = 2 * camera.position.z * Math.tan(MathUtils.degToRad(camera.fov / 2));
      const halfW = (viewH * camera.aspect) / 2;
      const tall = camera.aspect < 0.85;
      const k = smoothstep(shown, 0, 0.62);

      const scaleA = tall ? 1.12 : Math.min(2.35, 1.5 + camera.aspect * 0.45);
      const scaleB = tall ? 0.56 : 0.93;
      const scale = Math.exp(lerp(Math.log(scaleA), Math.log(scaleB), k));
      mark.scale.setScalar(scale);
      mark.position.set(
        side * halfW * lerp(tall ? 0 : 0.5, tall ? 0 : 0.42, k),
        lerp(tall ? -2.3 : 0.12, tall ? 0.86 : 0, k),
        0,
      );
      mark.rotation.set(
        lerp(-0.18, 0, k) + pointer.sy * 0.05,
        side * lerp(tall ? -0.4 : -0.62, -0.1, k) + pointer.sx * 0.09,
        side * lerp(0.1, 0, k),
      );
      const wallZ = lerp(-2.1, -0.62, k);
      wall.position.z = wallZ;

      // The sun crosses from low on the text side towards noon.
      const day = shown * 0.85 + (up - 1) * 0.22;
      const azimuth = side * lerp(-1.02, 0.36, day);
      const altitude = lerp(0.34, 0.92, day);
      sun.target.position.copy(mark.position);
      sun.position.set(
        mark.position.x + Math.sin(azimuth) * Math.cos(altitude) * 14,
        mark.position.y + Math.sin(altitude) * 14,
        Math.cos(azimuth) * Math.cos(altitude) * 14,
      );
      const reach = lerp(5.2, 3, k);
      if (Math.abs(cam.right - reach) > 0.01) {
        cam.left = cam.bottom = -reach;
        cam.right = cam.top = reach;
        cam.updateProjectionMatrix();
      }
      scene.environmentRotation.set(0, side * lerp(-0.7, 0.5, shown) + pointer.sx * 0.12, 0);
    };

    let frame = 0;
    let last = 0;
    let visible = true;
    const tick = (time: number) => {
      frame = 0;
      const dt = Math.min((time - last) / 1000 || 0.016, 0.05);
      last = time;
      pose(dt);
      renderer.render(scene, camera);
      if (visible && !document.hidden && !live.current.calm) frame = requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    };

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake.current();
    });
    seen.observe(el);
    const sized = new ResizeObserver(resize);
    sized.observe(el);
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.y = (e.clientY / innerHeight) * 2 - 1;
    };
    const onVisible = () => wake.current();
    addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisible);

    resize();
    pose(0);
    renderer.render(scene, camera);
    onReady();
    wake.current();

    return () => {
      cancelAnimationFrame(frame);
      wake.current = () => {};
      seen.disconnect();
      sized.disconnect();
      removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisible);
      parts.forEach((g) => g.dispose());
      wall.geometry.dispose();
      (wall.material as ShadowMaterial).dispose();
      lacquer.dispose();
      env.light.dispose();
      env.dark.dispose();
      sun.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => wake.current(), [theme, dir, calm]);

  return <div ref={host} className="stage-canvas" aria-hidden="true" />;
}
