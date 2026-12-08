import { Ship } from "lucide-react";
import { DEMO_SHIPMENT } from "./oceanFreightData";

/**
 * Live-updating shipment telemetry HUD paired with the 3D FCL voyage.
 * Uses DOM refs for high-frequency scroll updates without React re-renders.
 */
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
          <Ship size={11} aria-hidden="true" />
          Demo Simulation
        </span>
        <span className="text-[11px] font-semibold text-slate-300">
          {DEMO_SHIPMENT.shippingMode}
        </span>
      </div>

      <dl className="of3d-info-grid">
        <div>
          <dt className="of3d-info-label">Origin Port</dt>
          <dd className="of3d-info-value">{DEMO_SHIPMENT.originPort}</dd>
        </div>
        <div>
          <dt className="of3d-info-label">Destination Port</dt>
          <dd className="of3d-info-value of3d-info-value--gold">
            {DEMO_SHIPMENT.destinationPort}
          </dd>
        </div>
        <div>
          <dt className="of3d-info-label">Container Type</dt>
          <dd className="of3d-info-value">{DEMO_SHIPMENT.containerType}</dd>
        </div>
        <div>
          <dt className="of3d-info-label">Cargo Status</dt>
          <dd ref={statusRef} className="of3d-info-value of3d-info-value--cyan">
            Loading at Origin
          </dd>
        </div>
        <div>
          <dt className="of3d-info-label">Route Progress</dt>
          <dd ref={progressTextRef} className="of3d-info-value">
            0%
          </dd>
        </div>
        <div>
          <dt className="of3d-info-label">Distance Travelled</dt>
          <dd ref={distanceTextRef} className="of3d-info-value">
            0 / {DEMO_SHIPMENT.totalDistanceNm.toLocaleString()} NM
          </dd>
        </div>
        <div className="col-span-2 border-t border-white/10 pt-2 flex items-center justify-between">
          <span className="of3d-info-label">Estimated Transit Time</span>
          <span className="text-xs font-bold text-[#E4C076]">
            {DEMO_SHIPMENT.estimatedTransit}
          </span>
        </div>
      </dl>

      <p className="mt-2 text-[10px] leading-snug text-slate-400">
        {DEMO_SHIPMENT.notice}
      </p>
    </aside>
  );
}

export default ShipmentInformation;
