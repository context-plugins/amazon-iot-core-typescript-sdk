import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Used to support unit transformation such as milliseconds to seconds. The unit must be supported
 * by CW metric.
 */
export const Unit = {
  Seconds: "Seconds",
  Microseconds: "Microseconds",
  Milliseconds: "Milliseconds",
  Bytes: "Bytes",
  Kilobytes: "Kilobytes",
  Megabytes: "Megabytes",
  Gigabytes: "Gigabytes",
  Terabytes: "Terabytes",
  Bits: "Bits",
  Kilobits: "Kilobits",
  Megabits: "Megabits",
  Gigabits: "Gigabits",
  Terabits: "Terabits",
  Percent: "Percent",
  Count: "Count",
  BytesSecond: "Bytes/Second",
  KilobytesSecond: "Kilobytes/Second",
  MegabytesSecond: "Megabytes/Second",
  GigabytesSecond: "Gigabytes/Second",
  TerabytesSecond: "Terabytes/Second",
  BitsSecond: "Bits/Second",
  KilobitsSecond: "Kilobits/Second",
  MegabitsSecond: "Megabits/Second",
  GigabitsSecond: "Gigabits/Second",
  TerabitsSecond: "Terabits/Second",
  CountSecond: "Count/Second",
  None: "None",
} as const;
export type Unit = (typeof Unit)[keyof typeof Unit] | (string & {});

export const unitSchema: EnumSchema<Unit> = s.enumOf<Unit>(Unit);
