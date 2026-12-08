import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PositioningAwsIoTWirelessDevicesApi = {
  clockSync?: number;
  stream?: number;
  gnss?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const positioningAwsIoTWirelessDevicesApiSchema: Schema<PositioningAwsIoTWirelessDevicesApi> =
  s.object<PositioningAwsIoTWirelessDevicesApi>(
    {
      clockSync: s.optional(s.int()),
      stream: s.optional(s.int()),
      gnss: s.optional(s.int()),
      _keysMap: {
        clockSync: "ClockSync",
        stream: "Stream",
        gnss: "Gnss",
      },
    },
    { additionalProperties: s.json() },
  );
