import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * (Optional) The message format of the message to publish. Accepted values are "JSON" and "RAW".
 * The default value of the attribute is "RAW". SNS uses this setting to determine if the payload
 * should be parsed and relevant platform-specific bits of the payload should be extracted. To read
 * more about SNS message formats, see https://docs.aws.amazon.com/sns/latest/dg/json-formats.html
 * refer to their official documentation.
 */
export const MessageFormat = {
  Raw: "RAW",
  Json: "JSON",
} as const;
export type MessageFormat = (typeof MessageFormat)[keyof typeof MessageFormat] | (string & {});

export const messageFormatSchema: EnumSchema<MessageFormat> = s.enumOf<MessageFormat>(MessageFormat);
