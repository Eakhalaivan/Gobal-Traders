/**import { Ship } from "lucide-react";
import { DEMO_SHIPMENT } from "./oceanFreightData";

/**
 * Compact live-updating shipment telemetry HUD paired with the 3D FCL voyage.
 * Uses DOM refs for high-frequency scroll updates without React re-renders.
 /
function ShipmentInformation({
  statusRef,
  progressTextRef,
  distanceTextRef,
}) {
  return (
    <aside
      aria-label="FCL Ocean Freight Demonstration Details"
      className="of3d-info-panel"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="of3d-demo-badge">
          <Ship size={10} aria-hidden="true" />
          Demo · {DEMO_SHIPMENT.containerType}
        </span>
        <span className="of3d-mobile-hide text-[10px] font-medium text-slate-400">
          {DEMO_SHIPMENT.estimatedTransit}
        </span>
      </div>

      <dl className="of3d-info-grid">
        <div>
          <dt className="of3d-info-label">Route</dt>
          <dd className="of3d-info-value">
            Chennai <span className="text-[#E4C076]">→</span> Singapore
          </dd>
        </div>
        <div>
          <dt className="of3d-info-label">Status</dt>
          <dd ref={statusRef} className="of3d-info-value of3d-info-value--cyan">
            Loading at Origin
          </dd>
        </div>
        <div>
          <dt className="of3d-info-label">Progress</dt>
          <dd className="of3d-info-value">
            <span ref={progressTextRef}>0%</span>
            <span className="mx-1 text-slate-500">·</span>
            <span ref={distanceTextRef} className="text-slate-300">
              0 NM
            </span>
          </dd>
        </div>
      </dl>
    </aside>
  );
}

export default ShipmentInformation;
*/