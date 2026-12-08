import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Sidewalk devices, such as provisioned or registered. */
export const StatusSidewalkListDevice = {
  Provisioned: "PROVISIONED",
  Registered: "REGISTERED",
  Activated: "ACTIVATED",
  Unknown: "UNKNOWN",
} as const;
export type StatusSidewalkListDevice =
  | (typeof StatusSidewalkListDevice)[keyof typeof StatusSidewalkListDevice]
  | (string & {});

export const statusSidewalkListDeviceSchema: EnumSchema<StatusSidewalkListDevice> =
  s.enumOf<StatusSidewalkListDevice>(StatusSidewalkListDevice);
