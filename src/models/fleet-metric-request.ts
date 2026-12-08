import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationTypeSchema, type AggregationType } from "./aggregation-type.js";
import { tagSchema, type Tag } from "./tag.js";
import { unitFleetMetricRequestSchema, type UnitFleetMetricRequest } from "./unit-fleet-metric-request.js";

export type FleetMetricRequest = {
  /** The search query string. */
  queryString: string;
  aggregationType: AggregationType;
  /**
   * The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be
   * multiple of 60.
   */
  period: number;
  /** The field to aggregate. */
  aggregationField: string;
  /** The fleet metric description. */
  description?: string;
  /** The query version. */
  queryVersion?: string;
  /** The name of the index to search. */
  indexName?: string;
  /**
   * Used to support unit transformation such as milliseconds to seconds. The unit must be supported
   * by CW metric. Default to null.
   */
  unit?: UnitFleetMetricRequest;
  /** Metadata, which can be used to manage the fleet metric. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetMetricRequestSchema: Schema<FleetMetricRequest> = s.object<FleetMetricRequest>(
  {
    queryString: s.string(),
    aggregationType: aggregationTypeSchema,
    period: s.int(),
    aggregationField: s.string(),
    description: s.optional(s.string()),
    queryVersion: s.optional(s.string()),
    indexName: s.optional(s.string()),
    unit: s.optional(s.lazy(() => unitFleetMetricRequestSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
