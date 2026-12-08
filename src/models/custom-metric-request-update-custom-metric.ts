import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomMetricRequestUpdateCustomMetric = {
  /**
   * Field represents a friendly name in the console for the custom metric, it doesn't have to be
   * unique. Don't use this name as the metric identifier in the device metric report. Can be
   * updated.
   */
  displayName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customMetricRequestUpdateCustomMetricSchema: Schema<CustomMetricRequestUpdateCustomMetric> =
  s.object<CustomMetricRequestUpdateCustomMetric>(
    {
      displayName: s.string(),
    },
    { additionalProperties: s.json() },
  );
