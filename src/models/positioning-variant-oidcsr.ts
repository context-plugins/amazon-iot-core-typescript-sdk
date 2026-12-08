import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The integration status of the Device Location feature for Sidewalk devices. */
export const PositioningVariantOidcsr = {
  Enabled: "Enabled",
  Disabled: "Disabled",
} as const;
export type PositioningVariantOidcsr =
  | (typeof PositioningVariantOidcsr)[keyof typeof PositioningVariantOidcsr]
  | (string & {});

export const positioningVariantOidcsrSchema: EnumSchema<PositioningVariantOidcsr> =
  s.enumOf<PositioningVariantOidcsr>(PositioningVariantOidcsr);
