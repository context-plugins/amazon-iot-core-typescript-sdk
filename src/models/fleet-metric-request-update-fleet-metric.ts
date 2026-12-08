import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationTypeSchema, type AggregationType } from "./aggregation-type.js";
import { unitSchema, type Unit } from "./unit.js";

export type FleetMetricRequestUpdateFleetMetric = {
  /** The search query string. */
  queryString?: string;
  aggregationType?: AggregationType;
  /**
   * The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be
   * multiple of 60.
   */
  period?: number;
  /** The field to aggregate. */
  aggregationField?: string;
  /** The description of the fleet metric. */
  description?: string;
  /** The version of the query. */
  queryVersion?: string;
  /** The name of the index to search. */
  indexName: string;
  /**
   * Used to support unit transformation such as milliseconds to seconds. The unit must be supported
   * by CW metric.
   */
  unit?: Unit;
  /** The expected version of the fleet metric record in the registry. */
  expectedVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetMetricRequestUpdateFleetMetricSchema: Schema<FleetMetricRequestUpdateFleetMetric> =
  s.object<FleetMetricRequestUpdateFleetMetric>(
    {
      queryString: s.optional(s.string()),
      aggregationType: s.optional(s.lazy(() => aggregationTypeSchema)),
      period: s.optional(s.int()),
      aggregationField: s.optional(s.string()),
      description: s.optional(s.string()),
      queryVersion: s.optional(s.string()),
      indexName: s.string(),
      unit: s.optional(s.lazy(() => unitSchema)),
      expectedVersion: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
