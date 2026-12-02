import { useMemo } from "react";
import * as THREE from "three";

function buildAirplaneGeometries() {
  // Smooth widebody cargo fuselage (revolved around +Y; rotated +90 deg X so +Y -> +Z nose)
  const fuselageProfile = [
    new THREE.Vector2(0.0, -0.145),
    new THREE.Vector2(0.005, -0.13),
    new THREE.Vector2(0.011, -0.095),
    new THREE.Vector2(0.017, -0.055),
    new THREE.Vector2(0.022, -0.01),
    new THREE.Vector2(0.0225, 0.055),
    new THREE.Vector2(0.021, 0.09),
    new THREE.Vector2(0.0155, 0.116),
    new THREE.Vector2(0.0085, 0.134),
    new THREE.Vector2(0.0, 0.144),
  ];
  const fuselageGeo = new THREE.LatheGeometry(fuselageProfile, 18);

  // Tapered swept wings (+Y = forward/+Z, +X = span) rotated +90 deg X
  const createWingGeo = (side) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.045);
    s.lineTo(side * 0.155, -0.042);
    s.lineTo(side * 0.158, -0.062);
    s.lineTo(0, -0.018);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.0045,
      bevelEnabled: true,
      bevelThickness: 0.0012,
      bevelSize: 0.0015,
      bevelSegments: 2,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  // Sculpted sharklet wingtips
  const createWingletGeo = () => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(-0.018, 0.022);
    s.lineTo(-0.028, 0.022);
    s.lineTo(-0.014, 0);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.003,
      bevelEnabled: false,
    });
    geo.translate(0, 0, -0.0015);
    geo.rotateY(-Math.PI / 2);
    return geo;
  };

  // Horizontal tailplanes
  const createTailplaneGeo = (side) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.016);
    s.lineTo(side * 0.056, -0.016);
    s.lineTo(side * 0.056, -0.028);
    s.lineTo(0, -0.014);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.0032,
      bevelEnabled: true,
      bevelThickness: 0.0008,
      bevelSize: 0.0008,
      bevelSegments: 1,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  // Sculpted dorsal vertical stabilizer fin
  const finShape = new THREE.Shape();
  finShape.moveTo(0.018, 0);
  finShape.lineTo(-0.028, 0.064);
  finShape.lineTo(-0.052, 0.064);
  finShape.lineTo(-0.032, 0);
  finShape.closePath();

  const tailFinGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.0045,
    bevelEnabled: true,
    bevelThickness: 0.001,
    bevelSize: 0.001,
    bevelSegments: 1,
  });
  tailFinGeo.translate(0, 0, -0.00225);
  tailFinGeo.rotateY(-Math.PI / 2);

  // High-bypass turbofan nacelle cowling
  const engineProfile = [
    new THREE.Vector2(0.004, -0.02),
    new THREE.Vector2(0.0075, -0.016),
    new THREE.Vector2(0.0105, -0.002),
    new THREE.Vector2(0.0108, 0.015),
    new THREE.Vector2(0.009, 0.021),
    new THREE.Vector2(0.0065, 0.02),
  ];
  const engineGeo = new THREE.LatheGeometry(engineProfile, 14);

  return {
    fuselageGeo,
    leftWingGeo: createWingGeo(-1),
    rightWingGeo: createWingGeo(1),
    wingletGeo: createWingletGeo(),
    leftTailGeo: createTailplaneGeo(-1),
    rightTailGeo: createTailplaneGeo(1),
    tailFinGeo,
    engineGeo,
  };
}

function buildCargoShipGeometries() {
  // Asymmetric real ship planform: pointed flared bow (+Z / shape.y > 0) -> wide parallel midbody -> rounded transom stern
  const createHullLayer = (halfBeam, lengthScale, depth, bevel = true) => {
    const s = new THREE.Shape();
    const bowTip = 0.145 * lengthScale;
    const bowShoulder = 0.088 * lengthScale;
    const sternShoulder = -0.082 * lengthScale;
    const sternTransom = -0.118 * lengthScale;

    s.moveTo(0, bowTip);
    s.quadraticCurveTo(halfBeam * 0.78, bowShoulder + 0.028, halfBeam, bowShoulder - 0.02);
    s.lineTo(halfBeam, sternShoulder);
    s.quadraticCurveTo(halfBeam * 0.92, sternTransom, halfBeam * 0.56, sternTransom);
    s.lineTo(-halfBeam * 0.56, sternTransom);
    s.quadraticCurveTo(-halfBeam * 0.92, sternTransom, -halfBeam, sternShoulder);
    s.lineTo(-halfBeam, bowShoulder - 0.02);
    s.quadraticCurveTo(-halfBeam * 0.78, bowShoulder + 0.028, 0, bowTip);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: bevel,
      bevelThickness: bevel ? 0.0025 : 0,
      bevelSize: bevel ? 0.002 : 0,
      bevelSegments: bevel ? 2 : 1,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  };

  return {
    lowerOxideHullGeo: createHullLayer(0.032, 0.96, 0.012, true),
    mainNavyHullGeo: createHullLayer(0.035, 1.0, 0.017, true),
    deckTrimGeo: createHullLayer(0.0345, 0.99, 0.003, false),
  };
}

let cachedAirGeo = null;
function getAirGeos() {
  if (!cachedAirGeo) cachedAirGeo = buildAirplaneGeometries();
  return cachedAirGeo;
}

let cachedShipGeo = null;
function getShipGeos() {
  if (!cachedShipGeo) cachedShipGeo = buildCargoShipGeometries();
  return cachedShipGeo;
}

/**
 * Scale-model widebody twin-engine cargo airliner oriented nose-forward (+Z) and dorsal-up (+Y).
 */
export function MiniatureAirplaneMesh() {
  const g = useMemo(() => getAirGeos(), []);

  return (
    <group scale={[1.18, 1.18, 1.18]}>
      {/* Sculpted Fuselage */}
      <mesh geometry={g.fuselageGeo} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <meshStandardMaterial color="#F8FAFC" metalness={0.32} roughness={0.22} />
      </mesh>

      {/* Gold Belly / Cargo Nose Trim Band */}
      <mesh position={[0, -0.004, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.023, 0.023, 0.145, 16, 1, true]} />
        <meshStandardMaterial color="#D6A84F" metalness={0.45} roughness={0.28} />
      </mesh>

      {/* Wrap-Around Dark Flight-Deck Cockpit Windshield */}
      <mesh position={[0, 0.0105, 0.104]} rotation={[0.42, 0, 0]}>
        <cylinderGeometry args={[0.0155, 0.0175, 0.011, 12, 1, false, -0.85, 1.7]} />
        <meshStandardMaterial color="#091122" metalness={0.75} roughness={0.12} />
      </mesh>

      {/* Swept Tapered Main Wings with subtle upward Dihedral */}
      <mesh geometry={g.rightWingGeo} position={[0.012, -0.003, 0.005]} rotation={[0, 0, 0.055]} castShadow>
        <meshStandardMaterial color="#E2E8F0" metalness={0.32} roughness={0.28} />
      </mesh>
      <mesh geometry={g.leftWingGeo} position={[-0.012, -0.003, 0.005]} rotation={[0, 0, -0.055]} castShadow>
        <meshStandardMaterial color="#E2E8F0" metalness={0.32} roughness={0.28} />
      </mesh>

      {/* Canting Wingtip Sharklets */}
      <mesh geometry={g.wingletGeo} position={[0.163, 0.004, -0.044]} rotation={[0, 0, -0.22]} castShadow>
        <meshStandardMaterial color="#101C35" metalness={0.3} roughness={0.35} />
      </mesh>
      <mesh geometry={g.wingletGeo} position={[-0.163, 0.004, -0.044]} rotation={[0, 0, 0.22]} castShadow>
        <meshStandardMaterial color="#101C35" metalness={0.3} roughness={0.35} />
      </mesh>

      {/* High-Bypass Underwing Turbofan Nacelles (Left & Right) */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.062, -0.013, 0.016]}>
          {/* Engine Pylon */}
          <mesh position={[0, 0.011, -0.006]} castShadow>
            <boxGeometry args={[0.005, 0.012, 0.026]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.4} roughness={0.35} />
          </mesh>
          {/* Cowling Body */}
          <mesh geometry={g.engineGeo} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <meshStandardMaterial color="#F1F5F9" metalness={0.4} roughness={0.25} />
          </mesh>
          {/* Metallic Intake Lip */}
          <mesh position={[0, 0, 0.019]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.0085, 0.0018, 8, 16]} />
            <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.18} />
          </mesh>
          {/* Dark Fan Core + Spinner */}
          <mesh position={[0, 0, 0.017]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.0075, 0.0075, 0.004, 12]} />
            <meshStandardMaterial color="#0F172A" metalness={0.5} roughness={0.4} />
          </mesh>
          {/* Soft Engine Contrail */}
          <mesh position={[0, 0, -0.11]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.0008, 0.0055, 0.18, 6]} />
            <meshBasicMaterial color="#E0F2FE" transparent opacity={0.42} depthWrite={false} />
          </mesh>
        </group>
      ))}

      {/* Swept Horizontal Stabilizers */}
      <mesh geometry={g.rightTailGeo} position={[0.004, 0.005, -0.108]} rotation={[0, 0, 0.06]} castShadow>
        <meshStandardMaterial color="#E2E8F0" metalness={0.28} roughness={0.32} />
      </mesh>
      <mesh geometry={g.leftTailGeo} position={[-0.004, 0.005, -0.108]} rotation={[0, 0, -0.06]} castShadow>
        <meshStandardMaterial color="#E2E8F0" metalness={0.28} roughness={0.32} />
      </mesh>

      {/* Navy Vertical Tail Fin + Gold Corporate Crest */}
      <mesh geometry={g.tailFinGeo} position={[0, 0.011, -0.1]} castShadow>
        <meshStandardMaterial color="#101C35" metalness={0.3} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.044, -0.125]} rotation={[-0.45, 0, 0]}>
        <boxGeometry args={[0.0056, 0.014, 0.022]} />
        <meshStandardMaterial color="#D6A84F" metalness={0.45} roughness={0.25} />
      </mesh>

      {/* Navigation Strobe & Anti-Collision Beacons */}
      <mesh position={[-0.163, 0.012, -0.052]}>
        <sphereGeometry args={[0.0055, 6, 6]} />
        <meshBasicMaterial color="#F87171" toneMapped={false} />
      </mesh>
      <mesh position={[0.163, 0.012, -0.052]}>
        <sphereGeometry args={[0.0055, 6, 6]} />
        <meshBasicMaterial color="#34D399" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.023, 0.025]}>
        <sphereGeometry args={[0.005, 6, 6]} />
        <meshBasicMaterial color="#EF4444" toneMapped={false} />
      </mesh>
    </group>
  );
}

const CONTAINER_STACKS = [
  // Forward Bay 1
  { pos: [-0.017, 0.036, 0.056], size: [0.013, 0.013, 0.038], color: "#D6A84F" },
  { pos: [0.0, 0.036, 0.056], size: [0.013, 0.013, 0.038], color: "#1D4ED8" },
  { pos: [0.017, 0.036, 0.056], size: [0.013, 0.013, 0.038], color: "#C2410C" },
  { pos: [-0.0085, 0.05, 0.056], size: [0.013, 0.013, 0.036], color: "#0F766E" },
  { pos: [0.0085, 0.05, 0.056], size: [0.013, 0.013, 0.036], color: "#B91C1C" },
  // Midship Bay 2 (High Triple Stack)
  { pos: [-0.019, 0.036, 0.011], size: [0.013, 0.013, 0.042], color: "#1E40AF" },
  { pos: [0.0, 0.036, 0.011], size: [0.013, 0.013, 0.042], color: "#D6A84F" },
  { pos: [0.019, 0.036, 0.011], size: [0.013, 0.013, 0.042], color: "#0D9488" },
  { pos: [-0.019, 0.05, 0.011], size: [0.013, 0.013, 0.042], color: "#EA580C" },
  { pos: [0.0, 0.05, 0.011], size: [0.013, 0.013, 0.042], color: "#475569" },
  { pos: [0.019, 0.05, 0.011], size: [0.013, 0.013, 0.042], color: "#D6A84F" },
  { pos: [-0.009, 0.063, 0.011], size: [0.013, 0.012, 0.038], color: "#2563EB" },
  { pos: [0.009, 0.063, 0.011], size: [0.013, 0.012, 0.038], color: "#B91C1C" },
  // Aft Bay 3
  { pos: [-0.017, 0.036, -0.034], size: [0.013, 0.013, 0.038], color: "#0F766E" },
  { pos: [0.0, 0.036, -0.034], size: [0.013, 0.013, 0.038], color: "#EA580C" },
  { pos: [0.017, 0.036, -0.034], size: [0.013, 0.013, 0.038], color: "#1E40AF" },
  { pos: [0.0, 0.05, -0.034], size: [0.015, 0.012, 0.036], color: "#D6A84F" },
];

/**
 * Scale-model Panamax ocean container freighter oriented bow-forward (+Z) and deck-up (+Y),
 * with flared bow, bulbous bow, multi-tier bridge wings, stacked TEU bays, and stern V-wake.
 */
export function MiniatureCargoShipMesh() {
  const g = useMemo(() => getShipGeos(), []);

  return (
    <group scale={[1.18, 1.18, 1.18]}>
      {/* Red Oxide Lower Waterline Hull */}
      <mesh geometry={g.lowerOxideHullGeo} position={[0, 0.012, 0]} castShadow>
        <meshStandardMaterial color="#8B2628" roughness={0.48} />
      </mesh>

      {/* Bulbous Bow Protrusion */}
      <mesh position={[0, 0.006, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.0065, 0.014, 6, 10]} />
        <meshStandardMaterial color="#8B2628" roughness={0.45} />
      </mesh>

      {/* Main Deep Navy Freeboard Hull */}
      <mesh geometry={g.mainNavyHullGeo} position={[0, 0.028, 0]} castShadow>
        <meshStandardMaterial color="#0E1B33" metalness={0.28} roughness={0.38} />
      </mesh>

      {/* Crisp Deck Coaming Trim & Forecastle Breakwater */}
      <mesh geometry={g.deckTrimGeo} position={[0, 0.03, 0]}>
        <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.035, 0.1]} castShadow>
        <boxGeometry args={[0.034, 0.008, 0.026]} />
        <meshStandardMaterial color="#1B2E52" roughness={0.4} />
      </mesh>

      {/* Multi-Tiered Aft Navigation Bridge Superstructure */}
      <mesh position={[0, 0.044, -0.072]} castShadow>
        <boxGeometry args={[0.052, 0.028, 0.028]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.064, -0.07]} castShadow>
        <boxGeometry args={[0.046, 0.014, 0.022]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
      </mesh>
      {/* Full-Width Navigation Bridge Wings */}
      <mesh position={[0, 0.074, -0.067]} castShadow>
        <boxGeometry args={[0.072, 0.007, 0.014]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.28} />
      </mesh>
      {/* Dark Wrap-Around Bridge Windows */}
      <mesh position={[0, 0.074, -0.0595]}>
        <boxGeometry args={[0.048, 0.004, 0.002]} />
        <meshStandardMaterial color="#0F172A" metalness={0.65} roughness={0.18} />
      </mesh>
      {/* Radar Scanner Mast & Gold Funnel */}
      <mesh position={[0, 0.089, -0.07]}>
        <cylinderGeometry args={[0.0025, 0.0035, 0.024, 6]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.098, -0.07]}>
        <boxGeometry args={[0.018, 0.0025, 0.003]} />
        <meshStandardMaterial color="#F8FAFC" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.059, -0.092]} rotation={[-0.14, 0, 0]} castShadow>
        <cylinderGeometry args={[0.0075, 0.0095, 0.026, 10]} />
        <meshStandardMaterial color="#D6A84F" metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.071, -0.0935]} rotation={[-0.14, 0, 0]}>
        <cylinderGeometry args={[0.0078, 0.0078, 0.005, 10]} />
        <meshStandardMaterial color="#0F172A" roughness={0.6} />
      </mesh>

      {/* Individually Stacked Intermodal TEU Cargo Containers */}
      {CONTAINER_STACKS.map((box, idx) => (
        <mesh key={idx} position={box.pos} castShadow>
          <boxGeometry args={box.size} />
          <meshStandardMaterial color={box.color} roughness={0.42} metalness={0.12} />
        </mesh>
      ))}

      {/* Bow Foam Crest + Shimmering V-Wake */}
      <mesh position={[0, 0.003, 0.146]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.016, 10]} />
        <meshBasicMaterial color="#E0F2FE" transparent opacity={0.48} depthWrite={false} />
      </mesh>
      <mesh position={[-0.026, 0.002, -0.178]} rotation={[-Math.PI / 2, 0, 0.22]}>
        <planeGeometry args={[0.012, 0.15]} />
        <meshBasicMaterial
          color="#BAE6FD"
          transparent
          opacity={0.44}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0.026, 0.002, -0.178]} rotation={[-Math.PI / 2, 0, -0.22]}>
        <planeGeometry args={[0.012, 0.15]} />
        <meshBasicMaterial
          color="#BAE6FD"
          transparent
          opacity={0.44}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
