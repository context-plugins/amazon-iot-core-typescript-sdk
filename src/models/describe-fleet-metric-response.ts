import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationTypeSchema, type AggregationType } from "./aggregation-type.js";
import { unitSchema, type Unit } from "./unit.js";

export type DescribeFleetMetricResponse = {
  /** The name of the fleet metric to describe. */
  metricName?: string;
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
  /** The fleet metric description. */
  description?: string;
  /** The query version. */
  queryVersion?: string;
  /** The name of the index to search. */
  indexName?: string;
  /** The date when the fleet metric is created. */
  creationDate?: Date;
  /** The date when the fleet metric is last modified. */
  lastModifiedDate?: Date;
  /**
   * Used to support unit transformation such as milliseconds to seconds. The unit must be supported
   * by CW metric.
   */
  unit?: Unit;
  /** The version of the fleet metric. */
  version?: number;
  /** The ARN of the fleet metric to describe. */
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetMetricResponseSchema: Schema<DescribeFleetMetricResponse> =
  s.object<DescribeFleetMetricResponse>(
    {
      metricName: s.optional(s.string()),
      queryString: s.optional(s.string()),
      aggregationType: s.optional(s.lazy(() => aggregationTypeSchema)),
      period: s.optional(s.int()),
      aggregationField: s.optional(s.string()),
      description: s.optional(s.string()),
      queryVersion: s.optional(s.string()),
      indexName: s.optional(s.string()),
      creationDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      unit: s.optional(s.lazy(() => unitSchema)),
      version: s.optional(s.int()),
      metricArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
