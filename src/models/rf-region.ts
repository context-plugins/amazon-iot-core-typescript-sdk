import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RfRegion = {
  Eu868: "EU868",
  Us915: "US915",
  Au915: "AU915",
  As9231: "AS923-1",
  As9232: "AS923-2",
  As9233: "AS923-3",
  As9234: "AS923-4",
  Eu433: "EU433",
  Cn470: "CN470",
  Cn779: "CN779",
  Ru864: "RU864",
  Kr920: "KR920",
  In865: "IN865",
} as const;
export type RfRegion = (typeof RfRegion)[keyof typeof RfRegion] | (string & {});

export const rfRegionSchema: EnumSchema<RfRegion> = s.enumOf<RfRegion>(RfRegion);
