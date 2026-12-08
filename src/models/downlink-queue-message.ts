import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  loRaWanSendDataToDeviceSchema,
  type LoRaWanSendDataToDevice,
} from "./lo-ra-wan-send-data-to-device.js";

export type DownlinkQueueMessage = {
  /**
   * The message ID assigned by IoT Wireless to each downlink message, which helps identify the
   * message.
   */
  messageId?: string;
  /**
   * The transmit mode to use for sending data to the wireless device. This can be 0 for UM
   * (unacknowledge mode) or 1 for AM (acknowledge mode).
   */
  transmitMode?: number;
  /** The time at which Iot Wireless received the downlink message. */
  receivedAt?: string;
  loRaWan?: LoRaWanSendDataToDevice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const downlinkQueueMessageSchema: Schema<DownlinkQueueMessage> = s.object<DownlinkQueueMessage>(
  {
    messageId: s.optional(s.string()),
    transmitMode: s.optional(s.int()),
    receivedAt: s.optional(s.string()),
    loRaWan: s.optional(s.lazy(() => loRaWanSendDataToDeviceSchema)),
    _keysMap: {
      messageId: "MessageId",
      transmitMode: "TransmitMode",
      receivedAt: "ReceivedAt",
      loRaWan: "LoRaWAN",
    },
  },
  { additionalProperties: s.json() },
);
