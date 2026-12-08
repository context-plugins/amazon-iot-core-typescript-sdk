import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target type. */
export const TargetType = {
  Default: "DEFAULT",
  ThingGroup: "THING_GROUP",
  ClientId: "CLIENT_ID",
  SourceIp: "SOURCE_IP",
  PrincipalId: "PRINCIPAL_ID",
} as const;
export type TargetType = (typeof TargetType)[keyof typeof TargetType] | (string & {});

export const targetTypeSchema: EnumSchema<TargetType> = s.enumOf<TargetType>(TargetType);
