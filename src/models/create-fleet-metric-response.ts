import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateFleetMetricResponse = {
  /** The name of the fleet metric to create. */
  metricName?: string;
  /** The Amazon Resource Name (ARN) of the new fleet metric. */
  metricArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createFleetMetricResponseSchema: Schema<CreateFleetMetricResponse> =
  s.object<CreateFleetMetricResponse>(
    {
      metricName: s.optional(s.string()),
      metricArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
