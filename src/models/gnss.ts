import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Gnss = {
  /** Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation. */
  payload: string;
  /**
   * Optional parameter that gives an estimate of the time when the GNSS scan information is taken,
   * in seconds GPS time (GPST). If capture time is not specified, the local server time is used.
   */
  captureTime?: number;
  /**
   * Optional value that gives the capture time estimate accuracy, in seconds. If capture time
   * accuracy is not specified, default value of 300 is used.
   */
  captureTimeAccuracy?: number;
  /**
   * Optional assistance position information, specified using latitude and longitude values in
   * degrees. The coordinates are inside the WGS84 reference frame.
   */
  assistPosition?: number[];
  /**
   * Optional assistance altitude, which is the altitude of the device at capture time, specified in
   * meters above the WGS84 reference ellipsoid.
   */
  assistAltitude?: number;
  /**
   * Optional parameter that forces 2D solve, which modifies the positioning algorithm to a 2D
   * solution problem. When this parameter is specified, the assistance altitude should have an
   * accuracy of at least 10 meters.
   */
  use2DSolver?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gnssSchema: Schema<Gnss> = s.object<Gnss>(
  {
    payload: s.string(),
    captureTime: s.optional(s.float64()),
    captureTimeAccuracy: s.optional(s.float64()),
    assistPosition: s.optional(s.array(s.float64())),
    assistAltitude: s.optional(s.float64()),
    use2DSolver: s.optional(s.boolean()),
    _keysMap: {
      payload: "Payload",
      captureTime: "CaptureTime",
      captureTimeAccuracy: "CaptureTimeAccuracy",
      assistPosition: "AssistPosition",
      assistAltitude: "AssistAltitude",
      use2DSolver: "Use2DSolver",
    },
  },
  { additionalProperties: s.json() },
);
