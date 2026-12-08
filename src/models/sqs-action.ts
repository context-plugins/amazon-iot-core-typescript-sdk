import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SqsAction = {
  /** The ARN of the IAM role that grants access. */
  roleArn: string;
  /** The URL of the Amazon SQS queue. */
  queueUrl: string;
  /** Specifies whether to use Base64 encoding. */
  useBase64?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sqsActionSchema: Schema<SqsAction> = s.object<SqsAction>(
  {
    roleArn: s.string(),
    queueUrl: s.string(),
    useBase64: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
