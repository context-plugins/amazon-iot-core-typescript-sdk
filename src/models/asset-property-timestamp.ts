import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetPropertyTimestamp = {
  /** A string that contains the time in seconds since epoch. Accepts substitution templates. */
  timeInSeconds: string;
  /**
   * Optional. A string that contains the nanosecond time offset. Accepts substitution templates.
   */
  offsetInNanos?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPropertyTimestampSchema: Schema<AssetPropertyTimestamp> = s.object<AssetPropertyTimestamp>(
  {
    timeInSeconds: s.string(),
    offsetInNanos: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
