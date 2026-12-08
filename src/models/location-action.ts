import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationTimestampSchema, type LocationTimestamp } from "./location-timestamp.js";

export type LocationAction = {
  /** The IAM role that grants permission to write to the Amazon Location resource. */
  roleArn: string;
  /** The name of the tracker resource in Amazon Location in which the location is updated. */
  trackerName: string;
  /** The unique ID of the device providing the location data. */
  deviceId: string;
  timestamp?: LocationTimestamp;
  /**
   * A string that evaluates to a double value that represents the latitude of the device's
   * location.
   */
  latitude: string;
  /**
   * A string that evaluates to a double value that represents the longitude of the device's
   * location.
   */
  longitude: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationActionSchema: Schema<LocationAction> = s.object<LocationAction>(
  {
    roleArn: s.string(),
    trackerName: s.string(),
    deviceId: s.string(),
    timestamp: s.optional(s.lazy(() => locationTimestampSchema)),
    latitude: s.string(),
    longitude: s.string(),
  },
  { additionalProperties: s.json() },
);
