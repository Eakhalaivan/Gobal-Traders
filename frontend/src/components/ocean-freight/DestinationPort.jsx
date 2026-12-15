/**import { DEST_QUAY_X } from "./oceanFreightData";
import { PortTerminal } from "./PortEnvironment";

/**
 * Destination Port Terminal (Singapore Port) receiving the arriving FCL vessel.
 *\/
function DestinationPort() {
  return (
    <group>
      <PortTerminal
        centerX={DEST_QUAY_X}
        warehouseSide={1}
        labelAccent="#D6A84F"
        showSecondaryCrane
      />
    </group>
  );
}

export default DestinationPort;*/
