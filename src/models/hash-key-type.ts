import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The hash key type. Valid values are "STRING" or "NUMBER" */
export const HashKeyType = {
  String: "STRING",
  Number: "NUMBER",
} as const;
export type HashKeyType = (typeof HashKeyType)[keyof typeof HashKeyType] | (string & {});

export const hashKeyTypeSchema: EnumSchema<HashKeyType> = s.enumOf<HashKeyType>(HashKeyType);
