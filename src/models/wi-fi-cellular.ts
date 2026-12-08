import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WiFiCellular = {
  /**
   * The confidence level for WiFi and cellular position estimates, expressed as a percentage. This
   * value determines the size of the confidence area or uncertainty radius for the estimated
   * position. A higher confidence level produces a larger uncertainty radius, while a lower
   * confidence level produces a smaller, more precise radius. Valid range: 50 to 99 inclusive. If
   * not specified, the default value of 68 is used, which corresponds to approximately one standard
   * deviation of the normal distribution.
   */
  confidencePercent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wiFiCellularSchema: Schema<WiFiCellular> = s.object<WiFiCellular>(
  {
    confidencePercent: s.optional(s.int()),
    _keysMap: {
      confidencePercent: "ConfidencePercent",
    },
  },
  { additionalProperties: s.json() },
);
