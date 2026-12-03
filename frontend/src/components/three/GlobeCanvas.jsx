import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { TRADE_HUBS, TRADE_ROUTES } from "./globeData";
import { MiniatureAirplaneMesh, MiniatureCargoShipMesh } from "./FleetModels";

const SUN_DIRECTION = new THREE.Vector3(6, 2.8, 5).normalize();
const EARTH_RADIUS = 2.0;
const SEA_LANE_RADIUS = 2.01;

const EARTH_TEXTURE_PATHS = {
  day: "/textures/earth/earth_day.jpg",
  normal: "/textures/earth/earth_normal.jpg",
  specular: "/textures/earth/earth_specular.jpg",
  clouds: "/textures/earth/earth_clouds.png",
  lights: "/textures/earth/earth_lights.png",
};

function latLngToVec3(lat, lng, radius = EARTH_RADIUS) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function buildSeaRouteCurve(waypoints, startHub, endHub) {
  const coords =
    waypoints && waypoints.length >= 2
      ? waypoints
      : [
          [startHub.lat, startHub.lng],
          [endHub.lat, endHub.lng],
        ];

  const unitAnchors = coords.map(([lat, lng]) => latLngToVec3(lat, lng, 1).normalize());
  const seaPoints = [];

  for (let i = 0; i < unitAnchors.length - 1; i += 1) {
    const a = unitAnchors[i];
    const b = unitAnchors[i + 1];
    const steps = 14;
    for (let s = 0; s < steps; s += 1) {
      const t = s / steps;
      const interp = a.clone().lerp(b, t).normalize().multiplyScalar(SEA_LANE_RADIUS);
      seaPoints.push(interp);
    }
  }
  seaPoints.push(unitAnchors[unitAnchors.length - 1].clone().multiplyScalar(SEA_LANE_RADIUS));

  // Smooth the polyline and lock every sampled point right onto the ocean surface
  const rawCurve = new THREE.CatmullRomCurve3(seaPoints, false, "centripetal", 0.5);
  const oceanLockedPoints = [];
  const totalSamples = 96;
  for (let i = 0; i <= totalSamples; i += 1) {
    const pt = rawCurve
      .getPointAt(i / totalSamples)
      .normalize()
      .multiplyScalar(SEA_LANE_RADIUS);
    oceanLockedPoints.push(pt);
  }
  return new THREE.CatmullRomCurve3(oceanLockedPoints);
}

function buildAirRouteCurve(startHub, endHub) {
  const startUnit = latLngToVec3(startHub.lat, startHub.lng, 1).normalize();
  const endUnit = latLngToVec3(endHub.lat, endHub.lng, 1).normalize();
  const angle = startUnit.angleTo(endUnit);
  const rotAxis = new THREE.Vector3().crossVectors(startUnit, endUnit);

  if (rotAxis.lengthSq() < 1e-6) {
    rotAxis.set(0, 1, 0);
  } else {
    rotAxis.normalize();
  }

  const peakAltitude = Math.min(0.46, 0.14 + angle * 0.22);
  const baseRadius = 2.022;
  const arcPoints = [];
  const steps = 64;
  const q = new THREE.Quaternion();

  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    q.setFromAxisAngle(rotAxis, angle * t);
    const dir = startUnit.clone().applyQuaternion(q).normalize();
    const lift = Math.sin(Math.PI * t) * peakAltitude;
    arcPoints.push(dir.multiplyScalar(baseRadius + lift));
  }

  return new THREE.CatmullRomCurve3(arcPoints);
}

// Instant procedural Earth fallback while 2K NASA textures decode
const FALLBACK_CONTINENTS = [
  [[-168, 65], [-150, 60], [-125, 49], [-117, 32], [-96, 16], [-78, 8], [-80, 25], [-66, 45], [-64, 59], [-96, 69], [-156, 71]],
  [[-79, 9], [-58, 7], [-35, -6], [-48, -26], [-68, -52], [-75, -46], [-78, -12]],
  [[-9, 37], [-5, 48], [8, 58], [22, 70], [58, 68], [50, 48], [24, 38], [4, 43]],
  [[-17, 15], [-6, 36], [32, 31], [51, 12], [35, -20], [18, -35], [12, -6], [-8, 5]],
  [[27, 41], [44, 13], [77, 8], [103, 2], [122, 31], [141, 52], [170, 70], [84, 73], [58, 68], [50, 48]],
  [[114, -22], [136, -12], [153, -27], [142, -38], [115, -34]],
];

function createFallbackEarthTextures() {
  const width = 512;
  const height = 256;
  const toX = (lng) => ((lng + 180) / 360) * width;
  const toY = (lat) => ((90 - lat) / 180) * height;

  const dayCanvas = document.createElement("canvas");
  dayCanvas.width = width;
  dayCanvas.height = height;
  const ctx = dayCanvas.getContext("2d");

  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#153D69");
  oceanGrad.addColorStop(0.5, "#0B3A6B");
  oceanGrad.addColorStop(1, "#153D69");
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  const specCanvas = document.createElement("canvas");
  specCanvas.width = width;
  specCanvas.height = height;
  const sctx = specCanvas.getContext("2d");
  sctx.fillStyle = "#B8B8B8";
  sctx.fillRect(0, 0, width, height);

  FALLBACK_CONTINENTS.forEach((poly) => {
    ctx.beginPath();
    sctx.beginPath();
    poly.forEach(([lng, lat], idx) => {
      const px = toX(lng);
      const py = toY(lat);
      if (idx === 0) {
        ctx.moveTo(px, py);
        sctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
        sctx.lineTo(px, py);
      }
    });
    ctx.closePath();
    sctx.closePath();
    ctx.fillStyle = "#3B6E47";
    ctx.fill();
    sctx.fillStyle = "#181818";
    sctx.fill();
  });

  ctx.fillStyle = "#E8F0F8";
  ctx.fillRect(0, 0, width, 12);
  ctx.fillRect(0, height - 14, width, 14);

  const emptyCanvas = document.createElement("canvas");
  emptyCanvas.width = 16;
  emptyCanvas.height = 16;

  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = 16;
  normalCanvas.height = 16;
  const nctx = normalCanvas.getContext("2d");
  nctx.fillStyle = "rgb(128, 128, 255)";
  nctx.fillRect(0, 0, 16, 16);

  const dayMap = new THREE.CanvasTexture(dayCanvas);
  dayMap.colorSpace = THREE.SRGBColorSpace;
  dayMap.needsUpdate = true;

  const specularMap = new THREE.CanvasTexture(specCanvas);
  specularMap.needsUpdate = true;

  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.needsUpdate = true;

  const cloudsMap = new THREE.CanvasTexture(emptyCanvas);
  cloudsMap.needsUpdate = true;

  const lightsMap = new THREE.CanvasTexture(emptyCanvas);
  lightsMap.needsUpdate = true;

  return { dayMap, normalMap, specularMap, cloudsMap, lightsMap };
}

function useEarthTextures() {
  const fallback = useMemo(() => createFallbackEarthTextures(), []);
  const [textures, setTextures] = useState(fallback);

  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();

    const loadTex = (url, isSRGB) =>
      new Promise((resolve, reject) => {
        loader.load(
          url,
          (tex) => {
            tex.anisotropy = 8;
            tex.colorSpace = isSRGB ? THREE.SRGBColorSpace : THREE.NoColorSpace;
            tex.needsUpdate = true;
            resolve(tex);
          },
          undefined,
          reject
        );
      });

    Promise.all([
      loadTex(EARTH_TEXTURE_PATHS.day, true),
      loadTex(EARTH_TEXTURE_PATHS.normal, false),
      loadTex(EARTH_TEXTURE_PATHS.specular, false),
      loadTex(EARTH_TEXTURE_PATHS.clouds, true),
      loadTex(EARTH_TEXTURE_PATHS.lights, true),
    ])
      .then(([dayMap, normalMap, specularMap, cloudsMap, lightsMap]) => {
        if (cancelled) {
          dayMap.dispose();
          normalMap.dispose();
          specularMap.dispose();
          cloudsMap.dispose();
          lightsMap.dispose();
          return;
        }
        setTextures({ dayMap, normalMap, specularMap, cloudsMap, lightsMap });
      })
      .catch(() => {
        // Retain procedural fallback if texture fetch fails
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.dayMap.dispose();
      textures.normalMap.dispose();
      textures.specularMap.dispose();
      textures.cloudsMap.dispose();
      textures.lightsMap.dispose();
    };
  }, [textures]);

  return textures;
}

function createAtmosphereOuterMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: SUN_DIRECTION },
    },
    vertexShader: `
      varying vec3 vViewNormal;
      varying vec3 vWorldNormal;
      void main() {
        vViewNormal = normalize(normalMatrix * normal);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      varying vec3 vViewNormal;
      varying vec3 vWorldNormal;
      void main() {
        float rim = pow(clamp(0.68 - dot(vViewNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 3.4);
        float sunSide = smoothstep(-0.35, 0.65, dot(normalize(vWorldNormal), uSunDir));
        vec3 dayGlow = vec3(0.32, 0.68, 1.0);
        vec3 twilightGlow = vec3(0.14, 0.34, 0.72);
        vec3 color = mix(twilightGlow, dayGlow, sunSide);
        float alpha = rim * mix(0.28, 0.92, sunSide);
        gl_FragColor = vec4(color, alpha);
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

function createAtmosphereInnerMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: SUN_DIRECTION },
    },
    vertexShader: `
      varying vec3 vViewNormal;
      varying vec3 vWorldNormal;
      void main() {
        vViewNormal = normalize(normalMatrix * normal);
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      varying vec3 vViewNormal;
      varying vec3 vWorldNormal;
      void main() {
        float fresnel = pow(1.0 - clamp(dot(vViewNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 3.6);
        float sunSide = smoothstep(-0.2, 0.75, dot(normalize(vWorldNormal), uSunDir));
        vec3 hazeColor = mix(vec3(0.16, 0.36, 0.76), vec3(0.45, 0.78, 1.0), sunSide);
        gl_FragColor = vec4(hazeColor * fresnel * (0.25 + 0.55 * sunSide), fresnel * 0.6);
      }
    `,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

function createNightLightsMaterial(lightsMap) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uLightsMap: { value: lightsMap },
      uSunDir: { value: SUN_DIRECTION },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      void main() {
        vUv = uv;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uLightsMap;
      uniform vec3 uSunDir;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      void main() {
        float sunDot = dot(normalize(vWorldNormal), uSunDir);
        float nightFactor = smoothstep(0.16, -0.22, sunDot);
        vec3 lights = texture2D(uLightsMap, vUv).rgb;
        vec3 warmGold = lights * vec3(1.2, 0.96, 0.65);
        gl_FragColor = vec4(warmGold * nightFactor * 0.95, 1.0);
      }
    `,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  });
}

function createRouteFlowMaterial(baseColor, pulseColor, flowSpeed, pulseCount) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color(baseColor) },
      uPulseColor: { value: new THREE.Color(pulseColor) },
      uSpeed: { value: flowSpeed },
      uPulseCount: { value: pulseCount },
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
      uniform vec3 uBaseColor;
      uniform vec3 uPulseColor;
      uniform float uSpeed;
      uniform float uPulseCount;
      varying vec2 vUv;
      void main() {
        float edgeFade = smoothstep(0.0, 0.05, vUv.x) * smoothstep(1.0, 0.95, vUv.x);
        float phase = fract(vUv.x * uPulseCount - uTime * uSpeed);
        // Asymmetric forward-pointing light packet tail
        float head = smoothstep(0.55, 0.92, phase) * smoothstep(1.0, 0.92, phase);
        float tail = pow(phase, 2.8) * 0.55;
        float stream = clamp(head * 1.1 + tail, 0.0, 1.0);
        vec3 col = mix(uBaseColor, uPulseColor, stream);
        float alpha = edgeFade * (0.24 + stream * 0.72);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function StarfieldBackdrop() {
  const { pointsGeo, starTex } = useMemo(() => {
    const count = 340;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const u = (i + 0.5) / count;
      const phi = Math.acos(1 - 2 * u);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 13 + (i % 5) * 1.4;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(16, 16, 1, 16, 16, 16);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.4, "rgba(220, 235, 255, 0.7)");
    grad.addColorStop(1, "rgba(220, 235, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 32);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;

    return { pointsGeo: geo, starTex: tex };
  }, []);

  useEffect(() => {
    return () => {
      pointsGeo.dispose();
      starTex.dispose();
    };
  }, [pointsGeo, starTex]);

  return (
    <points geometry={pointsGeo}>
      <pointsMaterial
        map={starTex}
        color="#DCEBFF"
        size={0.11}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Glowing 3D Directional Chevron + Cone pointing strictly forward along +Z.
 */
function DirectionalArrowMesh({ color = "#7DD3FC", coreColor = "#FFFFFF" }) {
  return (
    <group>
      {/* Sharp Cone Head */}
      <mesh position={[0, 0, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.022, 0.055, 8]} />
        <meshBasicMaterial color={coreColor} transparent opacity={0.95} toneMapped={false} />
      </mesh>
      {/* Left Swept Chevron Fin */}
      <mesh position={[-0.015, 0, -0.016]} rotation={[0, 0.62, 0]}>
        <boxGeometry args={[0.008, 0.006, 0.038]} />
        <meshBasicMaterial color={color} transparent opacity={0.92} toneMapped={false} />
      </mesh>
      {/* Right Swept Chevron Fin */}
      <mesh position={[0.015, 0, -0.016]} rotation={[0, -0.62, 0]}>
        <boxGeometry args={[0.008, 0.006, 0.038]} />
        <meshBasicMaterial color={color} transparent opacity={0.92} toneMapped={false} />
      </mesh>
      {/* Outer Glow Halo */}
      <mesh>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.28} depthWrite={false} />
      </mesh>
    </group>
  );
}

const ARROW_OFFSETS = [0.18, 0.52, 0.86];
const MARKER_OFFSETS = [0.06, 0.38, 0.71];

function alignObjectToCurve(obj, curve, basis, t, extraRoll = 0, radialOffset = 0) {
  if (!obj) return;
  const pos = curve.getPointAt(t);
  const tan = curve.getTangentAt(t);
  basis.normal.copy(pos).normalize();
  if (radialOffset !== 0) {
    pos.addScaledVector(basis.normal, radialOffset);
  }
  basis.forward.copy(tan).normalize();
  basis.right.crossVectors(basis.normal, basis.forward).normalize();
  basis.up.crossVectors(basis.forward, basis.right).normalize();
  basis.mat.makeBasis(basis.right, basis.up, basis.forward);
  obj.position.copy(pos);
  obj.quaternion.setFromRotationMatrix(basis.mat);
  if (extraRoll !== 0) {
    obj.rotateZ(extraRoll);
  }
}

function TradeArc({ route, startHub, endHub, index, animate }) {
  const mode = route.mode || "sea";
  const tubeMeshRef = useRef(null);
  const craftRef = useRef(null);
  const arrowRefs = useRef([]);
  const markerRefs = useRef([]);

  const basisHelpers = useMemo(
    () => ({
      normal: new THREE.Vector3(),
      forward: new THREE.Vector3(),
      right: new THREE.Vector3(),
      up: new THREE.Vector3(),
      mat: new THREE.Matrix4(),
    }),
    []
  );

  const { curve, tubeGeo, flowMat } = useMemo(() => {
    const c =
      mode === "sea"
        ? buildSeaRouteCurve(route.waypoints, startHub, endHub)
        : buildAirRouteCurve(startHub, endHub);

    const g = new THREE.TubeGeometry(
      c,
      mode === "sea" ? 96 : 64,
      mode === "air" ? 0.008 : 0.0105,
      6,
      false
    );

    const m = createRouteFlowMaterial(
      mode === "air" ? "#38BDF8" : "#D6A84F",
      mode === "air" ? "#E0F2FE" : "#FEF08A",
      mode === "air" ? 0.34 : 0.22,
      mode === "air" ? 4.0 : 5.0
    );

    return { curve: c, tubeGeo: g, flowMat: m };
  }, [route.waypoints, startHub, endHub, mode]);

  useEffect(() => {
    return () => {
      tubeGeo.dispose();
      flowMat.dispose();
    };
  }, [tubeGeo, flowMat]);

  useEffect(() => {
    const initialT = (0.25 + index * 0.17) % 1;
    alignObjectToCurve(craftRef.current, curve, basisHelpers, initialT, 0, mode === "air" ? 0.015 : 0);
    ARROW_OFFSETS.forEach((off, i) => {
      alignObjectToCurve(
        arrowRefs.current[i],
        curve,
        basisHelpers,
        (off + index * 0.11) % 1,
        0,
        mode === "air" ? 0.005 : 0.006
      );
    });
    MARKER_OFFSETS.forEach((off, i) => {
      const mEl = markerRefs.current[i];
      if (mEl) {
        mEl.position.copy(curve.getPointAt((off + index * 0.13) % 1));
      }
    });
  }, [curve, index, mode, basisHelpers]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (tubeMeshRef.current && tubeMeshRef.current.material.uniforms?.uTime) {
      tubeMeshRef.current.material.uniforms.uTime.value = animate
        ? elapsed + index * 0.7
        : 0;
    }

    if (!animate) return;

    const craftSpeed = mode === "air" ? 0.095 : 0.048;
    const craftT = (elapsed * craftSpeed + index * 0.17) % 1;

    // Gentle ocean heave/roll for ships, smooth aerodynamic banking for aircraft
    const roll =
      mode === "sea"
        ? Math.sin(elapsed * 2.2 + index) * 0.055
        : Math.sin(elapsed * 1.4 + index) * 0.11;
    const radialOffset =
      mode === "sea"
        ? Math.sin(elapsed * 2.6 + index) * 0.002
        : 0.015;

    alignObjectToCurve(craftRef.current, curve, basisHelpers, craftT, roll, radialOffset);

    const arrowSpeed = mode === "air" ? 0.16 : 0.09;
    ARROW_OFFSETS.forEach((off, i) => {
      const arrowT = (off + elapsed * arrowSpeed + index * 0.11) % 1;
      alignObjectToCurve(
        arrowRefs.current[i],
        curve,
        basisHelpers,
        arrowT,
        0,
        mode === "air" ? 0.005 : 0.006
      );
    });

    const markerSpeed = mode === "air" ? 0.22 : 0.12;
    MARKER_OFFSETS.forEach((off, i) => {
      const mEl = markerRefs.current[i];
      if (!mEl) return;
      const mt = (off + elapsed * markerSpeed + index * 0.13) % 1;
      mEl.position.copy(curve.getPointAt(mt));
      const pulse = 0.8 + 0.35 * Math.sin(elapsed * 4.5 + i * 1.6);
      mEl.scale.setScalar(pulse);
    });
  });

  const arrowColor = mode === "air" ? "#38BDF8" : "#F59E0B";
  const arrowCore = mode === "air" ? "#E0F2FE" : "#FEF3C7";
  const markerColor = mode === "air" ? "#BAE6FD" : "#FDE68A";

  return (
    <group>
      {/* Animated Curved Directional Route Line */}
      <mesh ref={tubeMeshRef} geometry={tubeGeo} material={flowMat} />

      {/* Glowing 3D Directional Arrows Showing Direction of Travel */}
      {ARROW_OFFSETS.map((off, i) => (
        <group
          key={`arrow-${off}`}
          ref={(el) => {
            arrowRefs.current[i] = el;
          }}
        >
          <DirectionalArrowMesh color={arrowColor} coreColor={arrowCore} />
        </group>
      ))}

      {/* Moving Route Waypoint Markers */}
      {MARKER_OFFSETS.map((off, i) => (
        <mesh
          key={`marker-${off}`}
          ref={(el) => {
            markerRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial
            color={markerColor}
            transparent
            opacity={0.92}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Moving 3D Cargo Ship or Airliner */}
      <group ref={craftRef}>
        {mode === "air" ? <MiniatureAirplaneMesh /> : <MiniatureCargoShipMesh />}
      </group>
    </group>
  );
}

function HubMarker({ hub, active, interactive, onSelectHub, onHoverHub }) {
  const pos = useMemo(() => latLngToVec3(hub.lat, hub.lng, 2.012), [hub.lat, hub.lng]);
  const quat = useMemo(() => {
    const up = new THREE.Vector3(0, 1, 0);
    const normal = pos.clone().normalize();
    return new THREE.Quaternion().setFromUnitVectors(up, normal);
  }, [pos]);

  return (
    <group position={pos} quaternion={quat}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 0]}>
        <ringGeometry args={[active ? 0.055 : 0.04, active ? 0.088 : 0.064, 24]} />
        <meshBasicMaterial
          color={active ? "#FFFFFF" : "#D6A84F"}
          transparent
          opacity={active ? 0.85 : 0.55}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, active ? 0.045 : 0.03, 0]}>
        <cylinderGeometry args={[0.006, 0.01, active ? 0.09 : 0.06, 8]} />
        <meshBasicMaterial color="#D6A84F" transparent opacity={0.85} />
      </mesh>

      <mesh
        position={[0, active ? 0.092 : 0.062, 0]}
        onClick={(e) => {
          if (!onSelectHub) return;
          e.stopPropagation();
          onSelectHub(hub);
        }}
        onPointerOver={(e) => {
          if (onHoverHub) {
            e.stopPropagation();
            onHoverHub(hub);
          }
          if (interactive) document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          if (interactive) document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[active ? 0.044 : 0.032, 14, 14]} />
        <meshBasicMaterial color={active ? "#FFFFFF" : "#F3CA7A"} />
      </mesh>
    </group>
  );
}

function GlobeScene({
  selectedHubId,
  onSelectHub,
  onHoverHub,
  paused,
  interactive,
}) {
  const groupRef = useRef(null);
  const cloudsRef = useRef(null);
  const draggingRef = useRef(false);
  const prevPointerRef = useRef({ x: 0, y: 0 });
  const targetRotRef = useRef({ x: 0.22, y: -2.2 });

  const { dayMap, normalMap, specularMap, cloudsMap, lightsMap } = useEarthTextures();
  const normalScale = useMemo(() => new THREE.Vector2(1.2, 1.2), []);

  const outerAtmosphereMat = useMemo(() => createAtmosphereOuterMaterial(), []);
  const innerAtmosphereMat = useMemo(() => createAtmosphereInnerMaterial(), []);
  const nightLightsMat = useMemo(() => createNightLightsMaterial(lightsMap), [lightsMap]);

  // Custom alpha-tested depth material so sunlit drifting clouds cast soft real shadows onto Earth
  const cloudsDepthMat = useMemo(
    () =>
      new THREE.MeshDepthMaterial({
        depthPacking: THREE.RGBADepthPacking,
        map: cloudsMap,
        alphaTest: 0.44,
      }),
    [cloudsMap]
  );

  useEffect(() => () => outerAtmosphereMat.dispose(), [outerAtmosphereMat]);
  useEffect(() => () => innerAtmosphereMat.dispose(), [innerAtmosphereMat]);
  useEffect(() => () => nightLightsMat.dispose(), [nightLightsMat]);
  useEffect(() => () => cloudsDepthMat.dispose(), [cloudsDepthMat]);

  const routePairs = useMemo(
    () =>
      TRADE_ROUTES.map((route) => ({
        route,
        from: TRADE_HUBS.find((h) => h.id === route.from),
        to: TRADE_HUBS.find((h) => h.id === route.to),
      })).filter((pair) => pair.from && pair.to),
    []
  );

  useFrame((state, delta) => {
    const aspect = state.size.width / Math.max(1, state.size.height);
    const fitZ = Math.max(6.45, 6.45 / Math.max(0.55, aspect));
    if (Math.abs(state.camera.position.z - fitZ) > 0.04) {
      state.camera.position.z = fitZ;
      state.camera.updateProjectionMatrix();
    }

    if (!groupRef.current) return;
    if (!paused && !draggingRef.current) {
      targetRotRef.current.y += delta * 0.11;
    }
    groupRef.current.rotation.y +=
      (targetRotRef.current.y - groupRef.current.rotation.y) * 0.1;
    groupRef.current.rotation.x +=
      (targetRotRef.current.x - groupRef.current.rotation.x) * 0.1;
    if (cloudsRef.current && !paused) {
      cloudsRef.current.rotation.y += delta * 0.022;
    }
  });

  const handlePointerDown = (e) => {
    if (!interactive) return;
    draggingRef.current = true;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  useEffect(() => {
    if (!interactive) return;
    const handlePointerMove = (e) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - prevPointerRef.current.x;
      const dy = e.clientY - prevPointerRef.current.y;
      prevPointerRef.current = { x: e.clientX, y: e.clientY };
      targetRotRef.current.y += dx * 0.007;
      targetRotRef.current.x = Math.max(
        -0.75,
        Math.min(0.75, targetRotRef.current.x + dy * 0.005)
      );
    };
    const handlePointerUp = () => {
      draggingRef.current = false;
    };
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [interactive]);

  return (
    <>
      <StarfieldBackdrop />

      <group
        ref={groupRef}
        rotation={[0.22, -2.2, 0.18]}
        onPointerDown={handlePointerDown}
      >
        {/* High-Res NASA Blue Marble Earth Surface receiving real cloud & aircraft shadows */}
        <mesh receiveShadow>
          <sphereGeometry args={[EARTH_RADIUS, 96, 96]} />
          <meshPhongMaterial
            map={dayMap}
            normalMap={normalMap}
            normalScale={normalScale}
            specularMap={specularMap}
            specular="#68B5FF"
            shininess={30}
          />
        </mesh>

        {/* Night Hemisphere City Lights along Dusk/Dawn Terminator */}
        <mesh material={nightLightsMat}>
          <sphereGeometry args={[2.004, 72, 72]} />
        </mesh>

        {/* Independent Drifting Satellite Cloud Layer casting soft cloud shadows */}
        <mesh ref={cloudsRef} castShadow customDepthMaterial={cloudsDepthMat}>
          <sphereGeometry args={[2.028, 72, 72]} />
          <meshLambertMaterial
            map={cloudsMap}
            transparent
            opacity={0.78}
            depthWrite={false}
          />
        </mesh>

        {/* Inner Rayleigh Horizon Atmospheric Haze */}
        <mesh material={innerAtmosphereMat}>
          <sphereGeometry args={[2.012, 64, 64]} />
        </mesh>

        {/* Outer Fresnel Space Atmosphere Glow */}
        <mesh material={outerAtmosphereMat} scale={[1.075, 1.075, 1.075]}>
          <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
        </mesh>

        {/* Ocean Shipping Lanes & Air Corridors with Directional Arrows & Craft */}
        {routePairs.map(({ route, from, to }, idx) => (
          <TradeArc
            key={route.id || `${from.id}-${to.id}-${route.mode}`}
            route={route}
            startHub={from}
            endHub={to}
            index={idx}
            animate={!paused}
          />
        ))}

        {/* Interactive Grounded Port & Hub Beacons */}
        {TRADE_HUBS.map((hub) => (
          <HubMarker
            key={hub.id}
            hub={hub}
            active={selectedHubId === hub.id}
            interactive={interactive}
            onSelectHub={onSelectHub}
            onHoverHub={onHoverHub}
          />
        ))}
      </group>
    </>
  );
}

class CanvasErrorBoundary extends Component {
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

function GlobeCanvas({
  className = "",
  selectedHubId = "chennai",
  onSelectHub,
  onHoverHub,
  paused = false,
  interactive = true,
}) {
  const containerRef = useRef(null);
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
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallbackUI = (
    <div className="flex h-full w-full items-center justify-center rounded-full border border-[#5CB3FF]/35 bg-radial from-[#155EA3]/60 via-[#0E4A84] to-[#091122] p-8 text-center text-white">
      <div>
        <p className="font-editorial text-2xl text-[#D6A84F]">
          GlobalTrade Earth Network
        </p>
        <p className="mt-2 text-xs text-slate-200">
          Air &amp; Sea Corridors · Active Global Routes
        </p>
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${interactive ? "cursor-grab active:cursor-grabbing" : ""} ${className}`}
      aria-label="Interactive photorealistic 3D Earth globe showing ocean shipping lanes and air freight routes"
    >
      <CanvasErrorBoundary fallback={fallbackUI}>
        <Suspense fallback={fallbackUI}>
          <Canvas
            dpr={[1, 2]}
            shadows
            camera={{ position: [0, 0, 6.6], fov: 44 }}
            frameloop={inView ? "always" : "demand"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.08,
            }}
          >
            <ambientLight intensity={0.42} color="#B8D4F5" />
            <hemisphereLight
              skyColor="#8CC4FF"
              groundColor="#0A192F"
              intensity={0.35}
            />
            <directionalLight
              position={[6, 2.8, 5]}
              intensity={2.75}
              color="#FFF6E5"
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-camera-left={-3.2}
              shadow-camera-right={3.2}
              shadow-camera-top={3.2}
              shadow-camera-bottom={-3.2}
              shadow-camera-near={1}
              shadow-camera-far={16}
              shadow-bias={-0.0004}
              shadow-normalBias={0.035}
            />
            <directionalLight
              position={[-5, -2, -4]}
              intensity={0.38}
              color="#1E40AF"
            />
            <GlobeScene
              selectedHubId={selectedHubId}
              onSelectHub={onSelectHub}
              onHoverHub={onHoverHub}
              paused={paused || reducedMotion || !inView}
              interactive={interactive}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}

export default GlobeCanvas;
