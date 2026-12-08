import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const DimensionValueOperator = {
  In: "IN",
  NotIn: "NOT_IN",
} as const;
export type DimensionValueOperator =
  | (typeof DimensionValueOperator)[keyof typeof DimensionValueOperator]
  | (string & {});

export const dimensionValueOperatorSchema: EnumSchema<DimensionValueOperator> =
  s.enumOf<DimensionValueOperator>(DimensionValueOperator);
