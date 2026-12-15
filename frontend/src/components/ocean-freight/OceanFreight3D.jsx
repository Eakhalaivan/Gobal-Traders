/**import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Anchor, Compass, Ship } from "lucide-react";

import {
  BERTH_SHIP_Z,
  DEMO_SHIPMENT,
  FCL_STAGES,
  ORIGIN_QUAY_X,
  VOYAGE_WAYPOINTS,
} from "./oceanFreightData";
import { OceanWater, PortTerminal } from "./PortEnvironment";
import ContainerShip from "./ContainerShip";
import ContainerLoading from "./ContainerLoading";
import OceanRoute from "./OceanRoute";
import DestinationPort from "./DestinationPort";
import ContainerUnloading from "./ContainerUnloading";
import ShipmentInformation from "./ShipmentInformation";
import "./OceanFreight.css";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_STAGE_LABELS = ["Loading", "Depart", "Voyage", "Arrival", "Delivery"];

function getStageIndexForProgress(progress) {
  for (let i = FCL_STAGES.length - 1; i >= 0; i -= 1) {
    if (progress >= FCL_STAGES[i].range[0]) {
      return i;
    }
  }
  return 0;
}

function OceanSceneContent({
  progressRef,
  animate,
  isMobile,
  onLoadedCountChange,
}) {
  const shipRef = useRef();
  const wakeIntensityRef = useRef(0);
  const lookAtRef = useRef(new THREE.Vector3(ORIGIN_QUAY_X, 1.5, 0.2));

  const voyageCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        VOYAGE_WAYPOINTS.map((point) => new THREE.Vector3(...point)),
        false,
        "catmullrom",
        0.45,
      ),
    [],
  );

  const scratchRef = useRef({
    shipPos: new THREE.Vector3(),
    shipTangent: new THREE.Vector3(),
    camTarget: new THREE.Vector3(),
    lookTarget: new THREE.Vector3(),
  });

  useFrame((state, delta) => {
    const scratch = scratchRef.current;
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);

    // 1. Vessel position & route-aligned heading (local bow is +Z, quay berth heading is +X -> PI/2)
    if (shipRef.current) {
      const berthYaw = Math.PI / 2;
      if (p <= 0.22) {
        scratch.shipPos.set(ORIGIN_QUAY_X, 0, BERTH_SHIP_Z);
        shipRef.current.position.copy(scratch.shipPos);
        shipRef.current.rotation.y = berthYaw;
        wakeIntensityRef.current = 0;
      } else if (p < 0.82) {
        const sailT = THREE.MathUtils.clamp((p - 0.22) / 0.6, 0, 1);
        const easedT = sailT * sailT * (3 - 2 * sailT);
        voyageCurve.getPointAt(easedT, scratch.shipPos);
        voyageCurve.getTangentAt(easedT, scratch.shipTangent);

        shipRef.current.position.copy(scratch.shipPos);
        const curveYaw = Math.atan2(scratch.shipTangent.x, scratch.shipTangent.z);
        let yaw = curveYaw;
        if (sailT < 0.08) {
          yaw = THREE.MathUtils.lerp(berthYaw, curveYaw, sailT / 0.08);
        } else if (sailT > 0.92) {
          yaw = THREE.MathUtils.lerp(curveYaw, berthYaw, (sailT - 0.92) / 0.08);
        }
        shipRef.current.rotation.y = yaw;
        wakeIntensityRef.current = THREE.MathUtils.clamp(
          Math.sin(sailT * Math.PI) * 1.15,
          0,
          1,
        );
      } else {
        const endPoint = VOYAGE_WAYPOINTS[VOYAGE_WAYPOINTS.length - 1];
        scratch.shipPos.set(endPoint[0], endPoint[1], endPoint[2]);
        shipRef.current.position.copy(scratch.shipPos);
        shipRef.current.rotation.y = berthYaw;
        wakeIntensityRef.current = 0;
      }
    }

    // 2. Cinematic 5-stage camera choreography
    const startCamX = -15.6;
    const startCamY = isMobile ? 7.6 : 6.4;
    const startCamZ = isMobile ? 18.5 : 12.2;
    const startLookX = isMobile ? -16.8 : -17.0;

    if (p < 0.22) {
      scratch.camTarget.set(startCamX, startCamY, startCamZ);
      scratch.lookTarget.set(startLookX, 1.8, -0.3);
    } else if (p < 0.36) {
      const t = (p - 0.22) / 0.14;
      scratch.camTarget.set(
        THREE.MathUtils.lerp(startCamX, scratch.shipPos.x - 6.8, t),
        THREE.MathUtils.lerp(startCamY, 7.2, t),
        THREE.MathUtils.lerp(startCamZ, scratch.shipPos.z + (isMobile ? 15.0 : 11.4), t),
      );
      scratch.lookTarget.set(
        THREE.MathUtils.lerp(startLookX, scratch.shipPos.x + 1.4, t),
        THREE.MathUtils.lerp(1.8, 1.3, t),
        THREE.MathUtils.lerp(-0.3, scratch.shipPos.z, t),
      );
    } else if (p < 0.68) {
      scratch.camTarget.set(
        scratch.shipPos.x - 3.6,
        11.2,
        scratch.shipPos.z + 15.2,
      );
      scratch.lookTarget.set(
        scratch.shipPos.x + 1.4,
        1.0,
        scratch.shipPos.z * 0.45,
      );
    } else if (p < 0.82) {
      const t = (p - 0.68) / 0.14;
      scratch.camTarget.set(
        THREE.MathUtils.lerp(scratch.shipPos.x - 3.6, 16.4, t),
        THREE.MathUtils.lerp(11.2, 6.6, t),
        THREE.MathUtils.lerp(scratch.shipPos.z + 15.2, 12.0, t),
      );
      scratch.lookTarget.set(
        THREE.MathUtils.lerp(scratch.shipPos.x + 1.4, 17.1, t),
        THREE.MathUtils.lerp(1.0, 1.7, t),
        THREE.MathUtils.lerp(scratch.shipPos.z * 0.45, -0.8, t),
      );
    } else {
      scratch.camTarget.set(17.4, 6.4, 11.8);
      scratch.lookTarget.set(17.2, 1.7, -2.4);
    }

    if (isMobile) {
      scratch.camTarget.y += 1.4;
      scratch.camTarget.z += 3.6;
      scratch.lookTarget.y += 0.35;
    }

    const blend = animate ? 1 - Math.exp(-delta * 6.0) : 1;
    state.camera.position.lerp(scratch.camTarget, blend);
    lookAtRef.current.lerp(scratch.lookTarget, blend);
    state.camera.lookAt(lookAtRef.current);
  });

  return (
    <>
      <color attach="background" args={["#071225"]} />
      <fog attach="fog" args={["#081429", 26, 76]} />

      <ambientLight intensity={0.45} color="#cbd5e1" />
      <hemisphereLight args={["#93c5fd", "#0f172a", 0.55]} />
      <directionalLight
        position={[18, 26, 16]}
        intensity={2.1}
        color="#fff7ed"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1536}
        shadow-mapSize-height={isMobile ? 512 : 1536}
        shadow-camera-near={4}
        shadow-camera-far={72}
        shadow-camera-left={-28}
        shadow-camera-right={28}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-18, 12, -14]} intensity={0.65} color="#38bdf8" />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#bae6fd"
          position={[0, 12, 8]}
          scale={[24, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          color="#fde68a"
          position={[18, 8, -10]}
          scale={8}
          target={[0, 0, 0]}
        />
      </Environment>

      <OceanWater animate={animate} isMobile={isMobile} />

      <PortTerminal
        centerX={ORIGIN_QUAY_X}
        warehouseSide={-1}
        labelAccent="#38bdf8"
        showSecondaryCrane={!isMobile}
      />

      <DestinationPort />

      <OceanRoute progressRef={progressRef} animate={animate} />

      <ContainerShip
        shipRef={shipRef}
        wakeIntensityRef={wakeIntensityRef}
        animate={animate}
        showDeckSlotCount={3}
      />

      <ContainerLoading
        progressRef={progressRef}
        onLoadedCountChange={onLoadedCountChange}
      />

      <ContainerUnloading progressRef={progressRef} />
    </>
  );
}

export default function OceanFreight3D({ id = "maritime-voyage" }) {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const progressFillRef = useRef(null);
  const statusRef = useRef(null);
  const progressTextRef = useRef(null);
  const distanceTextRef = useRef(null);

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [loadedContainers, setLoadedContainers] = useState(0);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 900px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPreferences = () => {
      setIsMobile(mobileQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    syncPreferences();
    mobileQuery.addEventListener("change", syncPreferences);
    motionQuery.addEventListener("change", syncPreferences);

    return () => {
      mobileQuery.removeEventListener("change", syncPreferences);
      motionQuery.removeEventListener("change", syncPreferences);
    };
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const syncTelemetryRefs = (progress, stageIdx) => {
    if (progressFillRef.current) {
      progressFillRef.current.style.width = `${(progress * 100).toFixed(1)}%`;
    }
    if (progressTextRef.current) {
      progressTextRef.current.textContent = `${Math.round(progress * 100)}%`;
    }
    if (distanceTextRef.current) {
      distanceTextRef.current.textContent = `${Math.round(
        progress * DEMO_SHIPMENT.totalDistanceNm,
      ).toLocaleString()} NM`;
    }
    if (statusRef.current) {
      statusRef.current.textContent = FCL_STAGES[stageIdx].status;
    }
  };

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;
          const stageIdx = getStageIndexForProgress(p);
          syncTelemetryRefs(p, stageIdx);
          setActiveStageIndex((prev) => (prev === stageIdx ? prev : stageIdx));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleStageSelect = (idx) => {
    const stage = FCL_STAGES[idx];
    const targetProgress =
      idx === FCL_STAGES.length - 1
        ? 0.96
        : (stage.range[0] + stage.range[1]) * 0.5;

    if (reducedMotion || !sectionRef.current) {
      progressRef.current = targetProgress;
      syncTelemetryRefs(targetProgress, idx);
      setActiveStageIndex(idx);
      return;
    }

    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(
      1,
      sectionRef.current.offsetHeight - window.innerHeight,
    );
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: "smooth",
    });
  };

  const activeStage = FCL_STAGES[activeStageIndex];

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label="Interactive 3D FCL Ocean Freight Simulation"
      className="of3d-section"
    >
      <div className="of3d-sticky">
        <div className="of3d-canvas-wrap">
          <Canvas
            shadows={!isMobile}
            dpr={isMobile ? [1, 1.35] : [1, 1.85]}
            frameloop={isInView ? "always" : "never"}
            camera={{ position: [-15.6, 6.4, 12.2], fov: 42, near: 0.2, far: 140 }}
            gl={{
              antialias: !isMobile,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.06,
            }}
            onCreated={() => {
              setIsSceneReady(true);
            }}
          >
            <Suspense fallback={null}>
              <OceanSceneContent
                progressRef={progressRef}
                animate={!reducedMotion}
                isMobile={isMobile}
                onLoadedCountChange={setLoadedContainers}
              />
            </Suspense>
          </Canvas>
        </div>

        <div className="of3d-vignette" aria-hidden="true" />

        {!isSceneReady && (
          <div className="of3d-loader" role="status" aria-live="polite">
            <Ship className="h-8 w-8 animate-pulse text-[#38bdf8]" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-200">
              Initializing 3D Ocean Freight Scene...
            </p>
          </div>
        )}

        <div className="of3d-overlay">
          <div className="of3d-top-row">
            <div className="of3d-stage-card">
              <div className="of3d-eyebrow">
                <Compass className="h-3.5 w-3.5 text-[#d6a84f]" />
                <span>{activeStage.tag}</span>
                {activeStageIndex === 0 && (
                  <span className="ml-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-1.5 py-0.5 text-[9px] tracking-wider text-sky-200">
                    {loadedContainers}/3 FCL
                  </span>
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="of3d-stage-title">{activeStage.title}</h2>
                  <p className="of3d-stage-sub">{activeStage.subtitle}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <ShipmentInformation
              statusRef={statusRef}
              progressTextRef={progressTextRef}
              distanceTextRef={distanceTextRef}
            />
          </div>

          <div className="of3d-bottom-bar">
            <div
              className="of3d-steps-row"
              role="tablist"
              aria-label="FCL Ocean Freight Stages"
            >
              {FCL_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleStageSelect(idx)}
                    className={`of3d-step-pill ${
                      isActive ? "of3d-step-pill--active" : ""
                    }`}
                  >
                    <div className="of3d-step-num">
                      <Anchor className="mr-1 inline h-2.5 w-2.5" />
                      0{stage.id}
                    </div>
                    <div className="of3d-step-name">
                      {isMobile ? MOBILE_STAGE_LABELS[idx] : stage.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="of3d-progress-rail" aria-hidden="true">
              <div ref={progressFillRef} className="of3d-progress-fill" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
*/

export default function OceanFreight3D() {
  return null;
}