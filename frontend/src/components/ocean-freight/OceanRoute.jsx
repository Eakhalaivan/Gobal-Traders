/**import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { VOYAGE_WAYPOINTS } from "./oceanFreightData";

const ARROW_TS = [0.16, 0.3, 0.44, 0.58, 0.72, 0.86];

/**
 * Curved Ocean Shipping Corridor with animated glowing blue route trail,
 * 3D directional chevron arrows, origin/destination beacons, and moving route marker.
 /*\/
function OceanRoute({ progressRef, animate = true }) {
  const routeMeshRef = useRef(null);
  const arrowRefs = useRef([]);
  const beaconRef = useRef(null);
  const originRingRef = useRef(null);
  const destRingRef = useRef(null);

  const { curve, tubeGeo, routeShader, originPos, destPos } = useMemo(() => {
    const pts = VOYAGE_WAYPOINTS.map(([x, y, z]) => new THREE.Vector3(x, y + 0.08, z));
    const c = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
    const geo = new THREE.TubeGeometry(c, 160, 0.068, 8, false);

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
          float pulse = fract(vUv.x * 11.0 - uTime * 0.45);
          float glow = smoothstep(0.58, 0.92, pulse) * smoothstep(1.0, 0.92, pulse);

          float dash = step(0.45, fract(vUv.x * 32.0 - uTime * 0.2));
          vec3 activeColor = mix(vec3(0.18, 0.45, 1.0), vec3(0.48, 0.88, 1.0), glow);
          vec3 previewColor = vec3(0.25, 0.52, 0.88);

          vec3 col = mix(previewColor, activeColor, revealed);
          float activeAlpha = 0.72 + glow * 0.28;
          float previewAlpha = dash * 0.25;
          float alpha = mix(previewAlpha, activeAlpha, revealed);

          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return {
      curve: c,
      tubeGeo: geo,
      routeShader: shader,
      originPos: c.getPointAt(0.02).toArray(),
      destPos: c.getPointAt(0.98).toArray(),
    };
  }, []);

  useEffect(() => {
    return () => {
      tubeGeo.dispose();
      routeShader.dispose();
    };
  }, [tubeGeo, routeShader]);

  useEffect(() => {
    ARROW_TS.forEach((t, idx) => {
      const arrow = arrowRefs.current[idx];
      if (!arrow) return;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      arrow.position.set(p.x, 0.16, p.z);
      arrow.rotation.set(0, Math.atan2(tan.x, tan.z), 0);
    });
  }, [curve]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    // Map scroll progress (0.22 -> 0.82) to ocean route completion (0 -> 1)
    const routeProgress = THREE.MathUtils.clamp(
      (progressRef.current - 0.22) / 0.6,
      0,
      1
    );

    if (routeMeshRef.current?.material?.uniforms) {
      routeMeshRef.current.material.uniforms.uProgress.value = routeProgress;
      routeMeshRef.current.material.uniforms.uTime.value = animate ? elapsed : 0;
    }

    if (beaconRef.current) {
      const bt = routeProgress;
      const bPos = curve.getPointAt(bt);
      beaconRef.current.position.set(bPos.x, 0.26, bPos.z);
      beaconRef.current.visible = routeProgress > 0.01 && routeProgress < 0.99;
    }

    ARROW_TS.forEach((t, idx) => {
      const arrow = arrowRefs.current[idx];
      if (!arrow) return;
      const activeScale = routeProgress >= t - 0.08 ? 1.15 : 0.82;
      const bob = animate ? Math.sin(elapsed * 2.5 + idx) * 0.02 : 0;
      arrow.position.y = 0.16 + bob;
      arrow.scale.setScalar(activeScale);
    });

    if (originRingRef.current && animate) {
      const p1 = (elapsed * 0.6) % 1;
      originRingRef.current.scale.setScalar(1 + p1 * 1.8);
      if (originRingRef.current.material) {
        originRingRef.current.material.opacity = (1 - p1) * 0.65;
      }
    }

    if (destRingRef.current && animate) {
      const p2 = ((elapsed + 0.4) * 0.6) % 1;
      destRingRef.current.scale.setScalar(1 + p2 * 1.8);
      if (destRingRef.current.material) {
        destRingRef.current.material.opacity = (1 - p2) * 0.65;
      }
    }
  });

  return (
    <group>
      {/* Animated Glowing Blue Shipping Route Tube *\/}
      <mesh ref={routeMeshRef} geometry={tubeGeo} material={routeShader} />

      {/* Moving Glowing Route Indicator *\/}
      <mesh ref={beaconRef}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshBasicMaterial color="#E0F2FE" transparent opacity={0.9} toneMapped={false} />
      </mesh>

      {/* Directional Arrows along Curved Ocean Route *\/}
      {ARROW_TS.map((t, idx) => (
        <group
          key={`route-arrow-${t}`}
          ref={(el) => {
            arrowRefs.current[idx] = el;
          }}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.1]}>
            <coneGeometry args={[0.11, 0.28, 8]} />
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
      ))}

      {/* Origin Port Marker (Chennai Port) *\/}
      <group position={originPos}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.18, 0.3, 28]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={originRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
          <ringGeometry args={[0.26, 0.32, 28]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Destination Port Marker (Singapore Port) *\/}
      <group position={destPos}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.18, 0.3, 28]} />
          <meshBasicMaterial color="#D6A84F" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={destRingRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
          <ringGeometry args={[0.26, 0.32, 28]} />
          <meshBasicMaterial color="#D6A84F" transparent opacity={0.6} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

export default OceanRoute;
*/
