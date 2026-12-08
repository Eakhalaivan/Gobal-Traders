import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const YARD_COLORS = [
  "#D6A84F",
  "#1D4ED8",
  "#B91C1C",
  "#0F766E",
  "#C2410C",
  "#334155",
];

/**
 * Shared 40ft corrugated-style shipping container geometry & materials.
 */
export function ShippingContainerMesh({
  color = "#D6A84F",
  highlight = false,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = [1, 1, 1],
}) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.44, 0.44]} />
        <meshStandardMaterial
          color={color}
          roughness={0.38}
          metalness={0.22}
          emissive={highlight ? "#38BDF8" : "#000000"}
          emissiveIntensity={highlight ? 0.45 : 0}
        />
      </mesh>
      {/* Corner ISO Castings & Gold Seal Accent */}
      <mesh position={[0, 0.225, 0]}>
        <boxGeometry args={[0.93, 0.018, 0.45]} />
        <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
}

/**
 * Reusable Articulated Terminal Container Truck (Cab + Flatbed Chassis + Wheels).
 */
export function TerminalTruckMesh({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  cabColor = "#F8FAFC",
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Cab */}
      <mesh position={[0.56, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.36, 0.44]} />
        <meshStandardMaterial color={cabColor} roughness={0.32} metalness={0.25} />
      </mesh>
      {/* Windshield */}
      <mesh position={[0.755, 0.34, 0]}>
        <boxGeometry args={[0.02, 0.16, 0.36]} />
        <meshStandardMaterial color="#091122" metalness={0.85} roughness={0.12} />
      </mesh>
      {/* Flatbed Chassis */}
      <mesh position={[-0.22, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.08, 0.42]} />
        <meshStandardMaterial color="#1E293B" metalness={0.45} roughness={0.5} />
      </mesh>
      {/* Wheels */}
      {[
        [0.54, 0.09, 0.22],
        [0.54, 0.09, -0.22],
        [-0.45, 0.09, 0.22],
        [-0.45, 0.09, -0.22],
        [-0.68, 0.09, 0.22],
        [-0.68, 0.09, -0.22],
      ].map(([wx, wy, wz], idx) => (
        <mesh
          key={`wheel-${idx}`}
          position={[wx, wy, wz]}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.09, 0.09, 0.06, 12]} />
          <meshStandardMaterial color="#0F172A" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Instanced container yard stacks for high performance (single draw call per port).
 */
function InstancedContainerYard({ originX, originZ }) {
  const meshRef = useRef(null);
  const count = 30;

  useEffect(() => {
    const inst = meshRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let idx = 0;

    for (let row = 0; row < 3; row += 1) {
      for (let col = 0; col < 5; col += 1) {
        const tiers = (row + col) % 2 === 0 ? 2 : 2;
        for (let tier = 0; tier < tiers; tier += 1) {
          if (idx >= count) break;
          dummy.position.set(
            originX + (col - 2) * 1.15,
            0.46 + tier * 0.45,
            originZ + (row - 1) * 0.65
          );
          dummy.updateMatrix();
          inst.setMatrixAt(idx, dummy.matrix);
          color.set(YARD_COLORS[(row * 5 + col + tier) % YARD_COLORS.length]);
          inst.setColorAt(idx, color);
          idx += 1;
        }
      }
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, [originX, originZ]);

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} castShadow receiveShadow>
      <boxGeometry args={[0.92, 0.42, 0.44]} />
      <meshStandardMaterial roughness={0.42} metalness={0.18} />
    </instancedMesh>
  );
}

/**
 * Reusable Seaport Terminal Quay with Concrete Pier, Warehouse, Floodlights & Yard.
 */
export function PortTerminal({
  centerX = -17.2,
  warehouseSide = -1,
  labelAccent = "#38BDF8",
  showSecondaryCrane = true,
}) {
  return (
    <group>
      {/* Main Concrete Deep-Water Quay Deck */}
      <mesh position={[centerX, 0.14, -4.8]} receiveShadow castShadow>
        <boxGeometry args={[12.5, 0.56, 8.6]} />
        <meshStandardMaterial color="#334155" roughness={0.85} metalness={0.08} />
      </mesh>
      {/* Quay Coping & Safety Yellow/Gold Edge Line */}
      <mesh position={[centerX, 0.43, -0.58]} receiveShadow>
        <boxGeometry args={[12.5, 0.03, 0.16]} />
        <meshStandardMaterial color="#D6A84F" roughness={0.5} />
      </mesh>
      {/* Terminal Access Road Marking */}
      <mesh position={[centerX, 0.43, -3.5]} receiveShadow>
        <boxGeometry args={[12.4, 0.02, 1.4]} />
        <meshStandardMaterial color="#1E293B" roughness={0.9} />
      </mesh>

      {/* Rubber Dock Fenders & Mooring Bollards along Berth Edge */}
      {[-4.2, -2.1, 0, 2.1, 4.2].map((dx) => (
        <group key={`bollard-${dx}`} position={[centerX + dx, 0.46, -0.72]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.08, 0.1, 0.22, 10]} />
            <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.32, 0.26]}>
            <boxGeometry args={[0.35, 0.28, 0.14]} />
            <meshStandardMaterial color="#090D16" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Terminal Logistics Warehouse Building */}
      <group position={[centerX + warehouseSide * 4.1, 0.42, -6.9]}>
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 1.3, 2.2]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.65} />
        </mesh>
        <mesh position={[0, 1.34, 0]} castShadow>
          <boxGeometry args={[3.76, 0.1, 2.36]} />
          <meshStandardMaterial color="#101C35" metalness={0.35} roughness={0.45} />
        </mesh>
        {/* Illuminated Warehouse Bay Doors */}
        {[-1.1, 0, 1.1].map((bx) => (
          <mesh key={`door-${bx}`} position={[bx, 0.42, 1.11]}>
            <boxGeometry args={[0.68, 0.72, 0.04]} />
            <meshStandardMaterial
              color="#0F172A"
              emissive={labelAccent}
              emissiveIntensity={0.28}
            />
          </mesh>
        ))}
      </group>

      {/* High-Mast Port Floodlight Towers */}
      {[-4.8, 4.8].map((lx) => (
        <group key={`mast-${lx}`} position={[centerX + lx, 0.42, -7.8]}>
          <mesh position={[0, 1.8, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.08, 3.6, 8]} />
            <meshStandardMaterial color="#94A3B8" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 3.65, 0.08]}>
            <boxGeometry args={[0.42, 0.12, 0.16]} />
            <meshBasicMaterial color="#FEF9C3" toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Secondary Background STS Crane for Seaport Realism */}
      {showSecondaryCrane && (
        <group position={[centerX - warehouseSide * 3.4, 0.42, -1.6]}>
          <mesh position={[-0.65, 1.6, 0]} castShadow>
            <boxGeometry args={[0.18, 3.2, 0.18]} />
            <meshStandardMaterial color="#1E3A8A" roughness={0.45} />
          </mesh>
          <mesh position={[0.65, 1.6, 0]} castShadow>
            <boxGeometry args={[0.18, 3.2, 0.18]} />
            <meshStandardMaterial color="#1E3A8A" roughness={0.45} />
          </mesh>
          <mesh position={[0, 3.25, 0.85]} castShadow>
            <boxGeometry args={[1.5, 0.24, 3.8]} />
            <meshStandardMaterial color="#D6A84F" roughness={0.4} metalness={0.25} />
          </mesh>
        </group>
      )}

      {/* Instanced Container Yard Stacks */}
      <InstancedContainerYard originX={centerX - warehouseSide * 1.1} originZ={-6.3} />
    </group>
  );
}

/**
 * Large Continuous PBR Reflective Ocean Surface with Animated Multi-Wave Swells.
 */
export function OceanWater({ animate = true, isMobile = false }) {
  const timeUniform = useRef({ value: 0 });
  const matRef = useRef(null);

  const waterGeo = useMemo(
    () =>
      isMobile
        ? new THREE.PlaneGeometry(76, 36, 72, 40)
        : new THREE.PlaneGeometry(76, 36, 128, 72),
    [isMobile]
  );

  useEffect(() => () => waterGeo.dispose(), [waterGeo]);

  useEffect(() => {
    const mat = matRef.current;
    if (!mat) return;
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = timeUniform.current;

      shader.vertexShader =
        `
        uniform float uTime;
        float oceanWave(vec2 p, float t) {
          float w = 0.0;
          w += sin(p.x * 0.55 + t * 1.25 + p.y * 0.22) * 0.06;
          w += sin(p.x * -0.38 + p.y * 0.78 + t * 1.05) * 0.042;
          w += sin((p.x + p.y) * 1.25 - t * 1.85) * 0.02;
          return w;
        }
      ` + shader.vertexShader;

      shader.vertexShader = shader.vertexShader.replace(
        "#include <beginnormal_vertex>",
        `
          float eps = 0.16;
          float hC = oceanWave(position.xy, uTime);
          float hX = oceanWave(position.xy + vec2(eps, 0.0), uTime);
          float hY = oceanWave(position.xy + vec2(0.0, eps), uTime);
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
    <mesh geometry={waterGeo} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <meshStandardMaterial
        ref={matRef}
        color="#092A4F"
        roughness={0.14}
        metalness={0.64}
        envMapIntensity={1.45}
      />
    </mesh>
  );
}
