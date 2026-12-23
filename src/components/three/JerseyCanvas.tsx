'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { JerseyColorway, TextileFinishPreset } from '@/data/manufacturer';

export type RenderInspectMode = 'studio' | 'clay' | 'wireframe';

interface JerseyCanvasProps {
  readonly scrollProgressRef?: React.MutableRefObject<number>;
  readonly colorway: JerseyColorway;
  readonly finish: TextileFinishPreset;
  readonly renderMode: RenderInspectMode;
  readonly autoRotate?: boolean;
  readonly resetSignal: number;
  readonly onReady?: () => void;
}

interface CustomUniforms {
  uTargetDye: { value: THREE.Color };
  uDyeStrength: { value: number };
  uSheenIntensity: { value: number };
  uRimColor: { value: THREE.Color };
}

interface ScrollKeyframe {
  readonly p: number;
  readonly rotY: number;
  readonly rotX: number;
  readonly camZ: number;
  readonly camY: number;
  readonly posX: number;
}

const KEYFRAMES: readonly ScrollKeyframe[] = [
  { p: 0.0, rotY: -0.34, rotX: 0.05, camZ: 3.12, camY: 0.03, posX: 0.0 },
  { p: 0.3, rotY: 0.02, rotX: -0.02, camZ: 2.46, camY: 0.1, posX: 0.0 },
  { p: 0.62, rotY: Math.PI * 1.04, rotX: 0.04, camZ: 2.68, camY: 0.02, posX: 0.0 },
  { p: 1.0, rotY: Math.PI * 1.92, rotX: 0.02, camZ: 2.82, camY: 0.02, posX: 0.0 },
];

function sampleKeyframes(progress: number): ScrollKeyframe {
  const clamped = Math.max(0, Math.min(1, progress));
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const a = KEYFRAMES[i];
    const b = KEYFRAMES[i + 1];
    if (!a || !b) continue;
    if (clamped >= a.p && clamped <= b.p) {
      const span = Math.max(0.0001, b.p - a.p);
      const rawT = (clamped - a.p) / span;
      // Smoothstep easing between keyframes
      const t = rawT * rawT * (3 - 2 * rawT);
      return {
        p: clamped,
        rotY: THREE.MathUtils.lerp(a.rotY, b.rotY, t),
        rotX: THREE.MathUtils.lerp(a.rotX, b.rotX, t),
        camZ: THREE.MathUtils.lerp(a.camZ, b.camZ, t),
        camY: THREE.MathUtils.lerp(a.camY, b.camY, t),
        posX: THREE.MathUtils.lerp(a.posX, b.posX, t),
      };
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1] ?? KEYFRAMES[0]!;
}

export function JerseyCanvas({
  scrollProgressRef,
  colorway,
  finish,
  renderMode,
  autoRotate = true,
  resetSignal,
  onReady,
}: JerseyCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loadPct, setLoadPct] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);

  const uniformsRef = useRef<CustomUniforms>({
    uTargetDye: { value: new THREE.Color(colorway.hex) },
    uDyeStrength: { value: colorway.id === 'heritage-crimson' ? 0.0 : 0.92 },
    uSheenIntensity: { value: finish.sheenIntensity },
    uRimColor: { value: new THREE.Color(colorway.rimHex) },
  });

  const rimLightRef = useRef<THREE.SpotLight | null>(null);
  const studioMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);
  const clayMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const wireframeMaterialRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const meshesRef = useRef<THREE.Mesh[]>([]);
  const dragOffsetRef = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });
  const autoYawRef = useRef(0);
  const autoRotateRef = useRef(autoRotate);
  const renderModeRef = useRef<RenderInspectMode>(renderMode);
  const finishRef = useRef<TextileFinishPreset>(finish);

  useEffect(() => {
    const isOriginal = colorway.id === 'heritage-crimson';
    uniformsRef.current.uTargetDye.value.set(colorway.hex);
    uniformsRef.current.uDyeStrength.value = isOriginal ? 0.0 : 1.0;
    uniformsRef.current.uRimColor.value.set(colorway.rimHex);
    if (rimLightRef.current) {
      rimLightRef.current.color.set(colorway.rimHex);
    }
    for (const mat of studioMaterialsRef.current) {
      mat.emissiveIntensity = isOriginal ? 0.06 : 0.0;
    }
  }, [colorway]);

  useEffect(() => {
    finishRef.current = finish;
    uniformsRef.current.uSheenIntensity.value = finish.sheenIntensity;
    for (const mat of studioMaterialsRef.current) {
      mat.roughness = finish.roughnessBias;
      mat.metalness = finish.metalnessBias;
      mat.needsUpdate = true;
    }
  }, [finish]);

  useEffect(() => {
    renderModeRef.current = renderMode;
    for (const mesh of meshesRef.current) {
      const original = mesh.userData['studioMaterial'] as THREE.MeshStandardMaterial | undefined;
      if (renderMode === 'clay' && clayMaterialRef.current) {
        mesh.material = clayMaterialRef.current;
      } else if (renderMode === 'wireframe' && wireframeMaterialRef.current) {
        mesh.material = wireframeMaterialRef.current;
      } else if (original) {
        mesh.material = original;
      }
    }
  }, [renderMode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    dragOffsetRef.current = { yaw: 0, pitch: 0 };
    autoYawRef.current = 0;
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('WebGL2 acceleration unavailable on this browser.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight, false);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.65;

    const camera = new THREE.PerspectiveCamera(
      36,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      50,
    );
    camera.position.set(0, 0.04, 2.9);

    // Calibrated daylight studio photography lighting
    const ambient = new THREE.AmbientLight('#FFFFFF', 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFDF8', 2.0);
    keyLight.position.set(2.4, 3.1, 3.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#E8E2D6', 1.05);
    fillLight.position.set(-2.8, 0.8, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.SpotLight(colorway.rimHex, 10, 12, Math.PI / 4, 0.7, 1.4);
    rimLight.position.set(-1.9, 2.3, -2.5);
    rimLightRef.current = rimLight;
    scene.add(rimLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    // Tailor's toile clay & cerulean blueprint mesh materials on #EAE6DE cyclorama
    const clayMat = new THREE.MeshStandardMaterial({
      color: '#DCD6CA',
      roughness: 0.84,
      metalness: 0.03,
      side: THREE.DoubleSide,
    });
    clayMaterialRef.current = clayMat;

    const wireMat = new THREE.MeshBasicMaterial({
      color: '#226192',
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    wireframeMaterialRef.current = wireMat;

    let disposed = false;
    let isVisible = true;
    let rafId = 0;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    loader.load(
      '/models/jersey.glb',
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;

        // Normalize bounding box & center at pivot origin
        const rawBox = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        rawBox.getSize(size);
        rawBox.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const scale = 1.76 / maxDim;
        root.scale.setScalar(scale);
        root.position.set(-center.x * scale, -center.y * scale - 0.04, -center.z * scale);

        const collectedMats: THREE.MeshStandardMaterial[] = [];
        const collectedMeshes: THREE.Mesh[] = [];

        root.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          const baseMat = child.material as THREE.MeshStandardMaterial;
          if (!baseMat) return;

          const mat = baseMat.clone();
          mat.side = THREE.DoubleSide;
          mat.roughness = finishRef.current.roughnessBias;
          mat.metalness = finishRef.current.metalnessBias;
          mat.emissiveIntensity = colorway.id === 'heritage-crimson' ? 0.06 : 0.0;

          const sharedUniforms = uniformsRef.current;
          mat.onBeforeCompile = (shader) => {
            shader.uniforms['uTargetDye'] = sharedUniforms.uTargetDye;
            shader.uniforms['uDyeStrength'] = sharedUniforms.uDyeStrength;
            shader.uniforms['uSheenIntensity'] = sharedUniforms.uSheenIntensity;
            shader.uniforms['uRimColor'] = sharedUniforms.uRimColor;

            shader.fragmentShader =
              `
              uniform vec3 uTargetDye;
              uniform float uDyeStrength;
              uniform float uSheenIntensity;
              uniform vec3 uRimColor;
              ` + shader.fragmentShader;

            shader.fragmentShader = shader.fragmentShader.replace(
              '#include <map_fragment>',
              `
              #include <map_fragment>
              // Normalized chroma-ratio mask re-dyes crimson cloth even in deep underarm folds
              float maxGB = max(diffuseColor.g, diffuseColor.b);
              float redRatio = (diffuseColor.r - maxGB) / max(diffuseColor.r, 0.015);
              float redMask = smoothstep(0.18, 0.42, redRatio);
              float luma = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
              float clothShade = clamp(max(diffuseColor.r, luma * 1.45) * 1.38, 0.28, 1.35);
              vec3 redyed = uTargetDye * clothShade;
              diffuseColor.rgb = mix(diffuseColor.rgb, redyed, redMask * uDyeStrength);
              `,
            );

            shader.fragmentShader = shader.fragmentShader.replace(
              '#include <dithering_fragment>',
              `
              float fresnel = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 3.0);
              gl_FragColor.rgb += uRimColor * fresnel * (0.24 * uSheenIntensity);
              #include <dithering_fragment>
              `,
            );
          };

          child.userData['studioMaterial'] = mat;
          child.material = mat;
          collectedMats.push(mat);
          collectedMeshes.push(child);
        });

        studioMaterialsRef.current = collectedMats;
        meshesRef.current = collectedMeshes;
        pivot.add(root);

        // Apply active render mode if switched before load completed
        if (renderModeRef.current === 'clay') {
          for (const m of collectedMeshes) m.material = clayMat;
        } else if (renderModeRef.current === 'wireframe') {
          for (const m of collectedMeshes) m.material = wireMat;
        }

        setLoadPct(100);
        setLoaded(true);
        onReady?.();
      },
      (evt) => {
        if (evt.total > 0) {
          setLoadPct(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
      () => {
        if (!disposed) {
          setWebglError('Unable to stream 3D jersey asset.');
        }
      },
    );

    // Interactive pointer drag (preserves vertical page scroll on touch!)
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;

    const canvas = renderer.domElement;
    canvas.style.touchAction = 'pan-y';
    canvas.style.cursor = 'grab';

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.style.cursor = 'grabbing';
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure on synthetic events
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      // On touch, only orbit when horizontal motion exceeds tiny accidental drift
      if (e.pointerType === 'touch') {
        const totalDx = Math.abs(e.clientX - startX);
        const totalDy = Math.abs(e.clientY - startY);
        if (totalDy > totalDx * 1.4 && totalDx < 12) return;
      }

      dragOffsetRef.current.yaw += dx * 0.0085;
      dragOffsetRef.current.pitch = THREE.MathUtils.clamp(
        dragOffsetRef.current.pitch + dy * 0.0045,
        -0.38,
        0.38,
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      canvas.style.cursor = 'grab';
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    visibilityObserver.observe(container);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastTime = performance.now();
    let curProgress = scrollProgressRef?.current ?? 0;
    let curRotY = KEYFRAMES[0]!.rotY;
    let curRotX = KEYFRAMES[0]!.rotX;
    let curCamZ = KEYFRAMES[0]!.camZ;
    let curCamY = KEYFRAMES[0]!.camY;

    const animate = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      if (!isVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!dragging && autoRotateRef.current && !prefersReduced) {
        autoYawRef.current += dt * 0.24;
      }

      const lambda = prefersReduced ? 20 : 7.5;
      curProgress = THREE.MathUtils.damp(
        curProgress,
        scrollProgressRef?.current ?? 0,
        lambda,
        dt,
      );
      const target = sampleKeyframes(curProgress);
      const targetYaw = target.rotY + autoYawRef.current + dragOffsetRef.current.yaw;
      const targetPitch = target.rotX + dragOffsetRef.current.pitch;

      curRotY = THREE.MathUtils.damp(curRotY, targetYaw, lambda, dt);
      curRotX = THREE.MathUtils.damp(curRotX, targetPitch, lambda, dt);
      curCamZ = THREE.MathUtils.damp(curCamZ, target.camZ, lambda, dt);
      curCamY = THREE.MathUtils.damp(curCamY, target.camY, lambda, dt);

      const floatY = prefersReduced ? 0 : Math.sin(now * 0.0013) * 0.022;
      pivot.rotation.y = curRotY;
      pivot.rotation.x = curRotX;
      pivot.position.y = floatY;

      camera.position.z = curCamZ;
      camera.position.y = curCamY;
      camera.lookAt(0, floatY * 0.3, 0);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);

      for (const mesh of meshesRef.current) {
        mesh.geometry.dispose();
      }
      for (const mat of studioMaterialsRef.current) {
        mat.map?.dispose();
        mat.normalMap?.dispose();
        mat.roughnessMap?.dispose();
        mat.emissiveMap?.dispose();
        mat.dispose();
      }
      clayMat.dispose();
      wireMat.dispose();
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (webglError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center border hairline-light bg-sand/70 p-8 text-center">
        <p className="font-display text-2xl text-ink">Garment Sample Preview</p>
        <p className="mt-2 max-w-sm text-xs text-ash">{webglError}</p>
        <img
          src="/images/ng-sportswear.jpg"
          alt="Sublimated athletic jersey garment showcase"
          className="mt-6 h-56 w-auto object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" aria-label="Interactive 3D Jersey Model" />
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bone/85 p-8 backdrop-blur-xs">
          <div className="skeleton-shimmer h-56 w-44 rounded-2xl border hairline-light" />
          <div className="flex items-center gap-3">
            <div className="skeleton-shimmer h-2.5 w-24 rounded-full" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cerulean">
              {loadPct}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
