import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IotEventsAction = {
  /** The name of the IoT Events input. */
  inputName: string;
  /**
   * The ID of the message. The default messageId is a new UUID value. When batchMode is true, you
   * can't specify a messageId--a new UUID value will be assigned. Assign a value to this property
   * to ensure that only one input (message) with a given messageId will be processed by an IoT
   * Events detector.
   */
  messageId?: string;
  /**
   * Whether to process the event actions as a batch. The default value is false. When batchMode is
   * true, you can't specify a messageId. When batchMode is true and the rule SQL statement
   * evaluates to an Array, each Array element is treated as a separate message when it's sent to
   * IoT Events by calling BatchPutMessage . The resulting array can't have more than 10 messages.
   */
  batchMode?: boolean;
  /**
   * The ARN of the role that grants IoT permission to send an input to an IoT Events detector.
   * ("Action":"iotevents:BatchPutMessage").
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotEventsActionSchema: Schema<IotEventsAction> = s.object<IotEventsAction>(
  {
    inputName: s.string(),
    messageId: s.optional(s.string()),
    batchMode: s.optional(s.boolean()),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
