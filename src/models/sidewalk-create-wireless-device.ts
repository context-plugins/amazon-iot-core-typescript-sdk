import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sidewalkPositioningSchema, type SidewalkPositioning } from "./sidewalk-positioning.js";

export type SidewalkCreateWirelessDevice = {
  /** The ID of the Sidewalk device profile. */
  deviceProfileId?: string;
  positioning?: SidewalkPositioning;
  /** The Sidewalk manufacturing serial number. */
  sidewalkManufacturingSn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkCreateWirelessDeviceSchema: Schema<SidewalkCreateWirelessDevice> =
  s.object<SidewalkCreateWirelessDevice>(
    {
      deviceProfileId: s.optional(s.string()),
      positioning: s.optional(s.lazy(() => sidewalkPositioningSchema)),
      sidewalkManufacturingSn: s.optional(s.string()),
      _keysMap: {
        deviceProfileId: "DeviceProfileId",
        positioning: "Positioning",
        sidewalkManufacturingSn: "SidewalkManufacturingSn",
      },
    },
    { additionalProperties: s.json() },
  );
