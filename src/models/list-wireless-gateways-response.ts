import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  wirelessGatewayStatisticsSchema,
  type WirelessGatewayStatistics,
} from "./wireless-gateway-statistics.js";

export type ListWirelessGatewaysResponse = {
  /**
   * The token to use to get the next set of results, or null if there are no additional results.
   */
  nextToken?: string;
  /** The ID of the wireless gateway. */
  wirelessGatewayList?: WirelessGatewayStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWirelessGatewaysResponseSchema: Schema<ListWirelessGatewaysResponse> =
  s.object<ListWirelessGatewaysResponse>(
    {
      nextToken: s.optional(s.string()),
      wirelessGatewayList: s.optional(s.array(s.lazy(() => wirelessGatewayStatisticsSchema))),
      _keysMap: {
        nextToken: "NextToken",
        wirelessGatewayList: "WirelessGatewayList",
      },
    },
    { additionalProperties: s.json() },
  );
