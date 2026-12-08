import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Named shadow indexing mode. Valid values are: ON – Your thing index contains named shadow. To
 * enable thing named shadow indexing, namedShadowIndexingMode must not be set to OFF. OFF - Named
 * shadow indexing is disabled. For more information about Shadows, see IoT Device Shadow service.
 */
export const NamedShadowIndexingMode = {
  Off: "OFF",
  On: "ON",
} as const;
export type NamedShadowIndexingMode =
  | (typeof NamedShadowIndexingMode)[keyof typeof NamedShadowIndexingMode]
  | (string & {});

export const namedShadowIndexingModeSchema: EnumSchema<NamedShadowIndexingMode> =
  s.enumOf<NamedShadowIndexingMode>(NamedShadowIndexingMode);
