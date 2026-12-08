import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetainedMessageSummary = {
  /** The topic name to which the retained message was published. */
  topic?: string;
  /** The size of the retained message's payload in bytes. */
  payloadSize?: number;
  /** The quality of service (QoS) level used to publish the retained message. */
  qos?: number;
  /** The Epoch date and time, in milliseconds, when the retained message was stored by IoT. */
  lastModifiedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retainedMessageSummarySchema: Schema<RetainedMessageSummary> = s.object<RetainedMessageSummary>(
  {
    topic: s.optional(s.string()),
    payloadSize: s.optional(s.int()),
    qos: s.optional(s.int()),
    lastModifiedTime: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
