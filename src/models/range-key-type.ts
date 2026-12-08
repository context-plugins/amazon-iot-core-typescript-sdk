import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The range key type. Valid values are "STRING" or "NUMBER" */
export const RangeKeyType = {
  String: "STRING",
  Number: "NUMBER",
} as const;
export type RangeKeyType = (typeof RangeKeyType)[keyof typeof RangeKeyType] | (string & {});

export const rangeKeyTypeSchema: EnumSchema<RangeKeyType> = s.enumOf<RangeKeyType>(RangeKeyType);
