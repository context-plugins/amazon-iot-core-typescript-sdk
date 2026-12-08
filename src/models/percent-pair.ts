import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PercentPair = {
  /** The percentile. */
  percent?: number;
  /** The value of the percentile. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const percentPairSchema: Schema<PercentPair> = s.object<PercentPair>(
  {
    percent: s.optional(s.float64()),
    value: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
