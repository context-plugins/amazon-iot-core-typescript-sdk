import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sidewalkPositioningSchema, type SidewalkPositioning } from "./sidewalk-positioning.js";

export type SidewalkUpdateWirelessDevice = {
  positioning?: SidewalkPositioning;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkUpdateWirelessDeviceSchema: Schema<SidewalkUpdateWirelessDevice> =
  s.object<SidewalkUpdateWirelessDevice>(
    {
      positioning: s.optional(s.lazy(() => sidewalkPositioningSchema)),
      _keysMap: {
        positioning: "Positioning",
      },
    },
    { additionalProperties: s.json() },
  );
