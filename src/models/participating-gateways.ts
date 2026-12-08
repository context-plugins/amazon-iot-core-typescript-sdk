import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { downlinkModeSchema, type DownlinkMode } from "./downlink-mode.js";
import { gatewayListItemSchema, type GatewayListItem } from "./gateway-list-item.js";

export type ParticipatingGateways = {
  /**
   * Indicates whether to send the downlink message in sequential mode or concurrent mode, or to use
   * only the chosen gateways from the previous uplink message transmission.
   */
  downlinkMode: DownlinkMode;
  /** The list of gateways that you want to use for sending the downlink data traffic. */
  gatewayList: GatewayListItem[];
  /**
   * The duration of time for which AWS IoT Core for LoRaWAN will wait before transmitting the
   * payload to the next gateway.
   */
  transmissionInterval: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participatingGatewaysSchema: Schema<ParticipatingGateways> = s.object<ParticipatingGateways>(
  {
    downlinkMode: downlinkModeSchema,
    gatewayList: s.array(s.lazy(() => gatewayListItemSchema)),
    transmissionInterval: s.int(),
    _keysMap: {
      downlinkMode: "DownlinkMode",
      gatewayList: "GatewayList",
      transmissionInterval: "TransmissionInterval",
    },
  },
  { additionalProperties: s.json() },
);
