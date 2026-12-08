import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRetainedMessageResponse = {
  /** The topic name to which the retained message was published. */
  topic?: string;
  /** The Base64-encoded message payload of the retained message body. */
  payload?: string;
  /** The quality of service (QoS) level used to publish the retained message. */
  qos?: number;
  /** The Epoch date and time, in milliseconds, when the retained message was stored by IoT. */
  lastModifiedTime?: number;
  /**
   * A base64-encoded JSON string that includes an array of JSON objects, or null if the retained
   * message doesn't include any user properties. The following example userProperties parameter is
   * a JSON string that represents two user properties. Note that it will be base64-encoded:
   * [{"deviceName": "alpha"}, {"deviceCnt": "45"}]
   */
  userProperties?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRetainedMessageResponseSchema: Schema<GetRetainedMessageResponse> =
  s.object<GetRetainedMessageResponse>(
    {
      topic: s.optional(s.string()),
      payload: s.optional(s.string()),
      qos: s.optional(s.int()),
      lastModifiedTime: s.optional(s.int()),
      userProperties: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
