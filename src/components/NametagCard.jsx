import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import * as THREE from 'three';
import { useInView, useReducedMotion } from 'framer-motion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-[340px] w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-center font-mono text-xs text-[var(--text-muted)] sm:h-[420px]">
          3D Physics Pass requires WebGL.
        </div>
      );
    }
    return this.props.children;
  }
}

function createFrontTexture(name) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  // Dark editorial background with subtle emerald radial glow
  ctx.fillStyle = '#0c0c0f';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const grad = ctx.createRadialGradient(384, 430, 20, 384, 430, 420);
  grad.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
  grad.addColorStop(0.6, 'rgba(16, 185, 129, 0.05)');
  grad.addColorStop(1, 'rgba(12, 12, 15, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top slot mark
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.roundRect(334, 34, 100, 18, 9);
  ctx.fill();

  // 4-point star emblem in center
  ctx.save();
  ctx.translate(384, 470);
  ctx.shadowColor = 'rgba(255, 255, 255, 0.35)';
  ctx.shadowBlur = 34;
  ctx.fillStyle = '#f4f4f5';
  ctx.beginPath();
  const outer = 135;
  const inner = 36;
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Bottom metadata
  ctx.fillStyle = 'rgba(244, 244, 245, 0.68)';
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.textBaseline = 'bottom';
  ctx.textAlign = 'left';
  ctx.fillText(name.toUpperCase(), 48, 976);
  ctx.textAlign = 'right';
  ctx.fillText('IT JUNIOR · DATA ENG', 720, 976);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createBackTexture(portraitUrl, username) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;

  const drawOverlay = () => {
    // Bottom dark gradient
    const grad = ctx.createLinearGradient(0, 760, 0, 1024);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.82)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 760, 768, 264);

    // Top slot mark
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.beginPath();
    ctx.roundRect(334, 34, 100, 18, 9);
    ctx.fill();

    // Bottom labels
    ctx.fillStyle = 'rgba(244, 244, 245, 0.88)';
    ctx.font = '500 22px "JetBrains Mono", monospace';
    ctx.textBaseline = 'bottom';
    ctx.textAlign = 'left';
    ctx.fillText(username.toUpperCase(), 48, 976);
    ctx.textAlign = 'right';
    ctx.fillText('TASIKMALAYA, ID', 720, 976);
    tex.needsUpdate = true;
  };

  // Initial background
  const bg = ctx.createRadialGradient(384, 360, 40, 384, 480, 560);
  bg.addColorStop(0, '#2c2c34');
  bg.addColorStop(1, '#141418');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 768, 1024);
  drawOverlay();

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 768, 1024);

    // Cover-crop top-aligned
    const scale = Math.max(768 / img.width, 1024 / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    const dx = (768 - w) / 2;
    ctx.save();
    ctx.filter = 'grayscale(100%) contrast(1.18)';
    ctx.drawImage(img, dx, 0, w, h);
    ctx.restore();

    drawOverlay();
  };
  img.src = portraitUrl;

  return tex;
}

function createLanyardTexture(isBack = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Sleek matte black/charcoal woven fabric matching the reference lanyard
  const baseGrad = ctx.createLinearGradient(0, 0, 0, 256);
  if (isBack) {
    baseGrad.addColorStop(0, '#0b0b0e');
    baseGrad.addColorStop(0.5, '#141418');
    baseGrad.addColorStop(1, '#0b0b0e');
  } else {
    baseGrad.addColorStop(0, '#101014');
    baseGrad.addColorStop(0.5, '#1b1b21');
    baseGrad.addColorStop(1, '#101014');
  }
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle fine polyester twill weave
  ctx.strokeStyle = isBack ? 'rgba(255, 255, 255, 0.025)' : 'rgba(255, 255, 255, 0.045)';
  ctx.lineWidth = 2;
  for (let x = -256; x < 768; x += 10) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 256, 256);
    ctx.stroke();
  }

  // Subtle darker stitched edges
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillRect(0, 246, 512, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function Band({ profile, flipSignal, onFlipStateChange }) {
  const band = useRef();
  const fixed = useRef();
  const j1 = useRef();
  const j2 = useRef();
  const j3 = useRef();
  const card = useRef();

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const quat = useMemo(() => new THREE.Quaternion(), []);
  const euler = useMemo(() => new THREE.Euler(0, 0, 0, 'YXZ'), []);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const tanVec = useMemo(() => new THREE.Vector3(), []);
  const widthVec = useMemo(() => new THREE.Vector3(), []);
  const normVec = useMemo(() => new THREE.Vector3(), []);
  const upAxis = useMemo(() => new THREE.Vector3(0, 1, 0), []);

  const SEGMENTS = 32;
  const ribbonGeo = useMemo(() => {
    // 4-sided 3D extruded strap (5 verts per ring for seamless UV wrap around edges)
    const geo = new THREE.BufferGeometry();
    const ringVerts = 5;
    const positions = new Float32Array((SEGMENTS + 1) * ringVerts * 3);
    const uvs = new Float32Array((SEGMENTS + 1) * ringVerts * 2);
    const indices = [];

    for (let i = 0; i <= SEGMENTS; i++) {
      const t = i / SEGMENTS;
      const u = t * 2.5;
      // UV v-coords: 0 (FL), 1 (FR), 1 (BR), 0 (BL), 0 (FL wrap)
      const vs = [0, 1, 1, 0, 0];
      for (let k = 0; k < ringVerts; k++) {
        const uvIdx = (i * ringVerts + k) * 2;
        uvs[uvIdx] = u;
        uvs[uvIdx + 1] = vs[k];
      }

      if (i < SEGMENTS) {
        const rowA = i * ringVerts;
        const rowB = (i + 1) * ringVerts;
        for (let k = 0; k < 4; k++) {
          const a = rowA + k;
          const b = rowA + k + 1;
          const c = rowB + k;
          const d = rowB + k + 1;
          indices.push(a, c, b, b, c, d);
        }
      }
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }, []);

  const [dragged, setDragged] = useState(false);
  const [hovered, setHovered] = useState(false);
  const pointerDownPos = useRef({ x: 0, y: 0 });
  const flippedRef = useRef(false);

  const frontTex = useMemo(() => createFrontTexture(profile.name), [profile.name]);
  const backTex = useMemo(
    () => createBackTexture(profile.portraitPath, profile.username),
    [profile.portraitPath, profile.username]
  );
  const strapTex = useMemo(() => createLanyardTexture(false), []);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
        new THREE.Vector3(),
      ]),
    []
  );

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.55]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.55]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.55]);
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 1.35, 0]]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
  }, [hovered, dragged]);

  // External keyboard flip trigger
  useEffect(() => {
    if (flipSignal === 0) return;
    flippedRef.current = !flippedRef.current;
    onFlipStateChange?.(flippedRef.current);
    card.current?.wakeUp();
  }, [flipSignal, onFlipStateChange]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      const nextX = Math.max(-2.2, Math.min(2.2, vec.x - dragged.x));
      const nextY = Math.max(-1.4, Math.min(2.4, vec.y - dragged.y));
      card.current.setNextKinematicTranslation({
        x: nextX,
        y: nextY,
        z: Math.max(-0.8, Math.min(0.8, vec.z - dragged.z)),
      });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current && band.current) {
      // Smooth rope interpolation to prevent jitter
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) {
          ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        }
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(ref.current.translation()))
        );
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (10 + clampedDistance * 40)
        );
      });

      // Point 0 = fixed top anchor, Point 3 = j3 at card clasp
      curve.points[0].copy(fixed.current.translation());
      curve.points[1].copy(j1.current.lerped);
      curve.points[2].copy(j2.current.lerped);
      curve.points[3].copy(j3.current.translation());

      // True Euler yaw of card so the 3D ribbon twists & folds realistically from top (0) to clasp (euler.y)
      ang.copy(card.current.angvel());
      const q = card.current.rotation();
      quat.set(q.x, q.y, q.z, q.w);
      euler.setFromQuaternion(quat);

      const geo = band.current.geometry;
      const pts = curve.getPoints(SEGMENTS);
      const posAttr = geo.attributes.position;
      if (!posAttr) return;

      const halfThick = 0.024;

      for (let i = 0; i <= SEGMENTS; i++) {
        const t = i / SEGMENTS;
        // Natural taper: wider at top (0.28) narrowing cleanly into the metal clasp (0.16)
        const halfWidth = 0.28 - t * 0.12;
        const pt = pts[i];
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(SEGMENTS, i + 1)];
        // Upward tangent along strap
        tanVec.subVectors(prev, next).normalize();
        if (tanVec.lengthSq() < 0.0001) tanVec.copy(upAxis);

        // Smoothstep twist so top stays flat and lower strap folds naturally into the clasp
        const smoothT = t * t * (3 - 2 * t);
        const twist = euler.y * smoothT;

        widthVec.set(1, 0, 0).applyAxisAngle(tanVec, twist).normalize();
        normVec.crossVectors(widthVec, tanVec).normalize();

        const wx = widthVec.x * halfWidth;
        const wy = widthVec.y * halfWidth;
        const wz = widthVec.z * halfWidth;
        const nx = normVec.x * halfThick;
        const ny = normVec.y * halfThick;
        const nz = normVec.z * halfThick;

        const base = i * 5;
        // 0: Front-Left, 1: Front-Right, 2: Back-Right, 3: Back-Left, 4: Front-Left wrap
        posAttr.setXYZ(base + 0, pt.x - wx + nx, pt.y - wy + ny, pt.z - wz + nz);
        posAttr.setXYZ(base + 1, pt.x + wx + nx, pt.y + wy + ny, pt.z + wz + nz);
        posAttr.setXYZ(base + 2, pt.x + wx - nx, pt.y + wy - ny, pt.z + wz - nz);
        posAttr.setXYZ(base + 3, pt.x - wx - nx, pt.y - wy - ny, pt.z - wz - nz);
        posAttr.setXYZ(base + 4, pt.x - wx + nx, pt.y - wy + ny, pt.z - wz + nz);
      }

      posAttr.needsUpdate = true;
      geo.computeVertexNormals();

      const targetY = flippedRef.current ? Math.PI : 0;
      const diffY = Math.atan2(Math.sin(targetY - euler.y), Math.cos(targetY - euler.y));
      card.current.setAngvel(
        {
          x: ang.x,
          y: ang.y * 0.88 + diffY * 1.65,
          z: ang.z,
        },
        true
      );
    }
  });

  const segmentProps = {
    type: 'dynamic',
    canSleep: true,
    colliders: false,
    angularDamping: 6.0,
    linearDamping: 5.5,
  };

  return (
    <>
      <group position={[0, 2.7, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.04, -0.35, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0.08, -0.75, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0.12, -1.15, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>

        <RigidBody
          position={[0.16, -2.15, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.98, 1.34, 0.03]} />

          <group
            scale={2.15}
            position={[0, -0.1, 0]}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onPointerDown={(e) => {
              e.stopPropagation();
              e.target.setPointerCapture(e.pointerId);
              pointerDownPos.current = { x: e.clientX, y: e.clientY };
              setDragged(
                new THREE.Vector3()
                  .copy(e.point)
                  .sub(vec.copy(card.current.translation()))
              );
            }}
            onPointerUp={(e) => {
              e.target.releasePointerCapture(e.pointerId);
              setDragged(false);
              const moved = Math.hypot(
                e.clientX - pointerDownPos.current.x,
                e.clientY - pointerDownPos.current.y
              );
              if (moved < 6) {
                flippedRef.current = !flippedRef.current;
                onFlipStateChange?.(flippedRef.current);
                card.current?.wakeUp();
              }
            }}
          >
            {/* Card Body */}
            <RoundedBox args={[0.92, 1.24, 0.028]} radius={0.04} smoothness={4}>
              <meshPhysicalMaterial
                color="#141418"
                roughness={0.35}
                metalness={0.25}
                clearcoat={0.85}
                clearcoatRoughness={0.18}
              />
            </RoundedBox>

            {/* Front Face */}
            <mesh position={[0, 0, 0.015]}>
              <planeGeometry args={[0.88, 1.2]} />
              <meshPhysicalMaterial
                map={frontTex}
                roughness={0.28}
                metalness={0.15}
                clearcoat={0.9}
                clearcoatRoughness={0.15}
              />
            </mesh>

            {/* Back Face */}
            <mesh position={[0, 0, -0.015]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[0.88, 1.2]} />
              <meshPhysicalMaterial
                map={backTex}
                roughness={0.28}
                metalness={0.15}
                clearcoat={0.9}
                clearcoatRoughness={0.15}
              />
            </mesh>

            {/* 3D Metal Clasp Assembly & Ring */}
            <RoundedBox args={[0.17, 0.045, 0.062]} radius={0.012} smoothness={3} position={[0, 0.72, 0]}>
              <meshStandardMaterial color="#71717a" metalness={0.9} roughness={0.25} />
            </RoundedBox>
            <RoundedBox args={[0.14, 0.095, 0.052]} radius={0.015} smoothness={3} position={[0, 0.665, 0]}>
              <meshStandardMaterial color="#a1a1aa" metalness={0.92} roughness={0.2} />
            </RoundedBox>
            <mesh position={[0, 0.605, 0]} rotation={[0, Math.PI / 2, 0]}>
              <torusGeometry args={[0.046, 0.011, 14, 28]} />
              <meshStandardMaterial color="#e4e4e7" metalness={0.95} roughness={0.16} />
            </mesh>
          </group>
        </RigidBody>
      </group>

      {/* Solid 3D Extruded Lanyard Strap (closed 3D cross-section with FrontSide shading) */}
      <mesh ref={band} geometry={ribbonGeo}>
        <meshStandardMaterial
          map={strapTex}
          roughness={0.78}
          metalness={0.12}
          envMapIntensity={0.42}
          side={THREE.FrontSide}
        />
      </mesh>
    </>
  );
}

export default function NametagCard({ profile }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const isNearViewport = useInView(containerRef, { margin: '250px 0px' });
  const prefersReduced = useReducedMotion();
  const [flipSignal, setFlipSignal] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const triggerFlip = () => setFlipSignal((s) => s + 1);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label="Interactive 3D Physics ID Pass. Drag to swing or press Enter to flip front and back."
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerFlip();
        }
      }}
      className="relative z-10 flex h-[390px] w-full flex-col items-center justify-end rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:h-[430px] lg:h-[470px]"
    >
      <WebGLErrorBoundary>
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
              Loading 3D Physics Pass...
            </div>
          }
        >
          <div
            className="absolute inset-x-0 -inset-y-8 sm:-inset-x-8 sm:-inset-y-16 lg:-inset-x-28 lg:-inset-y-32"
            style={{ touchAction: 'pan-y' }}
          >
            <Canvas
              frameloop={isNearViewport ? 'always' : 'never'}
              camera={{ position: [0, 0.3, isMobile ? 21.5 : 19.2], fov: 26 }}
              dpr={[1, isMobile ? 1.25 : 1.5]}
              style={{ touchAction: 'pan-y' }}
            >
              <ambientLight intensity={Math.PI * 0.65} />
              <Physics
                interpolate
                gravity={[0, -10, 0]}
                timeStep={1 / 60}
                paused={(!isInView || !isNearViewport) && !prefersReduced}
              >
                <Band
                  profile={profile}
                  flipSignal={flipSignal}
                  onFlipStateChange={setFlipped}
                />
              </Physics>
              <Environment blur={0.75}>
                <Lightformer
                  intensity={2.2}
                  color="white"
                  position={[0, -1, 5]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={3}
                  color="white"
                  position={[-1, -1, 1]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={3}
                  color="white"
                  position={[1, 1, 1]}
                  rotation={[0, 0, Math.PI / 3]}
                  scale={[100, 0.1, 1]}
                />
                <Lightformer
                  intensity={8}
                  color="white"
                  position={[-10, 0, 14]}
                  rotation={[0, Math.PI / 2, Math.PI / 3]}
                  scale={[100, 10, 1]}
                />
              </Environment>
            </Canvas>
          </div>
        </Suspense>
      </WebGLErrorBoundary>

      <div className="relative z-20 flex flex-col items-center gap-2 pb-1">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerFlip();
          }}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-1.5 font-mono text-[0.68rem] text-[var(--text)] backdrop-blur-md transition-colors hover:bg-[var(--bg-elevated)] lg:hidden"
        >
          <span>{flipped ? 'Show Front Side' : 'Flip Pass to Back'}</span>
          <span aria-hidden="true">↻</span>
        </button>
        <p className="pointer-events-none text-center font-mono text-[0.68rem] text-[var(--text-muted)] sm:text-[0.7rem]">
          {isMobile ? `Tap pass to flip · ${profile.username}` : `Drag or click pass to flip · ${profile.username}`}
        </p>
      </div>
    </div>
  );
}
