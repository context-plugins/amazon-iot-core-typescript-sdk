import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LocationTimestamp = {
  /** An expression that returns a long epoch time value. */
  value: string;
  /**
   * The precision of the timestamp value that results from the expression described in value. Valid
   * values: SECONDS | MILLISECONDS | MICROSECONDS | NANOSECONDS. The default is MILLISECONDS.
   */
  unit?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const locationTimestampSchema: Schema<LocationTimestamp> = s.object<LocationTimestamp>(
  {
    value: s.string(),
    unit: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
