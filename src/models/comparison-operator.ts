import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The operator that relates the thing measured (metric) to the criteria (containing a value or
 * statisticalThreshold). Valid operators include: string-list: in-set and not-in-set number-list:
 * in-set and not-in-set ip-address-list: in-cidr-set and not-in-cidr-set number: less-than,
 * less-than-equals, greater-than, and greater-than-equals
 */
export const ComparisonOperator = {
  LessThan: "less-than",
  LessThanEquals: "less-than-equals",
  GreaterThan: "greater-than",
  GreaterThanEquals: "greater-than-equals",
  InCidrSet: "in-cidr-set",
  NotInCidrSet: "not-in-cidr-set",
  InPortSet: "in-port-set",
  NotInPortSet: "not-in-port-set",
  InSet: "in-set",
  NotInSet: "not-in-set",
} as const;
export type ComparisonOperator = (typeof ComparisonOperator)[keyof typeof ComparisonOperator] | (string & {});

export const comparisonOperatorSchema: EnumSchema<ComparisonOperator> =
  s.enumOf<ComparisonOperator>(ComparisonOperator);
