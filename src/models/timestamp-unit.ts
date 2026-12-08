import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The precision of the timestamp written with each data point. Valid values are s (seconds), ms
 * (milliseconds), us (microseconds), and ns (nanoseconds). If omitted, the topic rule action uses
 * ms.
 */
export const TimestampUnit = {
  S: "s",
  Ms: "ms",
  Us: "us",
  Ns: "ns",
} as const;
export type TimestampUnit = (typeof TimestampUnit)[keyof typeof TimestampUnit] | (string & {});

export const timestampUnitSchema: EnumSchema<TimestampUnit> = s.enumOf<TimestampUnit>(TimestampUnit);
