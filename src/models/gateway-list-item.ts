import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GatewayListItem = {
  /**
   * The ID of the wireless gateways that you want to add to the list of gateways when sending
   * downlink messages.
   */
  gatewayId: string;
  /**
   * The frequency to use for the gateways when sending a downlink message to the wireless device.
   */
  downlinkFrequency: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayListItemSchema: Schema<GatewayListItem> = s.object<GatewayListItem>(
  {
    gatewayId: s.string(),
    downlinkFrequency: s.int(),
    _keysMap: {
      gatewayId: "GatewayId",
      downlinkFrequency: "DownlinkFrequency",
    },
  },
  { additionalProperties: s.json() },
);
