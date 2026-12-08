import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionStatusSchema, type ConnectionStatus } from "./connection-status.js";

export type GetWirelessGatewayStatisticsResponse = {
  /** The ID of the wireless gateway. */
  wirelessGatewayId?: string;
  /**
   * The date and time when the most recent uplink was received. This value is only valid for 3
   * months.
   */
  lastUplinkReceivedAt?: string;
  /** The connection status of the wireless gateway. */
  connectionStatus?: ConnectionStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWirelessGatewayStatisticsResponseSchema: Schema<GetWirelessGatewayStatisticsResponse> =
  s.object<GetWirelessGatewayStatisticsResponse>(
    {
      wirelessGatewayId: s.optional(s.string()),
      lastUplinkReceivedAt: s.optional(s.string()),
      connectionStatus: s.optional(s.lazy(() => connectionStatusSchema)),
      _keysMap: {
        wirelessGatewayId: "WirelessGatewayId",
        lastUplinkReceivedAt: "LastUplinkReceivedAt",
        connectionStatus: "ConnectionStatus",
      },
    },
    { additionalProperties: s.json() },
  );
