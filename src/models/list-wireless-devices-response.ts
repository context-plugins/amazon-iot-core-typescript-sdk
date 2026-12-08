import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  wirelessDeviceStatisticsSchema,
  type WirelessDeviceStatistics,
} from "./wireless-device-statistics.js";

export type ListWirelessDevicesResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** The ID of the wireless device. */
  wirelessDeviceList?: WirelessDeviceStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWirelessDevicesResponseSchema: Schema<ListWirelessDevicesResponse> =
  s.object<ListWirelessDevicesResponse>(
    {
      nextToken: s.optional(s.string()),
      wirelessDeviceList: s.optional(s.array(s.lazy(() => wirelessDeviceStatisticsSchema))),
      _keysMap: {
        nextToken: "NextToken",
        wirelessDeviceList: "WirelessDeviceList",
      },
    },
    { additionalProperties: s.json() },
  );
