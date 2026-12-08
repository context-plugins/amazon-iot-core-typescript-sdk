import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The comparison operator for the command parameter. IN_RANGE, and NOT_IN_RANGE operators include
 * boundary values.
 */
export const ComparisonOperatorAwsIoTCommandsApi = {
  Equals: "EQUALS",
  NotEquals: "NOT_EQUALS",
  LessThan: "LESS_THAN",
  LessThanEquals: "LESS_THAN_EQUALS",
  GreaterThan: "GREATER_THAN",
  GreaterThanEquals: "GREATER_THAN_EQUALS",
  InSet: "IN_SET",
  NotInSet: "NOT_IN_SET",
  InRange: "IN_RANGE",
  NotInRange: "NOT_IN_RANGE",
} as const;
export type ComparisonOperatorAwsIoTCommandsApi =
  | (typeof ComparisonOperatorAwsIoTCommandsApi)[keyof typeof ComparisonOperatorAwsIoTCommandsApi]
  | (string & {});

export const comparisonOperatorAwsIoTCommandsApiSchema: EnumSchema<ComparisonOperatorAwsIoTCommandsApi> =
  s.enumOf<ComparisonOperatorAwsIoTCommandsApi>(ComparisonOperatorAwsIoTCommandsApi);
