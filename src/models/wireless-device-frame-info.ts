import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WirelessDeviceFrameInfo = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type WirelessDeviceFrameInfo =
  | (typeof WirelessDeviceFrameInfo)[keyof typeof WirelessDeviceFrameInfo]
  | (string & {});

export const wirelessDeviceFrameInfoSchema: EnumSchema<WirelessDeviceFrameInfo> =
  s.enumOf<WirelessDeviceFrameInfo>(WirelessDeviceFrameInfo);
