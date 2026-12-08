import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Device state defines the device status of sidewalk device. */
export const DeviceState = {
  Provisioned: "Provisioned",
  RegisteredNotSeen: "RegisteredNotSeen",
  RegisteredReachable: "RegisteredReachable",
  RegisteredUnreachable: "RegisteredUnreachable",
} as const;
export type DeviceState = (typeof DeviceState)[keyof typeof DeviceState] | (string & {});

export const deviceStateSchema: EnumSchema<DeviceState> = s.enumOf<DeviceState>(DeviceState);
