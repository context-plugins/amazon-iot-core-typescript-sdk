import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mqttHeadersSchema, type MqttHeaders } from "./mqtt-headers.js";

export type RepublishAction = {
  /** The ARN of the IAM role that grants access. */
  roleArn: string;
  /** The name of the MQTT topic. */
  topic: string;
  /**
   * The Quality of Service (QoS) level to use when republishing messages. The default value is 0.
   */
  qos?: number;
  headers?: MqttHeaders;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const republishActionSchema: Schema<RepublishAction> = s.object<RepublishAction>(
  {
    roleArn: s.string(),
    topic: s.string(),
    qos: s.optional(s.int()),
    headers: s.optional(s.lazy(() => mqttHeadersSchema)),
  },
  { additionalProperties: s.json() },
);
