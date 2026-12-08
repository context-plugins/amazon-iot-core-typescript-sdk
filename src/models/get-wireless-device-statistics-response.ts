import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanDeviceMetadataSchema, type LoRaWanDeviceMetadata } from "./lo-ra-wan-device-metadata.js";
import { sidewalkDeviceMetadataSchema, type SidewalkDeviceMetadata } from "./sidewalk-device-metadata.js";

export type GetWirelessDeviceStatisticsResponse = {
  /** The ID of the wireless device. */
  wirelessDeviceId?: string;
  /**
   * The date and time when the most recent uplink was received. This value is only valid for 3
   * months.
   */
  lastUplinkReceivedAt?: string;
  loRaWan?: LoRaWanDeviceMetadata;
  sidewalk?: SidewalkDeviceMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessDeviceStatisticsResponseSchema: Schema<GetWirelessDeviceStatisticsResponse> =
  s.object<GetWirelessDeviceStatisticsResponse>(
    {
      wirelessDeviceId: s.optional(s.string()),
      lastUplinkReceivedAt: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanDeviceMetadataSchema)),
      sidewalk: s.optional(s.lazy(() => sidewalkDeviceMetadataSchema)),
      _keysMap: {
        wirelessDeviceId: "WirelessDeviceId",
        lastUplinkReceivedAt: "LastUplinkReceivedAt",
        loRaWan: "LoRaWAN",
        sidewalk: "Sidewalk",
      },
    },
    { additionalProperties: s.json() },
  );
