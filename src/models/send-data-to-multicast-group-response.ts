import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SendDataToMulticastGroupResponse = {
  messageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sendDataToMulticastGroupResponseSchema: Schema<SendDataToMulticastGroupResponse> =
  s.object<SendDataToMulticastGroupResponse>(
    {
      messageId: s.optional(s.string()),
      _keysMap: {
        messageId: "MessageId",
      },
    },
    { additionalProperties: s.json() },
  );
