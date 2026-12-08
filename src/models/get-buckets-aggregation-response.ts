import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketSchema, type Bucket } from "./bucket.js";

export type GetBucketsAggregationResponse = {
  /** The total number of things that fit the query string criteria. */
  totalCount?: number;
  /**
   * The main part of the response with a list of buckets. Each bucket contains a keyValue and a
   * count. keyValue: The aggregation field value counted for the particular bucket. count: The
   * number of documents that have that value.
   */
  buckets?: Bucket[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBucketsAggregationResponseSchema: Schema<GetBucketsAggregationResponse> =
  s.object<GetBucketsAggregationResponse>(
    {
      totalCount: s.optional(s.int()),
      buckets: s.optional(s.array(s.lazy(() => bucketSchema))),
    },
    { additionalProperties: s.json() },
  );
