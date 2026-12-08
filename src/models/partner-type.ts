import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PartnerType = {
  Sidewalk: "Sidewalk",
} as const;
export type PartnerType = (typeof PartnerType)[keyof typeof PartnerType] | (string & {});

export const partnerTypeSchema: EnumSchema<PartnerType> = s.enumOf<PartnerType>(PartnerType);
