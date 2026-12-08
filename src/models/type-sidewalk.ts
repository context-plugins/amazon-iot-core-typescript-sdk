import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The wireless device type. */
export const TypeSidewalk = {
  Sidewalk: "Sidewalk",
  LoRaWan: "LoRaWAN",
} as const;
export type TypeSidewalk = (typeof TypeSidewalk)[keyof typeof TypeSidewalk] | (string & {});

export const typeSidewalkSchema: EnumSchema<TypeSidewalk> = s.enumOf<TypeSidewalk>(TypeSidewalk);
