import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The integration status of the Device Location feature for Sidewalk devices. */
export const Positioning = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type Positioning = (typeof Positioning)[keyof typeof Positioning] | (string & {});

export const positioningSchema: EnumSchema<Positioning> = s.enumOf<Positioning>(Positioning);
