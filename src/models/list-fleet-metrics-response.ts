import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fleetMetricNameAndArnSchema, type FleetMetricNameAndArn } from "./fleet-metric-name-and-arn.js";

export type ListFleetMetricsResponse = {
  /** The list of fleet metrics objects. */
  fleetMetrics?: FleetMetricNameAndArn[];
  /**
   * The token for the next set of results. Will not be returned if the operation has returned all
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFleetMetricsResponseSchema: Schema<ListFleetMetricsResponse> =
  s.object<ListFleetMetricsResponse>(
    {
      fleetMetrics: s.optional(s.array(s.lazy(() => fleetMetricNameAndArnSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
