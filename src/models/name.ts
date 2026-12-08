import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the aggregation type. */
export const Name = {
  Statistics: "Statistics",
  Percentiles: "Percentiles",
  Cardinality: "Cardinality",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
