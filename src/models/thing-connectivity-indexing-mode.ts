import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Thing connectivity indexing mode. Valid values are: STATUS – Your thing index contains
 * connectivity status. To enable thing connectivity indexing, thingIndexMode must not be set to
 * OFF. OFF - Thing connectivity status indexing is disabled.
 */
export const ThingConnectivityIndexingMode = {
  Off: "OFF",
  Status: "STATUS",
} as const;
export type ThingConnectivityIndexingMode =
  | (typeof ThingConnectivityIndexingMode)[keyof typeof ThingConnectivityIndexingMode]
  | (string & {});

export const thingConnectivityIndexingModeSchema: EnumSchema<ThingConnectivityIndexingMode> =
  s.enumOf<ThingConnectivityIndexingMode>(ThingConnectivityIndexingMode);
