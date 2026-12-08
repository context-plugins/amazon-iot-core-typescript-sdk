import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { percentPairSchema, type PercentPair } from "./percent-pair.js";

export type GetPercentilesResponse = {
  /** The percentile values of the aggregated fields. */
  percentiles?: PercentPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPercentilesResponseSchema: Schema<GetPercentilesResponse> = s.object<GetPercentilesResponse>(
  {
    percentiles: s.optional(s.array(s.lazy(() => percentPairSchema))),
  },
  { additionalProperties: s.json() },
);
