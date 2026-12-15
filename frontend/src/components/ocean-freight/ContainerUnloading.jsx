/**import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DEST_QUAY_X } from "./oceanFreightData";
import { ShippingContainerMesh, TerminalTruckMesh } from "./PortEnvironment";

/**
 * Stage 5 (progress 0.82 -> 1.00):
 * Destination port STS gantry crane lifts the 40ft FCL container from the
 * docked ship, lowers it onto the waiting delivery truck, and the truck drives
 * smoothly along the terminal road to the distribution warehouse.
 *\/
function ContainerUnloading({ progressRef }) {
  const trolleyRef = useRef(null);
  const spreaderRef = useRef(null);
  const cableLeftRef = useRef(null);
  const cableRightRef = useRef(null);
  const truckGroupRef = useRef(null);
  const craneBoxRef = useRef(null);
  const truckBoxRef = useRef(null);
  const deliveredBeaconRef = useRef(null);

  useFrame(({ clock }) => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    // Stage 5 runs across 0.82 -> 1.00
    const u = THREE.MathUtils.clamp((p - 0.82) / 0.18, 0, 1);

    const craneX = DEST_QUAY_X - 0.35;
    let trolleyZ = 1.2;
    let spreaderY = 3.4;
    let truckX = DEST_QUAY_X;
    let truckZ = -3.5;
    let truckYaw = 0;
    let boxOnCrane = false;
    let boxOnTruck = false;
    let craneBoxPos = [craneX, 0.8, 1.2];

    if (u <= 0.01) {
      // Waiting at docked position before unloading begins
      trolleyZ = 1.2;
      spreaderY = 3.4;
      truckX = DEST_QUAY_X;
      truckZ = -3.5;
    } else if (u < 0.2) {
      // 1. Spreader lowers onto vessel FCL container
      const k = u / 0.2;
      trolleyZ = 1.2;
      spreaderY = THREE.MathUtils.lerp(3.4, 1.08, k);
    } else if (u < 0.38) {
      // 2. Crane hoists container off ship deck
      const k = (u - 0.2) / 0.18;
      trolleyZ = 1.2;
      spreaderY = THREE.MathUtils.lerp(1.08, 3.3, k);
      boxOnCrane = true;
      craneBoxPos = [craneX, spreaderY - 0.28, 1.2];
    } else if (u < 0.58) {
      // 3. Trolley traverses from vessel back over waiting delivery truck
      const k = (u - 0.38) / 0.2;
      const easeK = k * k * (3 - 2 * k);
      trolleyZ = THREE.MathUtils.lerp(1.2, -3.5, easeK);
      spreaderY = 3.3;
      boxOnCrane = true;
      craneBoxPos = [craneX, spreaderY - 0.28, trolleyZ];
    } else if (u < 0.72) {
      // 4. Lower container onto waiting delivery truck chassis
      const k = (u - 0.58) / 0.14;
      trolleyZ = -3.5;
      spreaderY = THREE.MathUtils.lerp(3.3, 1.12, k);
      boxOnCrane = true;
      craneBoxPos = [craneX, spreaderY - 0.28, -3.5];
    } else {
      // 5. Truck drives container smoothly to the Distribution Warehouse!
      const k = (u - 0.72) / 0.28;
      const easeK = k * k * (3 - 2 * k);
      trolleyZ = -3.5;
      spreaderY = THREE.MathUtils.lerp(1.12, 3.35, Math.min(1, k * 2));
      boxOnTruck = true;
      truckX = THREE.MathUtils.lerp(DEST_QUAY_X, DEST_QUAY_X + 4.1, easeK);
      truckZ = THREE.MathUtils.lerp(-3.5, -5.4, easeK);
      truckYaw = THREE.MathUtils.lerp(0, 0.42, Math.sin(k * Math.PI));
    }

    if (trolleyRef.current) {
      trolleyRef.current.position.set(craneX, 3.82, trolleyZ);
    }
    if (spreaderRef.current) {
      spreaderRef.current.position.set(craneX, spreaderY, trolleyZ);
    }

    const cableLen = Math.max(0.2, 3.82 - spreaderY);
    const cableMidY = spreaderY + cableLen / 2;
    if (cableLeftRef.current) {
      cableLeftRef.current.position.set(craneX - 0.3, cableMidY, trolleyZ);
      cableLeftRef.current.scale.set(1, cableLen, 1);
    }
    if (cableRightRef.current) {
      cableRightRef.current.position.set(craneX + 0.3, cableMidY, trolleyZ);
      cableRightRef.current.scale.set(1, cableLen, 1);
    }

    if (craneBoxRef.current) {
      craneBoxRef.current.visible = boxOnCrane;
      craneBoxRef.current.position.set(craneBoxPos[0], craneBoxPos[1], craneBoxPos[2]);
    }

    if (truckGroupRef.current) {
      truckGroupRef.current.position.set(truckX, 0.43, truckZ);
      truckGroupRef.current.rotation.set(0, truckYaw, 0);
    }

    if (truckBoxRef.current) {
      truckBoxRef.current.visible = boxOnTruck;
    }

    if (deliveredBeaconRef.current) {
      const done = u >= 0.92;
      deliveredBeaconRef.current.visible = done;
      if (done) {
        const pulse = 1 + 0.16 * Math.sin(clock.getElapsedTime() * 4);
        deliveredBeaconRef.current.scale.setScalar(pulse);
      }
    }
  });

  const craneX = DEST_QUAY_X - 0.35;

  return (
    <group>
      {/* Destination Port Unloading STS Gantry Crane *\/}
      <group position={[craneX, 0.42, -1.6]}>
        {[
          [-1.05, -1.3],
          [1.05, -1.3],
          [-1.05, 1.3],
          [1.05, 1.3],
        ].map(([lx, lz], i) => (
          <mesh key={`dleg-${i}`} position={[lx, 1.75, lz]} castShadow>
            <boxGeometry args={[0.2, 3.5, 0.2]} />
            <meshStandardMaterial color="#1E3A8A" roughness={0.42} metalness={0.35} />
          </mesh>
        ))}
        <mesh position={[0, 3.55, 0.7]} castShadow>
          <boxGeometry args={[2.35, 0.28, 6.8]} />
          <meshStandardMaterial color="#D6A84F" roughness={0.38} metalness={0.3} />
        </mesh>
      </group>

      {/* Moving Trolley, Cables & Spreader *\/}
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

      {/* Container hoisted by crane *\/}
      <group ref={craneBoxRef}>
        <ShippingContainerMesh color="#D6A84F" highlight />
      </group>

      {/* Delivery Truck + Delivered Container *\/}
      <group ref={truckGroupRef}>
        <TerminalTruckMesh cabColor="#E2E8F0" />
        <group ref={truckBoxRef} position={[-0.15, 0.41, 0]}>
          <ShippingContainerMesh color="#D6A84F" highlight />
        </group>
      </group>

      {/* Delivery Completion Gold Beacon above Warehouse *\/}
      <mesh
        ref={deliveredBeaconRef}
        position={[DEST_QUAY_X + 4.1, 2.35, -6.9]}
        visible={false}
      >
        <octahedronGeometry args={[0.24, 0]} />
        <meshBasicMaterial color="#34D399" toneMapped={false} />
      </mesh>
    </group>
  );
}

export default ContainerUnloading;
*/
