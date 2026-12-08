import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hashKeyTypeSchema, type HashKeyType } from "./hash-key-type.js";
import { rangeKeyTypeSchema, type RangeKeyType } from "./range-key-type.js";

export type DynamoDbAction = {
  /** The name of the DynamoDB table. */
  tableName: string;
  /** The ARN of the IAM role that grants access to the DynamoDB table. */
  roleArn: string;
  /**
   * The type of operation to be performed. This follows the substitution template, so it can be
   * ${operation}, but the substitution must result in one of the following: INSERT, UPDATE, or
   * DELETE.
   */
  operation?: string;
  /** The hash key name. */
  hashKeyField: string;
  /** The hash key value. */
  hashKeyValue: string;
  /** The hash key type. Valid values are "STRING" or "NUMBER" */
  hashKeyType?: HashKeyType;
  /** The range key name. */
  rangeKeyField?: string;
  /** The range key value. */
  rangeKeyValue?: string;
  /** The range key type. Valid values are "STRING" or "NUMBER" */
  rangeKeyType?: RangeKeyType;
  /** The action payload. This name can be customized. */
  payloadField?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDbActionSchema: Schema<DynamoDbAction> = s.object<DynamoDbAction>(
  {
    tableName: s.string(),
    roleArn: s.string(),
    operation: s.optional(s.string()),
    hashKeyField: s.string(),
    hashKeyValue: s.string(),
    hashKeyType: s.optional(s.lazy(() => hashKeyTypeSchema)),
    rangeKeyField: s.optional(s.string()),
    rangeKeyValue: s.optional(s.string()),
    rangeKeyType: s.optional(s.lazy(() => rangeKeyTypeSchema)),
    payloadField: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
