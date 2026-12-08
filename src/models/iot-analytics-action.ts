import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IotAnalyticsAction = {
  /** (deprecated) The ARN of the IoT Analytics channel to which message data will be sent. */
  channelArn?: string;
  /** The name of the IoT Analytics channel to which message data will be sent. */
  channelName?: string;
  /**
   * Whether to process the action as a batch. The default value is false. When batchMode is true
   * and the rule SQL statement evaluates to an Array, each Array element is delivered as a separate
   * message when passed by BatchPutMessage to the IoT Analytics channel. The resulting array can't
   * have more than 100 messages.
   */
  batchMode?: boolean;
  /**
   * The ARN of the role which has a policy that grants IoT Analytics permission to send message
   * data via IoT Analytics (iotanalytics:BatchPutMessage).
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iotAnalyticsActionSchema: Schema<IotAnalyticsAction> = s.object<IotAnalyticsAction>(
  {
    channelArn: s.optional(s.string()),
    channelName: s.optional(s.string()),
    batchMode: s.optional(s.boolean()),
    roleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
