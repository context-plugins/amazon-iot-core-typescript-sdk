import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TargetTypeVariantQipmwb = {
  Default: "DEFAULT",
  ThingGroup: "THING_GROUP",
  ClientId: "CLIENT_ID",
  SourceIp: "SOURCE_IP",
  PrincipalId: "PRINCIPAL_ID",
} as const;
export type TargetTypeVariantQipmwb =
  | (typeof TargetTypeVariantQipmwb)[keyof typeof TargetTypeVariantQipmwb]
  | (string & {});

export const targetTypeVariantQipmwbSchema: EnumSchema<TargetTypeVariantQipmwb> =
  s.enumOf<TargetTypeVariantQipmwb>(TargetTypeVariantQipmwb);
