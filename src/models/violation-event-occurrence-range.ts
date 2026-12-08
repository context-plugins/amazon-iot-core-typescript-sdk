import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ViolationEventOccurrenceRange = {
  /** The start date and time of a time period in which violation events occurred. */
  startTime: Date;
  /** The end date and time of a time period in which violation events occurred. */
  endTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const violationEventOccurrenceRangeSchema: Schema<ViolationEventOccurrenceRange> =
  s.object<ViolationEventOccurrenceRange>(
    {
      startTime: s.dateTime(),
      endTime: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
