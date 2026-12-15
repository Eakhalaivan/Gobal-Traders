/**export const DEMO_SHIPMENT = {
  notice: "Simulated FCL Logistics Demo (Static Demonstration Data)",
  shipmentType: "FCL Ocean Freight",
  containerType: "40 FT High Cube",
  shippingMode: "Full Container Load",
  originPort: "Chennai Port",
  originCode: "INMAA · India",
  destinationPort: "Singapore Port",
  destinationCode: "SGSIN · Singapore",
  estimatedTransit: "5–7 Days Sea",
  totalDistanceNm: 1590,
  vesselName: "MV Global Meridian (Demo)",
};

export const FCL_STAGES = [
  {
    id: 1,
    range: [0, 0.22],
    tag: "Stage 01 · Origin Terminal",
    title: "FCL Container Loading",
    subtitle:
      "Container trucks enter Chennai Port as ship-to-shore gantry cranes hoist, traverse, and lock sealed 40 FT FCL containers into vessel bays.",
    status: "Loading at Origin",
  },
  {
    id: 2,
    range: [0.22, 0.36],
    tag: "Stage 02 · Berth Departure",
    title: "Vessel Departure",
    subtitle:
      "Tugs clear the quay as the container vessel departs Chennai Port, generating stern wake across open coastal swells.",
    status: "Departing Port",
  },
  {
    id: 3,
    range: [0.36, 0.68],
    tag: "Stage 03 · Open Sea Corridor",
    title: "International Ocean Journey",
    subtitle:
      "Following the curved maritime corridor across the Bay of Bengal and Malacca Strait with glowing route telemetry.",
    status: "In Transit",
  },
  {
    id: 4,
    range: [0.68, 0.82],
    rangeLabel: "Arrival",
    tag: "Stage 04 · Terminal Approach",
    title: "Destination Port Arrival",
    subtitle:
      "Approaching Singapore Port deep-water berth as vessel speed reduces and destination gantry cranes align for discharge.",
    status: "Docking at Destination",
  },
  {
    id: 5,
    range: [0.82, 1.0],
    tag: "Stage 05 · Discharge & Dispatch",
    title: "Unloading & Delivery",
    subtitle:
      "Port cranes discharge 40 FT containers onto terminal chassis trucks for final inland delivery to the distribution warehouse.",
    status: "Delivered to Warehouse",
  },
];

// Continuous world path from Origin Berth (-17.2, 1.2) across ocean to Destination Berth (+17.2, 1.2)
export const VOYAGE_WAYPOINTS = [
  [-17.2, 0, 1.2],
  [-12.4, 0, 3.6],
  [-5.2, 0, 4.4],
  [0.0, 0, -1.6],
  [6.4, 0, -4.1],
  [12.8, 0, -1.2],
  [17.2, 0, 1.2],
];

export const ORIGIN_QUAY_X = -17.2;
export const DEST_QUAY_X = 17.2;
export const BERTH_SHIP_Z = 1.2;
*/
