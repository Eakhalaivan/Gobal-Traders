import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PRELOADED_PALETTE = [
  "#1E3A8A",
  "#991B1B",
  "#0F766E",
  "#334155",
  "#B45309",
  "#1D4ED8",
  "#475569",
];

// Coordinates in vessel-local space where the 3 live FCL containers land & lock
const VESSEL_FCL_SLOTS = [
  { pos: [0, 0.8, 0.85], color: "#D6A84F" },
  { pos: [0.46, 0.8, 0.85], color: "#2563EB" },
  { pos: [-0.46, 0.8, 0.85], color: "#0D9488" },
];

function createContainerCorrugationTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#b8b8b8";
  ctx.fillRect(0, 0, 256, 128);

  // Vertical corrugated steel ribs
  for (let x = 12; x < 244; x += 10) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, 8, 5, 112);
    ctx.fillStyle = "#525252";
    ctx.fillRect(x + 5, 8, 3, 112);
  }

  // Top/bottom structural rails & corner castings
  ctx.fillStyle = "#e5e5e5";
  ctx.fillRect(0, 0, 256, 8);
  ctx.fillRect(0, 120, 256, 8);
  ctx.fillStyle = "#3a3a3a";
  ctx.fillRect(0, 0, 12, 12);
  ctx.fillRect(244, 0, 12, 12);
  ctx.fillRect(0, 116, 12, 12);
  ctx.fillRect(244, 116, 12, 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

function createDeckPlateTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#1f293b";
  ctx.fillRect(0, 0, 256, 512);

  // Subtle steel plate grid
  ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  for (let x = 0; x < 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  // Safety walkway lines along port & starboard gunwales
  ctx.fillStyle = "rgba(214, 168, 79, 0.55)";
  ctx.fillRect(14, 24, 5, 464);
  ctx.fillRect(237, 24, 5, 464);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createCabinWindowsTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f1f5f9";
  ctx.fillRect(0, 0, 256, 128);

  // 4 horizontal deck window rows
  const rows = [18, 46, 74, 102];
  rows.forEach((ry) => {
    for (let x = 16; x < 240; x += 22) {
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(x, ry, 13, 10);
      ctx.fillStyle = "rgba(125, 211, 252, 0.35)";
      ctx.fillRect(x + 1, ry + 1, 11, 3);
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createVesselHullGeometries() {
  const buildLayer = (halfBeam, lengthScale, depth, bevel = false) => {
    const s = new THREE.Shape();
    const bowTip = 2.68 * lengthScale;
    const bowShoulder = 1.66 * lengthScale;
    const sternShoulder = -1.94 * lengthScale;
    const sternTransom = -2.44 * lengthScale;

    s.moveTo(0, bowTip);
    s.quadraticCurveTo(halfBeam * 0.58, bowShoulder + 0.56, halfBeam, bowShoulder - 0.14);
    s.lineTo(halfBeam, sternShoulder);
    s.quadraticCurveTo(halfBeam * 0.9, sternTransom, halfBeam * 0.58, sternTransom);
    s.lineTo(-halfBeam * 0.58, sternTransom);
    s.quadraticCurveTo(-halfBeam * 0.9, sternTransom, -halfBeam, sternShoulder);
    s.lineTo(-halfBeam, bowShoulder - 0.14);
    s.quadraticCurveTo(-halfBeam * 0.58, bowShoulder + 0.56, 0, bowTip);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: bevel,
      bevelThickness: bevel ? 0.022 : 0,
      bevelSize: bevel ? 0.02 : 0,
      bevelSegments: bevel ? 2 : 1,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  return {
    lowerOxideGeo: buildLayer(0.56, 0.96, 0.22, false),
    bootTopGeo: buildLayer(0.575, 0.975, 0.04, false),
    mainNavyGeo: buildLayer(0.59, 1.0, 0.26, true),
    mainDeckGeo: buildLayer(0.575, 0.985, 0.025, false),
  };
}

/**
 * Instanced pre-loaded corrugated 40 FT container stacks (leaving Bay 1 open for 3 animated FCL slots).
 */
function PreloadedDeckStacks({ bumpTex }) {
  const instRef = useRef(null);
  const items = useMemo(() => {
    const list = [];
    const baysZ = [1.45, 0.25, -0.35, -0.95];
    const rowsX = [-0.36, 0, 0.36];
    baysZ.forEach((z, bi) => {
      rowsX.forEach((x, ri) => {
        const tiers = bi === 0 ? 2 : 3;
        for (let t = 0; t < tiers; t += 1) {
          list.push({
            pos: [x, 0.71 + t * 0.23, z],
            color: PRELOADED_PALETTE[(bi * 4 + ri * 3 + t) % PRELOADED_PALETTE.length],
          });
        }
      });
    });
    return list;
  }, []);

  useEffect(() => {
    const inst = instRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    items.forEach((item, idx) => {
      dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);
      color.set(item.color);
      inst.setColorAt(idx, color);
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, [items]);

  return (
    <instancedMesh ref={instRef} args={[null, null, items.length]} castShadow receiveShadow>
      <boxGeometry args={[0.31, 0.22, 0.52]} />
      <meshStandardMaterial
        bumpMap={bumpTex}
        bumpScale={0.018}
        roughness={0.44}
        metalness={0.28}
      />
    </instancedMesh>
  );
}

/**
 * Realistic Commercial Container Vessel with corrugated cargo stacks,
 * lashing bridges, bridge wings, navigation lights, lifeboats,
 * real-time sea pitch/roll/heave, bow spray, and Kelvin stern wake.
 */
function ContainerShip({ shipRef, wakeIntensityRef, animate = true, showDeckSlotCount = 0 }) {
  const hullGeos = useMemo(() => createVesselHullGeometries(), []);
  const containerBumpTex = useMemo(() => createContainerCorrugationTexture(), []);
  const deckTex = useMemo(() => createDeckPlateTexture(), []);
  const cabinTex = useMemo(() => createCabinWindowsTexture(), []);

  const motionGroupRef = useRef(null);
  const radarMainRef = useRef(null);
  const radarAuxRef = useRef(null);
  const wakeMeshRef = useRef(null);
  const bowFoamRef = useRef(null);
  const mastLightRef = useRef(null);
  const smokeRef = useRef(null);

  const wakeGeo = useMemo(() => new THREE.PlaneGeometry(2.1, 4.9, 1, 1), []);
  const wakeShader = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uWakeStrength: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uWakeStrength;
          varying vec2 vUv;
          void main() {
            float centerDist = abs(vUv.x - 0.5) * 2.0;
            float spreadEdge = smoothstep(0.04, 0.94, vUv.y);
            float kelvinArm = exp(-pow((centerDist - spreadEdge * 0.72) * 5.2, 2.0));
            float propWash = exp(-pow(centerDist * 3.6, 2.0)) * smoothstep(0.65, 0.0, vUv.y);
            float ripple = 0.65 + 0.35 * sin(vUv.y * 34.0 - uTime * 6.2 + centerDist * 6.0);
            float fadeTail = smoothstep(1.0, 0.08, vUv.y);
            float foam = clamp(kelvinArm * 0.75 + propWash * 0.9, 0.0, 1.0);
            float alpha = foam * ripple * fadeTail * 0.68 * uWakeStrength;
            gl_FragColor = vec4(0.84, 0.96, 1.0, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      hullGeos.lowerOxideGeo.dispose();
      hullGeos.bootTopGeo.dispose();
      hullGeos.mainNavyGeo.dispose();
      hullGeos.mainDeckGeo.dispose();
      containerBumpTex.dispose();
      deckTex.dispose();
      cabinTex.dispose();
      wakeGeo.dispose();
      wakeShader.dispose();
    };
  }, [hullGeos, containerBumpTex, deckTex, cabinTex, wakeGeo, wakeShader]);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const strength = wakeIntensityRef ? wakeIntensityRef.current : 0;

    // Real-time continuous ocean swell physics (heave, pitch, roll)
    if (animate && motionGroupRef.current) {
      const waveAmp = 0.35 + strength * 0.65;
      motionGroupRef.current.position.y = Math.sin(t * 1.35) * 0.022 * waveAmp;
      motionGroupRef.current.rotation.x =
        Math.sin(t * 1.1) * 0.011 * waveAmp - strength * 0.012;
      motionGroupRef.current.rotation.z = Math.cos(t * 0.85) * 0.016 * waveAmp;
    }

    if (wakeMeshRef.current?.material?.uniforms) {
      wakeMeshRef.current.material.uniforms.uTime.value = animate ? t : 0;
      wakeMeshRef.current.material.uniforms.uWakeStrength.value = strength;
    }
    if (bowFoamRef.current?.material) {
      bowFoamRef.current.material.opacity = 0.52 * strength;
      const pulse = 1 + Math.sin(t * 6.0) * 0.12 * strength;
      bowFoamRef.current.scale.set(pulse, pulse, 1);
    }
    if (animate && radarMainRef.current) {
      radarMainRef.current.rotation.y += delta * 2.8;
    }
    if (animate && radarAuxRef.current) {
      radarAuxRef.current.rotation.y -= delta * 1.9;
    }
    if (animate && mastLightRef.current) {
      mastLightRef.current.intensity = 1.1 + Math.max(0, Math.sin(t * 3.2)) * 1.4;
    }
    if (animate && smokeRef.current) {
      const puff = (t * 0.55) % 1;
      smokeRef.current.position.y = 1.56 + puff * 0.42;
      smokeRef.current.position.z = -2.14 - puff * (0.2 + strength * 0.65);
      smokeRef.current.scale.setScalar(0.75 + puff * 0.85);
      smokeRef.current.material.opacity = (1 - puff) * (0.14 + strength * 0.22);
    }
  });

  return (
    <group ref={shipRef}>
      <group ref={motionGroupRef}>
        {/* Anti-Fouling Crimson Oxide Lower Hull + Submerged Bulbous Bow */}
        <mesh geometry={hullGeos.lowerOxideGeo} position={[0, 0.14, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#8B1E24" roughness={0.52} metalness={0.16} />
        </mesh>
        <mesh position={[0, 0.01, 2.54]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.095, 0.22, 8, 12]} />
          <meshStandardMaterial color="#8B1E24" roughness={0.5} metalness={0.15} />
        </mesh>

        {/* Waterline Boot-Topping Band */}
        <mesh geometry={hullGeos.bootTopGeo} position={[0, 0.18, 0]}>
          <meshStandardMaterial color="#CBD5E1" roughness={0.4} metalness={0.2} />
        </mesh>

        {/* Main Deep Navy Freeboard Hull + Gold Sheer Stripe */}
        <mesh geometry={hullGeos.mainNavyGeo} position={[0, 0.46, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#0C1B33" roughness={0.38} metalness={0.34} />
        </mesh>
        <mesh position={[0.594, 0.36, 0.1]}>
          <boxGeometry args={[0.012, 0.032, 3.45]} />
          <meshStandardMaterial color="#D6A84F" metalness={0.55} roughness={0.28} />
        </mesh>
        <mesh position={[-0.594, 0.36, 0.1]}>
          <boxGeometry args={[0.012, 0.032, 3.45]} />
          <meshStandardMaterial color="#D6A84F" metalness={0.55} roughness={0.28} />
        </mesh>

        {/* Non-Slip Steel Main Deck (cleanly separated above mainNavyGeo to avoid z-fighting) */}
        <mesh geometry={hullGeos.mainDeckGeo} position={[0, 0.515, 0]} receiveShadow>
          <meshStandardMaterial map={deckTex} roughness={0.78} metalness={0.22} />
        </mesh>

        {/* Raised Forecastle Bow Deck, Windlass & Anchors */}
        <mesh position={[0, 0.56, 2.04]} castShadow receiveShadow>
          <boxGeometry args={[0.74, 0.09, 0.62]} />
          <meshStandardMaterial color="#1E293B" roughness={0.72} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.62, 2.18]} castShadow>
          <boxGeometry args={[0.38, 0.05, 0.14]} />
          <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.55} />
        </mesh>
        {[-0.44, 0.44].map((ax) => (
          <mesh key={`anchor-${ax}`} position={[ax, 0.36, 2.12]} rotation={[0.25, 0, 0]}>
            <boxGeometry args={[0.04, 0.12, 0.08]} />
            <meshStandardMaterial color="#0F172A" metalness={0.75} roughness={0.35} />
          </mesh>
        ))}

        {/* Steel Hatch Covers */}
        {[1.45, 0.85, 0.25, -0.35, -0.95].map((z) => (
          <mesh key={`hatch-${z}`} position={[0, 0.56, z]} receiveShadow>
            <boxGeometry args={[1.04, 0.045, 0.53]} />
            <meshStandardMaterial color="#1E293B" roughness={0.68} metalness={0.28} />
          </mesh>
        ))}

        {/* Lashing Bridges between Container Bays */}
        {[1.15, 0.55, -0.05, -0.65].map((lz) => (
          <group key={`lashing-${lz}`} position={[0, 0.72, lz]}>
            <mesh>
              <boxGeometry args={[1.08, 0.025, 0.035]} />
              <meshStandardMaterial color="#94A3B8" metalness={0.65} roughness={0.32} />
            </mesh>
            {[-0.48, 0, 0.48].map((px) => (
              <mesh key={`post-${px}`} position={[px, -0.09, 0]}>
                <boxGeometry args={[0.025, 0.18, 0.025]} />
                <meshStandardMaterial color="#64748B" metalness={0.6} roughness={0.35} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Pre-Loaded Corrugated Cargo Stacks */}
        <PreloadedDeckStacks bumpTex={containerBumpTex} />

        {/* Locked FCL Containers placed by Stage 1 Loading */}
        {VESSEL_FCL_SLOTS.slice(0, showDeckSlotCount).map((slot, idx) => (
          <mesh key={`fcl-slot-${idx}`} position={slot.pos} castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.26, 0.52]} />
            <meshStandardMaterial
              color={slot.color}
              bumpMap={containerBumpTex}
              bumpScale={0.018}
              roughness={0.4}
              metalness={0.26}
            />
          </mesh>
        ))}

        {/* Multi-Tiered Aft Accommodation & Navigation Bridge Superstructure */}
        <mesh position={[0, 0.86, -1.68]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.68, 0.48]} />
          <meshStandardMaterial map={cabinTex} roughness={0.36} />
        </mesh>
        <mesh position={[0, 1.26, -1.66]} castShadow receiveShadow>
          <boxGeometry args={[0.84, 0.16, 0.38]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
        </mesh>
        {/* Cantilevered Navigation Bridge Wings + Support Struts */}
        <mesh position={[0, 1.39, -1.62]} castShadow>
          <boxGeometry args={[1.38, 0.12, 0.25]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.26} />
        </mesh>
        {[-0.56, 0.56].map((wx) => (
          <mesh
            key={`wing-strut-${wx}`}
            position={[wx, 1.28, -1.62]}
            rotation={[0, 0, wx > 0 ? -0.45 : 0.45]}
          >
            <boxGeometry args={[0.03, 0.22, 0.04]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.5} roughness={0.3} />
          </mesh>
        ))}
        {/* Wraparound Tinted Bridge Windows */}
        <mesh position={[0, 1.4, -1.49]}>
          <boxGeometry args={[0.94, 0.062, 0.02]} />
          <meshStandardMaterial color="#091122" metalness={0.88} roughness={0.1} />
        </mesh>

        {/* Port (Red) & Starboard (Green) Marine Navigation Lights */}
        <mesh position={[0.695, 1.4, -1.58]}>
          <sphereGeometry args={[0.026, 8, 8]} />
          <meshBasicMaterial color="#EF4444" toneMapped={false} />
        </mesh>
        <mesh position={[-0.695, 1.4, -1.58]}>
          <sphereGeometry args={[0.026, 8, 8]} />
          <meshBasicMaterial color="#22C55E" toneMapped={false} />
        </mesh>

        {/* Twin Orange Lifeboats on Port & Starboard Aft Davits */}
        {[-0.52, 0.52].map((lx) => (
          <mesh
            key={`lifeboat-${lx}`}
            position={[lx, 0.88, -1.82]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <capsuleGeometry args={[0.055, 0.16, 6, 8]} />
            <meshStandardMaterial color="#EA580C" roughness={0.35} />
          </mesh>
        ))}

        {/* Radar Mast, Twin Rotating Scanners, SATCOM Radome & Funnel */}
        <mesh position={[0, 1.62, -1.64]} castShadow>
          <cylinderGeometry args={[0.022, 0.038, 0.36, 8]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.65} roughness={0.25} />
        </mesh>
        <mesh ref={radarMainRef} position={[0, 1.79, -1.64]}>
          <boxGeometry args={[0.3, 0.026, 0.038]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.45} roughness={0.3} />
        </mesh>
        <mesh ref={radarAuxRef} position={[0, 1.68, -1.62]}>
          <boxGeometry args={[0.2, 0.02, 0.03]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.45} roughness={0.3} />
        </mesh>
        <mesh position={[0.24, 1.51, -1.68]}>
          <sphereGeometry args={[0.065, 12, 12]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
        </mesh>
        <pointLight
          ref={mastLightRef}
          position={[0, 1.86, -1.64]}
          color="#FEF08A"
          distance={3.5}
          intensity={1.5}
        />

        {/* Funnel Casing + Exhaust Pipes + Subtle Smoke Plume */}
        <mesh position={[0, 1.12, -2.06]} rotation={[-0.14, 0, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.15, 0.48, 12]} />
          <meshStandardMaterial color="#D6A84F" metalness={0.35} roughness={0.35} />
        </mesh>
        <mesh position={[0, 1.35, -2.09]} rotation={[-0.14, 0, 0]}>
          <cylinderGeometry args={[0.124, 0.124, 0.09, 12]} />
          <meshStandardMaterial color="#0F172A" roughness={0.55} />
        </mesh>
        <mesh ref={smokeRef} position={[0, 1.56, -2.14]}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshBasicMaterial color="#CBD5E1" transparent opacity={0.18} depthWrite={false} />
        </mesh>

        {/* Dynamic Bow Spray Foam & Animated Kelvin Stern Wake */}
        <mesh ref={bowFoamRef} position={[0, 0.04, 2.74]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.32, 16]} />
          <meshBasicMaterial color="#E0F2FE" transparent opacity={0} depthWrite={false} />
        </mesh>
        <mesh
          ref={wakeMeshRef}
          geometry={wakeGeo}
          material={wakeShader}
          position={[0, 0.035, -4.85]}
          rotation={[-Math.PI / 2, 0, Math.PI]}
        />
      </group>
    </group>
  );
}

export default ContainerShip;
