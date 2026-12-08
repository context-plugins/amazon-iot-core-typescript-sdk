import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The integration status of the Device Location feature for LoRaWAN and Sidewalk devices. */
export const PositioningEnabled = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type PositioningEnabled = (typeof PositioningEnabled)[keyof typeof PositioningEnabled] | (string & {});

export const positioningEnabledSchema: EnumSchema<PositioningEnabled> =
  s.enumOf<PositioningEnabled>(PositioningEnabled);
