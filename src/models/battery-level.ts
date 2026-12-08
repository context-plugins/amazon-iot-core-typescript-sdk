import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sidewalk device battery level. */
export const BatteryLevel = {
  Normal: "normal",
  Low: "low",
  Critical: "critical",
} as const;
export type BatteryLevel = (typeof BatteryLevel)[keyof typeof BatteryLevel] | (string & {});

export const batteryLevelSchema: EnumSchema<BatteryLevel> = s.enumOf<BatteryLevel>(BatteryLevel);
