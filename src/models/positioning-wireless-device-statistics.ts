import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The integration status of the Device Location feature for LoRaWAN and Amazon Sidewalk enabled
 * devices.
 */
export const PositioningWirelessDeviceStatistics = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type PositioningWirelessDeviceStatistics =
  | (typeof PositioningWirelessDeviceStatistics)[keyof typeof PositioningWirelessDeviceStatistics]
  | (string & {});

export const positioningWirelessDeviceStatisticsSchema: EnumSchema<PositioningWirelessDeviceStatistics> =
  s.enumOf<PositioningWirelessDeviceStatistics>(PositioningWirelessDeviceStatistics);
