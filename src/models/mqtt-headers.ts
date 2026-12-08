import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userPropertySchema, type UserProperty } from "./user-property.js";

export type MqttHeaders = {
  /**
   * An Enum string value that indicates whether the payload is formatted as UTF-8. Valid values are
   * UNSPECIFIED_BYTES and UTF8_DATA. For more information, see Payload Format Indicator from the
   * MQTT Version 5.0 specification. Supports substitution templates.
   */
  payloadFormatIndicator?: string;
  /**
   * A UTF-8 encoded string that describes the content of the publishing message. For more
   * information, see Content Type from the MQTT Version 5.0 specification. Supports substitution
   * templates.
   */
  contentType?: string;
  /**
   * A UTF-8 encoded string that's used as the topic name for a response message. The response topic
   * is used to describe the topic which the receiver should publish to as part of the
   * request-response flow. The topic must not contain wildcard characters. For more information,
   * see Response Topic from the MQTT Version 5.0 specification. Supports substitution templates.
   */
  responseTopic?: string;
  /**
   * The base64-encoded binary data used by the sender of the request message to identify which
   * request the response message is for when it's received. For more information, see Correlation
   * Data from the MQTT Version 5.0 specification. This binary data must be based64-encoded.
   * Supports substitution templates.
   */
  correlationData?: string;
  /**
   * A user-defined integer value that will persist a message at the message broker for a specified
   * amount of time to ensure that the message will expire if it's no longer relevant to the
   * subscriber. The value of messageExpiry represents the number of seconds before it expires. For
   * more information about the limits of messageExpiry, see Amazon Web Services IoT Core message
   * broker and protocol limits and quotas from the Amazon Web Services Reference Guide. Supports
   * substitution templates.
   */
  messageExpiry?: string;
  /** An array of key-value pairs that you define in the MQTT5 header. */
  userProperties?: UserProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mqttHeadersSchema: Schema<MqttHeaders> = s.object<MqttHeaders>(
  {
    payloadFormatIndicator: s.optional(s.string()),
    contentType: s.optional(s.string()),
    responseTopic: s.optional(s.string()),
    correlationData: s.optional(s.string()),
    messageExpiry: s.optional(s.string()),
    userProperties: s.optional(s.array(s.lazy(() => userPropertySchema))),
  },
  { additionalProperties: s.json() },
);
