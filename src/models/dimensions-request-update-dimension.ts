import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DimensionsRequestUpdateDimension = {
  /**
   * Specifies the value or list of values for the dimension. For TOPIC_FILTER dimensions, this is a
   * pattern used to match the MQTT topic (for example, "admin/#").
   */
  stringValues: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionsRequestUpdateDimensionSchema: Schema<DimensionsRequestUpdateDimension> =
  s.object<DimensionsRequestUpdateDimension>(
    {
      stringValues: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
