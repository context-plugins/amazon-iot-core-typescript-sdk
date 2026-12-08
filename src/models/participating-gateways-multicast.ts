import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParticipatingGatewaysMulticast = {
  /**
   * The list of gateways that you want to use for sending the multicast downlink message. Each
   * downlink message will be sent to all the gateways in the list in the order that you provided.
   * If the gateway list is empty, then AWS IoT Core for LoRaWAN chooses the gateways that were most
   * recently used by the devices to send an uplink message.
   */
  gatewayList?: string[];
  /**
   * The duration of time in milliseconds for which AWS IoT Core for LoRaWAN will wait before
   * transmitting the multicast payload to the next gateway in the list.
   */
  transmissionInterval?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participatingGatewaysMulticastSchema: Schema<ParticipatingGatewaysMulticast> =
  s.object<ParticipatingGatewaysMulticast>(
    {
      gatewayList: s.optional(s.array(s.string())),
      transmissionInterval: s.optional(s.int()),
      _keysMap: {
        gatewayList: "GatewayList",
        transmissionInterval: "TransmissionInterval",
      },
    },
    { additionalProperties: s.json() },
  );
