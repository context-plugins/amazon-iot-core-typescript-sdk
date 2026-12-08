import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GnssCapture = {
  /** Payload that contains the GNSS scan result, or NAV message, in hexadecimal notation. */
  payload: string;
  /**
   * Optional parameter that gives an estimate of the time when the GNSS scan information is taken,
   * in seconds GPS time (GPST). If capture time is not specified, the local server time is used.
   */
  captureTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gnssCaptureSchema: Schema<GnssCapture> = s.object<GnssCapture>(
  {
    payload: s.string(),
    captureTime: s.optional(s.float64()),
    _keysMap: {
      payload: "Payload",
      captureTime: "CaptureTime",
    },
  },
  { additionalProperties: s.json() },
);
