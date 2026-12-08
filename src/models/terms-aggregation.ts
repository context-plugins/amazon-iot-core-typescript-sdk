import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TermsAggregation = {
  /** The number of buckets to return in the response. Default to 10. */
  maxBuckets?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const termsAggregationSchema: Schema<TermsAggregation> = s.object<TermsAggregation>(
  {
    maxBuckets: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
