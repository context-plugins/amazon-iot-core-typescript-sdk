import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendDataToWirelessDeviceResponse = {
  /** The ID of the message sent to the wireless device. */
  messageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendDataToWirelessDeviceResponseSchema: Schema<SendDataToWirelessDeviceResponse> =
  s.object<SendDataToWirelessDeviceResponse>(
    {
      messageId: s.optional(s.string()),
      _keysMap: {
        messageId: "MessageId",
      },
    },
    { additionalProperties: s.json() },
  );
