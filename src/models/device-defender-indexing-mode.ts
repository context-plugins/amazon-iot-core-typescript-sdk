import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Device Defender indexing mode. Valid values are: VIOLATIONS – Your thing index contains Device
 * Defender violations. To enable Device Defender indexing, deviceDefenderIndexingMode must not be
 * set to OFF. OFF - Device Defender indexing is disabled. For more information about Device
 * Defender violations, see Device Defender Detect.
 */
export const DeviceDefenderIndexingMode = {
  Off: "OFF",
  Violations: "VIOLATIONS",
} as const;
export type DeviceDefenderIndexingMode =
  | (typeof DeviceDefenderIndexingMode)[keyof typeof DeviceDefenderIndexingMode]
  | (string & {});

export const deviceDefenderIndexingModeSchema: EnumSchema<DeviceDefenderIndexingMode> =
  s.enumOf<DeviceDefenderIndexingMode>(DeviceDefenderIndexingMode);
