import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statisticsSchema, type Statistics } from "./statistics.js";

export type GetStatisticsResponse = {
  statistics?: Statistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStatisticsResponseSchema: Schema<GetStatisticsResponse> = s.object<GetStatisticsResponse>(
  {
    statistics: s.optional(s.lazy(() => statisticsSchema)),
  },
  { additionalProperties: s.json() },
);
