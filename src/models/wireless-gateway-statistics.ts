import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loRaWanGatewaySchema, type LoRaWanGateway } from "./lo-ra-wan-gateway.js";

export type WirelessGatewayStatistics = {
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** The ID of the wireless gateway reporting the data. */
  id?: string;
  /** The name of the resource. */
  name?: string;
  /** The description of the resource. */
  description?: string;
  loRaWan?: LoRaWanGateway;
  /**
   * The date and time when the most recent uplink was received. This value is only valid for 3
   * months.
   */
  lastUplinkReceivedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wirelessGatewayStatisticsSchema: Schema<WirelessGatewayStatistics> =
  s.object<WirelessGatewayStatistics>(
    {
      arn: s.optional(s.string()),
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      loRaWan: s.optional(s.lazy(() => loRaWanGatewaySchema)),
      lastUplinkReceivedAt: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        id: "Id",
        name: "Name",
        description: "Description",
        loRaWan: "LoRaWAN",
        lastUplinkReceivedAt: "LastUplinkReceivedAt",
      },
    },
    { additionalProperties: s.json() },
  );
