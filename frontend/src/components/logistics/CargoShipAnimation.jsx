import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Anchor, ArrowDown, Compass, Navigation, Ship } from "lucide-react";
import "../../styles/CargoShipAnimation.css";

gsap.registerPlugin(ScrollTrigger);

// S-curved ocean shipping route sweeping cleanly from left entry -> Origin Port -> open ocean -> Destination Port
const ROUTE_WAYPOINTS = [
  [-9.2, 0.08, 1.9],
  [-6.4, 0.08, 1.3], // Origin port vicinity
  [-2.9, 0.08, -0.25],
  [0.2, 0.08, -0.9],
  [3.4, 0.08, 0.15],
  [6.4, 0.08, 1.05], // Destination port vicinity
];

const ORIGIN_T = 0.16;
const DEST_T = 0.96;
const ARROW_POSITIONS = [0.22, 0.34, 0.46, 0.58, 0.7, 0.82, 0.91];

const CONTAINER_COLORS = [
  "#D6A84F",
  "#1E40AF",
  "#B91C1C",
  "#0F766E",
  "#C2410C",
  "#334155",
  "#E2E8F0",
];

function buildCargoContainers() {
  const items = [];
  const baysZ = [1.05, 0.54, 0.02, -0.5, -1.01];
  const rowsX = [-0.28, -0.095, 0.095, 0.28];

  baysZ.forEach((z, bayIdx) => {
    const maxTiers = bayIdx === 0 ? 3 : 4;
    rowsX.forEach((x, rowIdx) => {
      const tiersHere =
        bayIdx === 2 || bayIdx === 3
          ? maxTiers
          : (bayIdx + rowIdx) % 2 === 0
            ? maxTiers
            : maxTiers - 1;
      for (let tier = 0; tier < tiersHere; tier += 1) {
        const y = 0.42 + tier * 0.155;
        const colorIdx = (bayIdx * 5 + rowIdx * 3 + tier * 2) % CONTAINER_COLORS.length;
        items.push({
          key: `${bayIdx}-${rowIdx}-${tier}`,
          pos: [x, y, z],
          color: CONTAINER_COLORS[colorIdx],
        });
      }
    });
  });

  return items;
}

const VESSEL_CONTAINERS = buildCargoContainers();

function createVesselHullGeometries() {
  // Asymmetric ocean freighter planform (+Y in shape -> +Z bow after +PI/2 X rotation)
  const buildLayer = (halfBeam, lengthScale, depth, bevel = true) => {
    const s = new THREE.Shape();
    const bowTip = 2.42 * lengthScale;
    const bowShoulder = 1.55 * lengthScale;
    const sternShoulder = -1.78 * lengthScale;
    const sternTransom = -2.28 * lengthScale;

    s.moveTo(0, bowTip);
    s.quadraticCurveTo(halfBeam * 0.62, bowShoulder + 0.48, halfBeam, bowShoulder - 0.15);
    s.lineTo(halfBeam, sternShoulder);
    s.quadraticCurveTo(halfBeam * 0.9, sternTransom, halfBeam * 0.56, sternTransom);
    s.lineTo(-halfBeam * 0.56, sternTransom);
    s.quadraticCurveTo(-halfBeam * 0.9, sternTransom, -halfBeam, sternShoulder);
    s.lineTo(-halfBeam, bowShoulder - 0.15);
    s.quadraticCurveTo(-halfBeam * 0.62, bowShoulder + 0.48, 0, bowTip);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: bevel,
      bevelThickness: bevel ? 0.03 : 0,
      bevelSize: bevel ? 0.025 : 0,
      bevelSegments: bevel ? 2 : 1,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  // Sculpted flared forecastle breakwater shield
  const breakwaterShape = new THREE.Shape();
  breakwaterShape.moveTo(0, 0.24);
  breakwaterShape.lineTo(0.32, 0.0);
  breakwaterShape.lineTo(-0.32, 0.0);
  breakwaterShape.closePath();
  const breakwaterGeo = new THREE.ExtrudeGeometry(breakwaterShape, {
    depth: 0.08,
    bevelEnabled: false,
  });
  breakwaterGeo.rotateX(Math.PI / 2);

  return {
    lowerOxideGeo: buildLayer(0.41, 0.96, 0.16, true),
    mainNavyGeo: buildLayer(0.435, 1.0, 0.22, true),
    deckCoamingGeo: buildLayer(0.43, 0.99, 0.035, false),
    breakwaterGeo,
  };
}

/**
 * Sky/Horizon reflection environment generated via PMREMGenerator
 * so metallic hull surfaces & ocean waves catch natural twilight reflections.
 */
function TwilightEnvironment() {
  const { gl } = useThree();

  const { envTexture, dispose } = useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 256;
    envCanvas.height = 128;
    const ctx = envCanvas.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0.0, "#0A1A36");
    grad.addColorStop(0.38, "#164078");
    grad.addColorStop(0.48, "#5DA8E8");
    grad.addColorStop(0.52, "#E4C076");
    grad.addColorStop(0.58, "#12345A");
    grad.addColorStop(1.0, "#050E1E");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 128);

    const equirectTex = new THREE.CanvasTexture(envCanvas);
    equirectTex.mapping = THREE.EquirectangularReflectionMapping;
    equirectTex.colorSpace = THREE.SRGBColorSpace;
    equirectTex.needsUpdate = true;

    const envRT = pmrem.fromEquirectangular(equirectTex);
    equirectTex.dispose();
    pmrem.dispose();

    return {
      envTexture: envRT.texture,
      dispose: () => envRT.dispose(),
    };
  }, [gl]);

  useEffect(() => dispose, [dispose]);

  return <primitive object={envTexture} attach="environment" />;
}

/**
 * PBR Ocean Water Plane with real animated directional swells + water reflections + shadow reception.
 */
function AnimatedOcean({ animate }) {
  const timeUniform = useRef({ value: 0 });
  const materialRef = useRef(null);

  const waterGeo = useMemo(() => new THREE.PlaneGeometry(46, 26, 128, 76), []);

  useEffect(() => () => waterGeo.dispose(), [waterGeo]);

  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = timeUniform.current;

      shader.vertexShader = `
        uniform float uTime;
        float calcWave(vec2 p, float t) {
          float w = 0.0;
          w += sin(p.x * 0.65 + t * 1.35 + p.y * 0.25) * 0.065;
          w += sin(p.x * -0.42 + p.y * 0.85 + t * 1.1) * 0.045;
          w += sin((p.x + p.y) * 1.35 - t * 1.95) * 0.022;
          w += cos(p.y * 1.9 + t * 1.6) * 0.015;
          return w;
        }
      ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        "#include <beginnormal_vertex>",
        `
          float eps = 0.14;
          float hC = calcWave(position.xy, uTime);
          float hX = calcWave(position.xy + vec2(eps, 0.0), uTime);
          float hY = calcWave(position.xy + vec2(0.0, eps), uTime);
          vec3 objectNormal = normalize(vec3(hC - hX, hC - hY, eps));
          #ifdef USE_TANGENT
            vec3 objectTangent = vec3( tangent.xyz );
          #endif
        `
      );

      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
          vec3 transformed = vec3(position.x, position.y, position.z + hC);
        `
      );
    };
    mat.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    if (animate) {
      timeUniform.current.value += delta;
    }
  });

  return (
    <mesh
      geometry={waterGeo}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, 0]}
      receiveShadow
    >
      <meshStandardMaterial
        ref={materialRef}
        color="#0A2D54"
        roughness={0.14}
        metalness={0.62}
        envMapIntensity={1.45}
      />
    </mesh>
  );
}

/**
 * Large Commercial Panamax Container Vessel oriented bow-forward (+Z) and deck-up (+Y).
 */
function CommercialContainerShip({ animate }) {
  const hullGeos = useMemo(() => createVesselHullGeometries(), []);
  const radarMainRef = useRef(null);
  const radarSecRef = useRef(null);
  const wakeMatRef = useRef(null);

  useEffect(() => {
    return () => {
      hullGeos.lowerOxideGeo.dispose();
      hullGeos.mainNavyGeo.dispose();
      hullGeos.deckCoamingGeo.dispose();
      hullGeos.breakwaterGeo.dispose();
    };
  }, [hullGeos]);

  const wakeShader = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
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
          varying vec2 vUv;
          void main() {
            float centerDist = abs(vUv.x - 0.5) * 2.0;
            float spreadEdge = smoothstep(0.05, 0.9, vUv.y);
            float foamMask = smoothstep(spreadEdge + 0.12, spreadEdge * 0.4, centerDist);
            float ripple = 0.65 + 0.35 * sin(vUv.y * 28.0 - uTime * 5.0 + centerDist * 6.0);
            float fadeTail = smoothstep(1.0, 0.15, vUv.y);
            float alpha = foamMask * ripple * fadeTail * 0.52;
            gl_FragColor = vec4(0.75, 0.92, 1.0, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    []
  );

  useEffect(() => () => wakeShader.dispose(), [wakeShader]);

  useFrame(({ clock }, delta) => {
    if (!animate) return;
    if (radarMainRef.current) radarMainRef.current.rotation.y += delta * 2.4;
    if (radarSecRef.current) radarSecRef.current.rotation.y -= delta * 3.1;
    if (wakeMatRef.current?.material?.uniforms?.uTime) {
      wakeMatRef.current.material.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <group scale={[0.72, 0.72, 0.72]}>
      {/* Crimson Oxide Lower Waterline Hull */}
      <mesh geometry={hullGeos.lowerOxideGeo} position={[0, 0.12, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#8F2224" roughness={0.48} metalness={0.18} />
      </mesh>

      {/* Bulbous Bow Below Waterline */}
      <mesh position={[0, 0.06, 2.38]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <capsuleGeometry args={[0.095, 0.24, 8, 14]} />
        <meshStandardMaterial color="#8F2224" roughness={0.45} />
      </mesh>

      {/* Main Deep Navy Freeboard Hull */}
      <mesh geometry={hullGeos.mainNavyGeo} position={[0, 0.34, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#0D1C36" roughness={0.34} metalness={0.35} />
      </mesh>

      {/* White Waterline Boot-Top Trim & Gold Side Stripe */}
      <mesh geometry={hullGeos.deckCoamingGeo} position={[0, 0.36, 0]} receiveShadow>
        <meshStandardMaterial color="#E2E8F0" roughness={0.35} />
      </mesh>
      <mesh position={[0.44, 0.26, 0.1]} castShadow>
        <boxGeometry args={[0.012, 0.03, 3.1]} />
        <meshStandardMaterial color="#D6A84F" metalness={0.5} roughness={0.28} />
      </mesh>
      <mesh position={[-0.44, 0.26, 0.1]} castShadow>
        <boxGeometry args={[0.012, 0.03, 3.1]} />
        <meshStandardMaterial color="#D6A84F" metalness={0.5} roughness={0.28} />
      </mesh>

      {/* Forecastle Breakwater & Anchors */}
      <mesh geometry={hullGeos.breakwaterGeo} position={[0, 0.44, 1.66]} castShadow>
        <meshStandardMaterial color="#182C4E" roughness={0.4} metalness={0.25} />
      </mesh>
      <mesh position={[-0.36, 0.24, 1.95]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.04, 0.09, 0.07]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.36, 0.24, 1.95]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[0.04, 0.09, 0.07]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Deck Cargo Hatch Covers & Steel Lashing Bridges */}
      {[1.05, 0.54, 0.02, -0.5, -1.01].map((z) => (
        <mesh key={`hatch-${z}`} position={[0, 0.355, z]} receiveShadow>
          <boxGeometry args={[0.78, 0.03, 0.44]} />
          <meshStandardMaterial color="#1E293B" roughness={0.6} metalness={0.2} />
        </mesh>
      ))}
      {[0.795, 0.28, -0.24, -0.755].map((z) => (
        <mesh key={`bridge-${z}`} position={[0, 0.56, z]} castShadow>
          <boxGeometry args={[0.8, 0.38, 0.024]} />
          <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.45} />
        </mesh>
      ))}

      {/* Individually Stacked 40ft TEU Cargo Containers */}
      {VESSEL_CONTAINERS.map((box) => (
        <mesh key={box.key} position={box.pos} castShadow receiveShadow>
          <boxGeometry args={[0.165, 0.145, 0.41]} />
          <meshStandardMaterial color={box.color} roughness={0.42} metalness={0.14} />
        </mesh>
      ))}

      {/* Multi-Tiered Aft Navigation Bridge Superstructure */}
      <mesh position={[0, 0.64, -1.52]} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.56, 0.38]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.99, -1.5]} castShadow receiveShadow>
        <boxGeometry args={[0.64, 0.16, 0.3]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.28} />
      </mesh>
      {/* Full-Width Navigation Bridge Wings */}
      <mesh position={[0, 1.12, -1.46]} castShadow>
        <boxGeometry args={[0.98, 0.11, 0.22]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
      </mesh>
      {/* Wrap-Around Tinted Bridge Windows */}
      <mesh position={[0, 1.13, -1.348]}>
        <boxGeometry args={[0.66, 0.055, 0.02]} />
        <meshStandardMaterial color="#091122" metalness={0.85} roughness={0.12} />
      </mesh>

      {/* Wing Navigation Lights (Port Red / Starboard Green) */}
      <mesh position={[-0.49, 1.19, -1.46]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshBasicMaterial color="#EF4444" toneMapped={false} />
      </mesh>
      <mesh position={[0.49, 1.19, -1.46]}>
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshBasicMaterial color="#22C55E" toneMapped={false} />
      </mesh>

      {/* Radar Mast, Dual SatCom Radomes & Rotating Scanners */}
      <mesh position={[0, 1.32, -1.48]} castShadow>
        <cylinderGeometry args={[0.022, 0.036, 0.32, 8]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh ref={radarMainRef} position={[0, 1.46, -1.48]}>
        <boxGeometry args={[0.24, 0.025, 0.035]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.45} roughness={0.3} />
      </mesh>
      <mesh ref={radarSecRef} position={[0, 1.35, -1.46]}>
        <boxGeometry args={[0.16, 0.02, 0.028]} />
        <meshStandardMaterial color="#D6A84F" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[-0.18, 1.21, -1.51]}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.2} />
      </mesh>
      <mesh position={[0.18, 1.21, -1.51]}>
        <sphereGeometry args={[0.048, 12, 12]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.2} />
      </mesh>

      {/* Tall Navy-and-Gold Marine Smokestack Funnel */}
      <mesh position={[0, 0.92, -1.86]} rotation={[-0.14, 0, 0]} castShadow>
        <cylinderGeometry args={[0.105, 0.135, 0.42, 14]} />
        <meshStandardMaterial color="#D6A84F" metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.13, -1.89]} rotation={[-0.14, 0, 0]} castShadow>
        <cylinderGeometry args={[0.108, 0.108, 0.08, 14]} />
        <meshStandardMaterial color="#0F172A" roughness={0.55} />
      </mesh>

      {/* Bow Break Spray & Shimmering Animated Stern Wake */}
      <mesh position={[0, 0.035, 2.46]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.24, 16]} />
        <meshBasicMaterial color="#BAE6FD" transparent opacity={0.42} depthWrite={false} />
      </mesh>
      <mesh
        ref={wakeMatRef}
        geometry={useMemo(() => new THREE.PlaneGeometry(1.45, 3.8, 1, 1), [])}
        material={wakeShader}
        position={[0, 0.03, -4.1]}
        rotation={[-Math.PI / 2, 0, Math.PI]}
      />
    </group>
  );
}

/**
 * Glowing Port Marker Beacon with Animated Concentric Sonar Rings.
 */
function OceanPortMarker({ position, color, labelDotColor }) {
  const ringRef = useRef(null);

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const pulse = (clock.getElapsedTime() * 0.65) % 1;
    ringRef.current.scale.setScalar(1 + pulse * 1.9);
    if (ringRef.current.material) {
      ringRef.current.material.opacity = (1 - pulse) * 0.65;
    }
  });

  return (
    <group position={position}>
      {/* Core Solid Pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[0.14, 0.23, 28]} />
        <meshBasicMaterial color={color} transparent opacity={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* Expanding Radar Ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <ringGeometry args={[0.22, 0.27, 28]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* Glowing Port Buoy Pillar */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.022, 0.04, 0.54, 10]} />
        <meshBasicMaterial color={color} transparent opacity={0.85} />
      </mesh>
      <mesh position={[0, 0.58, 0]}>
        <sphereGeometry args={[0.095, 14, 14]} />
        <meshBasicMaterial color={labelDotColor} toneMapped={false} />
      </mesh>
    </group>
  );
}

/**
 * 3D Glowing Directional Chevron Arrow sitting smoothly above the ocean route.
 */
function OceanRouteArrow({ arrowRef }) {
  return (
    <group ref={arrowRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]}>
        <coneGeometry args={[0.11, 0.26, 8]} />
        <meshBasicMaterial color="#E0F2FE" transparent opacity={0.92} toneMapped={false} />
      </mesh>
      <mesh position={[-0.08, 0, -0.05]} rotation={[0, 0.6, 0]}>
        <boxGeometry args={[0.036, 0.024, 0.2]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.9} toneMapped={false} />
      </mesh>
      <mesh position={[0.08, 0, -0.05]} rotation={[0, -0.6, 0]}>
        <boxGeometry args={[0.036, 0.024, 0.2]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.9} toneMapped={false} />
      </mesh>
    </group>
  );
}

function OceanVoyageScene({ progressRef, animate }) {
  const shipGroupRef = useRef(null);
  const routeMeshRef = useRef(null);
  const arrowRefs = useRef([]);
  const smoothedProgressRef = useRef(0.02);

  const { routeCurve, tubeGeo, routeShader, originPos, destPos } = useMemo(() => {
    const pts = ROUTE_WAYPOINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
    const geo = new THREE.TubeGeometry(curve, 140, 0.065, 8, false);

    const shader = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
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
        uniform float uProgress;
        varying vec2 vUv;
        void main() {
          float revealed = smoothstep(uProgress + 0.02, uProgress - 0.015, vUv.x);
          float pulse = fract(vUv.x * 9.0 - uTime * 0.45);
          float glow = smoothstep(0.6, 0.92, pulse) * smoothstep(1.0, 0.92, pulse);

          // Dashed muted guide ahead of vessel; bright electric blue illuminated trail behind
          float dash = step(0.45, fract(vUv.x * 26.0 - uTime * 0.22));
          vec3 activeColor = mix(vec3(0.18, 0.45, 1.0), vec3(0.55, 0.88, 1.0), glow);
          vec3 previewColor = vec3(0.28, 0.52, 0.85);

          vec3 col = mix(previewColor, activeColor, revealed);
          float activeAlpha = 0.72 + glow * 0.28;
          float previewAlpha = dash * 0.24;
          float alpha = mix(previewAlpha, activeAlpha, revealed);

          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return {
      routeCurve: curve,
      tubeGeo: geo,
      routeShader: shader,
      originPos: curve.getPointAt(ORIGIN_T).toArray(),
      destPos: curve.getPointAt(DEST_T).toArray(),
    };
  }, []);

  useEffect(() => {
    return () => {
      tubeGeo.dispose();
      routeShader.dispose();
    };
  }, [tubeGeo, routeShader]);

  // Pre-orient directional arrows along the route curve
  useEffect(() => {
    ARROW_POSITIONS.forEach((t, idx) => {
      const arrowEl = arrowRefs.current[idx];
      if (!arrowEl) return;
      const p = routeCurve.getPointAt(t);
      const tan = routeCurve.getTangentAt(t);
      arrowEl.position.set(p.x, 0.14, p.z);
      arrowEl.rotation.set(0, Math.atan2(tan.x, tan.z), 0);
    });
  }, [routeCurve]);

  useFrame((state) => {
    const { clock, size, camera } = state;
    const elapsed = clock.getElapsedTime();

    // Adapt camera framing seamlessly for portrait phones, tablets, and desktop screens
    const aspect = size.width / Math.max(1, size.height);
    const targetZ = aspect < 0.78 ? 16.5 : aspect < 1.18 ? 12.4 : 9.6;
    const targetY = aspect < 0.78 ? 6.0 : aspect < 1.18 ? 4.7 : 3.8;
    const targetFov = aspect < 0.78 ? 48 : aspect < 1.18 ? 44 : 40;
    if (Math.abs(camera.position.z - targetZ) > 0.05) {
      camera.position.set(0, targetY, targetZ);
      camera.lookAt(0, 0.15, 0);
      if ("fov" in camera && camera.fov !== targetFov) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }

    // Smoothly interpolate toward GSAP ScrollTrigger target progress (reverses seamlessly on scroll up)
    smoothedProgressRef.current +=
      (progressRef.current - smoothedProgressRef.current) * 0.12;
    const p = THREE.MathUtils.clamp(smoothedProgressRef.current, 0.0, DEST_T);

    if (routeMeshRef.current?.material?.uniforms) {
      routeMeshRef.current.material.uniforms.uProgress.value = p;
      routeMeshRef.current.material.uniforms.uTime.value = animate ? elapsed : 0;
    }

    if (shipGroupRef.current) {
      const pos = routeCurve.getPointAt(p);
      const tan = routeCurve.getTangentAt(p);
      const headingYaw = Math.atan2(tan.x, tan.z);

      const waveHeave = animate ? Math.sin(elapsed * 1.45) * 0.032 : 0;
      const wavePitch = animate ? Math.sin(elapsed * 1.2) * 0.025 : 0;
      const waveRoll = animate ? Math.cos(elapsed * 0.95) * 0.03 : 0;

      shipGroupRef.current.position.set(pos.x, waveHeave - 0.04, pos.z);
      shipGroupRef.current.rotation.set(wavePitch, headingYaw, waveRoll);
    }

    // Pulse arrow elevation smoothly as shipping route passes each chevron
    ARROW_POSITIONS.forEach((t, idx) => {
      const arrowEl = arrowRefs.current[idx];
      if (!arrowEl) return;
      const travelOffset = animate ? (elapsed * 0.09 + idx * 0.14) % 1 : 0;
      const bob = Math.sin(travelOffset * Math.PI * 2) * 0.02;
      arrowEl.position.y = 0.14 + bob;
      const activeScale = p >= t - 0.08 ? 1.08 : 0.85;
      arrowEl.scale.setScalar(activeScale);
    });
  });

  return (
    <>
      <TwilightEnvironment />
      <fog attach="fog" args={["#071123", 14, 34]} />

      {/* Warm Sunlight + Cool Sky/Ocean Fill */}
      <ambientLight intensity={0.45} color="#B8D4F5" />
      <hemisphereLight skyColor="#6FB6FF" groundColor="#061428" intensity={0.55} />
      <directionalLight
        position={[9, 11, 7]}
        intensity={2.9}
        color="#FFF5E0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-camera-near={1}
        shadow-camera-far={30}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      <directionalLight position={[-8, 5, -6]} intensity={0.65} color="#3B82F6" />

      {/* Moving Reflective 3D Ocean Surface */}
      <AnimatedOcean animate={animate} />

      {/* Animated Curved Shipping Route Tube */}
      <mesh ref={routeMeshRef} geometry={tubeGeo} material={routeShader} />

      {/* Directional Arrows along Curved Ocean Route */}
      {ARROW_POSITIONS.map((t, idx) => (
        <OceanRouteArrow
          key={`csa-arrow-${t}`}
          arrowRef={(el) => {
            arrowRefs.current[idx] = el;
          }}
        />
      ))}

      {/* Glowing Origin & Destination Port Beacons */}
      <OceanPortMarker
        position={originPos}
        color="#38BDF8"
        labelDotColor="#E0F2FE"
      />
      <OceanPortMarker
        position={destPos}
        color="#D6A84F"
        labelDotColor="#FEF3C7"
      />

      {/* Scroll-Driven Commercial Container Ship */}
      <group ref={shipGroupRef}>
        <CommercialContainerShip animate={animate} />
      </group>
    </>
  );
}

class VoyageErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CargoShipAnimation({
  id = "maritime-voyage",
  originName = "Chennai Port",
  originCode = "INMAA · India",
  destinationName = "Port of Rotterdam",
  destinationCode = "NLRTM · Netherlands",
  distanceNm = "6,480 NM",
  transitDays = "18 Days Sea",
}) {
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const distanceReadoutRef = useRef(null);
  const statusReadoutRef = useRef(null);
  const scrollProgressRef = useRef(0.06);

  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateHudDom = (prog) => {
      const pct = Math.round(prog * 100);
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }
      if (distanceReadoutRef.current) {
        const covered = Math.round(prog * 6480);
        distanceReadoutRef.current.textContent = `${covered.toLocaleString()} / ${distanceNm}`;
      }
      if (statusReadoutRef.current) {
        statusReadoutRef.current.textContent =
          prog < 0.14
            ? "Departing Origin"
            : prog > 0.88
              ? "Approaching Port"
              : "En Route · 22.4 kn";
      }
    };

    if (reducedMotion) {
      scrollProgressRef.current = 0.58;
      updateHudDom(0.58);
      return;
    }

    const ctx = gsap.context(() => {
      const proxy = { progress: 0.02 };
      gsap.to(proxy, {
        progress: DEST_T,
        ease: "none",
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.05,
          onUpdate: (self) => {
            const val = THREE.MathUtils.clamp(self.progress, 0, 1);
            scrollProgressRef.current = val * DEST_T;
            updateHudDom(val);
          },
        },
      });
    }, trackRef);

    updateHudDom(0.02);
    return () => ctx.revert();
  }, [distanceNm, reducedMotion]);

  const fallbackView = (
    <div className="flex h-full w-full items-center justify-center bg-[#081326] p-8 text-center text-white">
      <div>
        <Ship size={42} className="mx-auto text-[#D6A84F]" aria-hidden="true" />
        <p className="font-editorial mt-4 text-2xl">
          {originName} &rarr; {destinationName}
        </p>
        <p className="mt-2 text-sm text-slate-300">
          Direct FCL Ocean Container Route &middot; {distanceNm} &middot; {transitDays}
        </p>
      </div>
    </div>
  );

  return (
    <section
      id={id}
      ref={trackRef}
      className="csa-track scroll-mt-20"
      aria-label="Scroll-driven 3D commercial cargo ship maritime route animation"
    >
      <div className="csa-sticky-stage">
        <div className="csa-backdrop-glow" aria-hidden="true" />

        {/* Dedicated Independent R3F 3D Ocean & Vessel Canvas */}
        <div className="csa-canvas-layer">
          <VoyageErrorBoundary fallback={fallbackView}>
            <Suspense fallback={fallbackView}>
              <Canvas
                dpr={[1, 1.75]}
                shadows
                camera={{ position: [0, 3.8, 9.6], fov: 40 }}
                frameloop={inView ? "always" : "demand"}
                gl={{
                  antialias: true,
                  alpha: true,
                  powerPreference: "high-performance",
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.08,
                }}
              >
                <OceanVoyageScene
                  progressRef={scrollProgressRef}
                  animate={!reducedMotion && inView}
                />
              </Canvas>
            </Suspense>
          </VoyageErrorBoundary>
        </div>

        {/* Top Marine HUD Header */}
        <div className="csa-hud-top">
          <div>
            <span className="csa-eyebrow">
              <Compass size={14} aria-hidden="true" />
              Live Ocean Corridor Simulation
            </span>
            <h2 className="font-editorial csa-heading">
              FCL Ocean Freight <span className="csa-heading-accent">in Motion</span>
            </h2>
          </div>

          <div className="csa-telemetry-pill">
            <div className="csa-telemetry-item">
              <span className="csa-telemetry-label">Distance Covered</span>
              <span ref={distanceReadoutRef} className="csa-telemetry-value">
                0 / {distanceNm}
              </span>
            </div>
            <div className="csa-telemetry-item">
              <span className="csa-telemetry-label">Vessel Status</span>
              <span
                ref={statusReadoutRef}
                className="csa-telemetry-value csa-telemetry-value--gold"
              >
                Departing Origin
              </span>
            </div>
            <div className="hidden sm:flex csa-telemetry-item">
              <span className="csa-telemetry-label">Transit Time</span>
              <span className="csa-telemetry-value">{transitDays}</span>
            </div>
          </div>
        </div>

        {/* Bottom Origin / Progress / Destination Cards */}
        <div className="csa-hud-bottom">
          <div className="csa-port-card csa-port-card--active">
            <span className="csa-port-badge">
              <span className="csa-port-dot" />
              Origin Port
            </span>
            <p className="csa-port-title">{originName}</p>
            <p className="csa-port-sub">
              <Anchor size={11} className="mr-1 inline" aria-hidden="true" />
              {originCode}
            </p>
          </div>

          <div className="csa-progress-center">
            <div className="csa-progress-track">
              <div ref={progressBarRef} className="csa-progress-fill" />
            </div>
            <span className="csa-scroll-cue">
              <ArrowDown size={13} aria-hidden="true" />
              Scroll to sail sea lane
              <Navigation size={12} aria-hidden="true" />
            </span>
          </div>

          <div className="csa-port-card csa-port-card--dest">
            <span className="csa-port-badge csa-port-badge--dest">
              Destination Port
              <span className="csa-port-dot csa-port-dot--gold" />
            </span>
            <p className="csa-port-title">{destinationName}</p>
            <p className="csa-port-sub">{destinationCode}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CargoShipAnimation;
