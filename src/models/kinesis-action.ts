import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisAction = {
  /** The ARN of the IAM role that grants access to the Amazon Kinesis stream. */
  roleArn: string;
  /** The name of the Amazon Kinesis stream. */
  streamName: string;
  /** The partition key. */
  partitionKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisActionSchema: Schema<KinesisAction> = s.object<KinesisAction>(
  {
    roleArn: s.string(),
    streamName: s.string(),
    partitionKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
