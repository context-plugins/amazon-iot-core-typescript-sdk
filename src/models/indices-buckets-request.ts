import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketsAggregationTypeSchema, type BucketsAggregationType } from "./buckets-aggregation-type.js";

export type IndicesBucketsRequest = {
  /** The name of the index to search. */
  indexName?: string;
  /** The search query string. */
  queryString: string;
  /** The aggregation field. */
  aggregationField: string;
  /** The version of the query. */
  queryVersion?: string;
  bucketsAggregationType: BucketsAggregationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indicesBucketsRequestSchema: Schema<IndicesBucketsRequest> = s.object<IndicesBucketsRequest>(
  {
    indexName: s.optional(s.string()),
    queryString: s.string(),
    aggregationField: s.string(),
    queryVersion: s.optional(s.string()),
    bucketsAggregationType: bucketsAggregationTypeSchema,
  },
  { additionalProperties: s.json() },
);
