import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Thing group indexing mode. */
export const ThingGroupIndexingMode = {
  Off: "OFF",
  On: "ON",
} as const;
export type ThingGroupIndexingMode =
  | (typeof ThingGroupIndexingMode)[keyof typeof ThingGroupIndexingMode]
  | (string & {});

export const thingGroupIndexingModeSchema: EnumSchema<ThingGroupIndexingMode> =
  s.enumOf<ThingGroupIndexingMode>(ThingGroupIndexingMode);
