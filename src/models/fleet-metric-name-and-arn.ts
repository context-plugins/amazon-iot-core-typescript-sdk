import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetMetricNameAndArn = {
  /** The fleet metric name. */
  metricName?: string;
  /** The fleet metric ARN. */
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetMetricNameAndArnSchema: Schema<FleetMetricNameAndArn> = s.object<FleetMetricNameAndArn>(
  {
    metricName: s.optional(s.string()),
    metricArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
