import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EventWirelessDeviceEventLogOption = {
  Join: "Join",
  Rejoin: "Rejoin",
  UplinkData: "Uplink_Data",
  DownlinkData: "Downlink_Data",
  Registration: "Registration",
} as const;
export type EventWirelessDeviceEventLogOption =
  | (typeof EventWirelessDeviceEventLogOption)[keyof typeof EventWirelessDeviceEventLogOption]
  | (string & {});

export const eventWirelessDeviceEventLogOptionSchema: EnumSchema<EventWirelessDeviceEventLogOption> =
  s.enumOf<EventWirelessDeviceEventLogOption>(EventWirelessDeviceEventLogOption);
