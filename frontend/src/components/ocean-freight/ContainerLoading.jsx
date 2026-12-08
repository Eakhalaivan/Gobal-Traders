import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ORIGIN_QUAY_X } from "./oceanFreightData";
import { ShippingContainerMesh, TerminalTruckMesh } from "./PortEnvironment";

const LOAD_CONTAINERS = [
  { color: "#D6A84F", shipSlot: [ORIGIN_QUAY_X + 0.85, 0.78, 1.2] },
  { color: "#2563EB", shipSlot: [ORIGIN_QUAY_X + 0.85, 0.78, 1.66] },
  { color: "#0D9488", shipSlot: [ORIGIN_QUAY_X + 0.85, 0.78, 0.74] },
];

/**
 * Stage 1 (progress 0.00 -> 0.22):
 * Terminal truck enters Chennai Port, STS gantry crane lowers spreader,
 * hoists 40ft FCL containers sequentially, traverses over docked ship,
 * and lowers & locks them onto the vessel bay.
 */
function ContainerLoading({ progressRef, onLoadedCountChange }) {
  const truckRef = useRef(null);
  const trolleyRef = useRef(null);
  const spreaderRef = useRef(null);
  const cableLeftRef = useRef(null);
  const cableRightRef = useRef(null);
  const activeBoxRef = useRef(null);
  const lastReportedCount = useRef(-1);

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);

    // Stage 1 runs across 0.00 -> 0.22 (3 sequential container cycles)
    const stageNorm = THREE.MathUtils.clamp(p / 0.22, 0, 1);
    const cycleFloat = stageNorm * 3;
    const activeIdx = Math.min(2, Math.floor(cycleFloat));
    const localT = stageNorm >= 1 ? 1 : cycleFloat - activeIdx;

    // Report how many containers are locked onto the vessel (0..3) cleanly
    const completedCount =
      stageNorm >= 1
        ? 3
        : Math.min(3, activeIdx + (localT >= 0.88 ? 1 : 0));

    if (completedCount !== lastReportedCount.current) {
      lastReportedCount.current = completedCount;
      if (onLoadedCountChange) onLoadedCountChange(completedCount);
    }

    // Crane & Truck kinematics within each container cycle (0..1)
    let truckX = ORIGIN_QUAY_X;
    let trolleyZ = -3.5;
    let spreaderY = 3.2;
    let boxVisible = true;
    let boxPos = [ORIGIN_QUAY_X - 0.15, 0.84, -3.5];

    if (stageNorm >= 1) {
      // Stage 1 complete: truck exits apron, crane parks safely
      truckX = ORIGIN_QUAY_X - 6.5;
      trolleyZ = -2.2;
      spreaderY = 3.4;
      boxVisible = false;
    } else if (localT < 0.2) {
      // 1. Truck drives into loading apron from left
      const u = localT / 0.2;
      const easeU = 1 - Math.pow(1 - u, 2);
      truckX = THREE.MathUtils.lerp(ORIGIN_QUAY_X - 5.5, ORIGIN_QUAY_X, easeU);
      trolleyZ = -3.5;
      spreaderY = 3.2;
      boxPos = [truckX - 0.15, 0.84, -3.5];
    } else if (localT < 0.36) {
      // 2. Crane spreader lowers onto truck container
      const u = (localT - 0.2) / 0.16;
      truckX = ORIGIN_QUAY_X;
      trolleyZ = -3.5;
      spreaderY = THREE.MathUtils.lerp(3.2, 1.12, u);
      boxPos = [ORIGIN_QUAY_X - 0.15, 0.84, -3.5];
    } else if (localT < 0.52) {
      // 3. Spreader locks & hoists 40ft container skyward
      const u = (localT - 0.36) / 0.16;
      truckX = ORIGIN_QUAY_X;
      trolleyZ = -3.5;
      spreaderY = THREE.MathUtils.lerp(1.12, 3.25, u);
      boxPos = [ORIGIN_QUAY_X - 0.15, spreaderY - 0.28, -3.5];
    } else if (localT < 0.72) {
      // 4. Crane trolley traverses out over docked ship bay
      const u = (localT - 0.52) / 0.2;
      const easeU = u * u * (3 - 2 * u);
      const targetSlotZ = LOAD_CONTAINERS[activeIdx].shipSlot[2];
      truckX = ORIGIN_QUAY_X;
      trolleyZ = THREE.MathUtils.lerp(-3.5, targetSlotZ, easeU);
      spreaderY = 3.25;
      boxPos = [
        THREE.MathUtils.lerp(ORIGIN_QUAY_X - 0.15, ORIGIN_QUAY_X + 0.85, easeU),
        spreaderY - 0.28,
        trolleyZ,
      ];
    } else if (localT < 0.88) {
      // 5. Lower container onto ship deck bay
      const u = (localT - 0.72) / 0.16;
      const targetSlot = LOAD_CONTAINERS[activeIdx].shipSlot;
      truckX = ORIGIN_QUAY_X;
      trolleyZ = targetSlot[2];
      spreaderY = THREE.MathUtils.lerp(3.25, targetSlot[1] + 0.28, u);
      boxPos = [targetSlot[0], spreaderY - 0.28, targetSlot[2]];
    } else {
      // 6. Spreader releases & retracts while container stays locked on ship
      const u = (localT - 0.88) / 0.12;
      const targetSlot = LOAD_CONTAINERS[activeIdx].shipSlot;
      truckX = ORIGIN_QUAY_X;
      trolleyZ = THREE.MathUtils.lerp(targetSlot[2], -3.5, u);
      spreaderY = THREE.MathUtils.lerp(targetSlot[1] + 0.28, 3.2, u);
      boxVisible = false;
    }

    if (truckRef.current) {
      truckRef.current.position.set(truckX, 0.43, -3.5);
    }

    if (trolleyRef.current) {
      trolleyRef.current.position.set(ORIGIN_QUAY_X + 0.35, 3.82, trolleyZ);
    }

    if (spreaderRef.current) {
      spreaderRef.current.position.set(ORIGIN_QUAY_X + 0.35, spreaderY, trolleyZ);
    }

    const cableLen = Math.max(0.2, 3.82 - spreaderY);
    const cableMidY = spreaderY + cableLen / 2;
    if (cableLeftRef.current) {
      cableLeftRef.current.position.set(ORIGIN_QUAY_X + 0.05, cableMidY, trolleyZ);
      cableLeftRef.current.scale.set(1, cableLen, 1);
    }
    if (cableRightRef.current) {
      cableRightRef.current.position.set(ORIGIN_QUAY_X + 0.65, cableMidY, trolleyZ);
      cableRightRef.current.scale.set(1, cableLen, 1);
    }

    if (activeBoxRef.current) {
      activeBoxRef.current.visible = boxVisible;
      activeBoxRef.current.position.set(boxPos[0], boxPos[1], boxPos[2]);
      activeBoxRef.current.rotation.set(
        0,
        localT >= 0.52 ? Math.PI / 2 : 0,
        0
      );
    }
  });

  return (
    <group>
      {/* Origin Port STS Gantry Crane Frame straddling Quay Apron & Ship */}
      <group position={[ORIGIN_QUAY_X + 0.35, 0.42, -1.6]}>
        {/* Four Steel Legs */}
        {[
          [-1.05, -1.3],
          [1.05, -1.3],
          [-1.05, 1.3],
          [1.05, 1.3],
        ].map(([lx, lz], i) => (
          <mesh key={`leg-${i}`} position={[lx, 1.75, lz]} castShadow>
            <boxGeometry args={[0.2, 3.5, 0.2]} />
            <meshStandardMaterial color="#1E3A8A" roughness={0.42} metalness={0.35} />
          </mesh>
        ))}
        {/* Horizontal Boom Beam extending over ocean vessel */}
        <mesh position={[0, 3.55, 0.7]} castShadow>
          <boxGeometry args={[2.35, 0.28, 6.8]} />
          <meshStandardMaterial color="#D6A84F" roughness={0.38} metalness={0.3} />
        </mesh>
        {/* Operator Cabin */}
        <mesh position={[0, 3.3, 0.5]}>
          <boxGeometry args={[0.45, 0.32, 0.55]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
        </mesh>
      </group>

      {/* Animated Trolley, Hoist Cables & Spreader */}
      <mesh ref={trolleyRef} castShadow>
        <boxGeometry args={[0.85, 0.16, 0.56]} />
        <meshStandardMaterial color="#0F172A" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh ref={cableLeftRef}>
        <cylinderGeometry args={[0.018, 0.018, 1, 6]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh ref={cableRightRef}>
        <cylinderGeometry args={[0.018, 0.018, 1, 6]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh ref={spreaderRef} castShadow>
        <boxGeometry args={[0.92, 0.09, 0.46]} />
        <meshStandardMaterial color="#EAB308" roughness={0.35} metalness={0.4} />
      </mesh>

      {/* Terminal Container Truck */}
      <group ref={truckRef}>
        <TerminalTruckMesh cabColor="#F8FAFC" />
      </group>

      {/* Active Moving 40 FT FCL Container with Cyan Operational Highlight */}
      <group ref={activeBoxRef}>
        <ShippingContainerMesh color="#D6A84F" highlight />
      </group>
    </group>
  );
}

export default ContainerLoading;
