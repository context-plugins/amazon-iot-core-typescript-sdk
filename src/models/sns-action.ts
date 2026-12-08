import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageFormatSchema, type MessageFormat } from "./message-format.js";

export type SnsAction = {
  /** The ARN of the SNS topic. */
  targetArn: string;
  /** The ARN of the IAM role that grants access. */
  roleArn: string;
  /**
   * (Optional) The message format of the message to publish. Accepted values are "JSON" and "RAW".
   * The default value of the attribute is "RAW". SNS uses this setting to determine if the payload
   * should be parsed and relevant platform-specific bits of the payload should be extracted. To
   * read more about SNS message formats, see
   * https://docs.aws.amazon.com/sns/latest/dg/json-formats.html refer to their official
   * documentation.
   */
  messageFormat?: MessageFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snsActionSchema: Schema<SnsAction> = s.object<SnsAction>(
  {
    targetArn: s.string(),
    roleArn: s.string(),
    messageFormat: s.optional(s.lazy(() => messageFormatSchema)),
  },
  { additionalProperties: s.json() },
);
