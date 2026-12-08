import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of violation event. */
export const ViolationEventType = {
  InAlarm: "in-alarm",
  AlarmCleared: "alarm-cleared",
  AlarmInvalidated: "alarm-invalidated",
} as const;
export type ViolationEventType = (typeof ViolationEventType)[keyof typeof ViolationEventType] | (string & {});

export const violationEventTypeSchema: EnumSchema<ViolationEventType> =
  s.enumOf<ViolationEventType>(ViolationEventType);
