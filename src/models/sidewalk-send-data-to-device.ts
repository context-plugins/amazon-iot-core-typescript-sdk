import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageTypeSchema, type MessageType } from "./message-type.js";

export type SidewalkSendDataToDevice = {
  /** The sequence number. */
  seq?: number;
  messageType?: MessageType;
  /** The duration of time in seconds to retry sending the ACK. */
  ackModeRetryDurationSecs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkSendDataToDeviceSchema: Schema<SidewalkSendDataToDevice> =
  s.object<SidewalkSendDataToDevice>(
    {
      seq: s.optional(s.int()),
      messageType: s.optional(s.lazy(() => messageTypeSchema)),
      ackModeRetryDurationSecs: s.optional(s.int()),
      _keysMap: {
        seq: "Seq",
        messageType: "MessageType",
        ackModeRetryDurationSecs: "AckModeRetryDurationSecs",
      },
    },
    { additionalProperties: s.json() },
  );
