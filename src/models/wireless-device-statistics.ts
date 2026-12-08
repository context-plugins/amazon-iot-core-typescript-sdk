import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fuotaDeviceStatusSchema, type FuotaDeviceStatus } from "./fuota-device-status.js";
import { loRaWanListDeviceSchema, type LoRaWanListDevice } from "./lo-ra-wan-list-device.js";
import {
  positioningWirelessDeviceStatisticsSchema,
  type PositioningWirelessDeviceStatistics,
} from "./positioning-wireless-device-statistics.js";
import { sidewalkListDeviceSchema, type SidewalkListDevice } from "./sidewalk-list-device.js";
import { typeSidewalkSchema, type TypeSidewalk } from "./type-sidewalk.js";

export type WirelessDeviceStatistics = {
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** The ID of the wireless device reporting the data. */
  id?: string;
  /** The wireless device type. */
  type?: TypeSidewalk;
  /** The name of the resource. */
  name?: string;
  /** The name of the destination to which the device is assigned. */
  destinationName?: string;
  /**
   * The date and time when the most recent uplink was received. Theis value is only valid for 3
   * months.
   */
  lastUplinkReceivedAt?: string;
  loRaWan?: LoRaWanListDevice;
  sidewalk?: SidewalkListDevice;
  fuotaDeviceStatus?: FuotaDeviceStatus;
  /** The status of the wireless device in the multicast group. */
  multicastDeviceStatus?: string;
  mcGroupId?: number;
  /**
   * The integration status of the Device Location feature for LoRaWAN and Amazon Sidewalk enabled
   * devices.
   */
  positioning?: PositioningWirelessDeviceStatistics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessDeviceStatisticsSchema: Schema<WirelessDeviceStatistics> =
  s.object<WirelessDeviceStatistics>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeSidewalkSchema)),
      name: s.optional(s.string()),
      destinationName: s.optional(s.string()),
      lastUplinkReceivedAt: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanListDeviceSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkListDeviceSchema)),
      fuotaDeviceStatus: s.optional(s.lazy(() => fuotaDeviceStatusSchema)),
      multicastDeviceStatus: s.optional(s.string()),
      mcGroupId: s.optional(s.int()),
      positioning: s.optional(s.lazy(() => positioningWirelessDeviceStatisticsSchema)),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        type: "Type",
        name: "Name",
        destinationName: "DestinationName",
        lastUplinkReceivedAt: "LastUplinkReceivedAt",
        loRaWan: "LoRaWAN",
        sidewalk: "Sidewalk",
        fuotaDeviceStatus: "FuotaDeviceStatus",
        multicastDeviceStatus: "MulticastDeviceStatus",
        mcGroupId: "McGroupId",
        positioning: "Positioning",
      },
    },
    { additionalProperties: s.json() },
  );
