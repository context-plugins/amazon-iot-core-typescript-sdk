import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how the dimensionValues of a dimension are interpreted. For example, for dimension type
 * TOPIC_FILTER, the IN operator, a message will be counted only if its topic matches one of the
 * topic filters. With NOT_IN operator, a message will be counted only if it doesn't match any of
 * the topic filters. The operator is optional: if it's not provided (is null), it will be
 * interpreted as IN.
 */
export const Operator = {
  In: "IN",
  NotIn: "NOT_IN",
} as const;
export type Operator = (typeof Operator)[keyof typeof Operator] | (string & {});

export const operatorSchema: EnumSchema<Operator> = s.enumOf<Operator>(Operator);
