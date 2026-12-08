import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Accuracy = {
  /**
   * The horizontal accuracy of the estimated position, which is the difference between the
   * estimated location and the actual device location.
   */
  horizontalAccuracy?: number;
  /**
   * The vertical accuracy of the estimated position, which is the difference between the estimated
   * altitude and actual device latitude in meters.
   */
  verticalAccuracy?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accuracySchema: Schema<Accuracy> = s.object<Accuracy>(
  {
    horizontalAccuracy: s.optional(s.float64()),
    verticalAccuracy: s.optional(s.float64()),
    _keysMap: {
      horizontalAccuracy: "HorizontalAccuracy",
      verticalAccuracy: "VerticalAccuracy",
    },
  },
  { additionalProperties: s.json() },
);
