import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { termsAggregationSchema, type TermsAggregation } from "./terms-aggregation.js";

export type BucketsAggregationType = {
  termsAggregation?: TermsAggregation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketsAggregationTypeSchema: Schema<BucketsAggregationType> = s.object<BucketsAggregationType>(
  {
    termsAggregation: s.optional(s.lazy(() => termsAggregationSchema)),
  },
  { additionalProperties: s.json() },
);
