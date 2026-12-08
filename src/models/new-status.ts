import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const NewStatus = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type NewStatus = (typeof NewStatus)[keyof typeof NewStatus] | (string & {});

export const newStatusSchema: EnumSchema<NewStatus> = s.enumOf<NewStatus>(NewStatus);
