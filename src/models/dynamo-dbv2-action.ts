import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { putItemInputSchema, type PutItemInput } from "./put-item-input.js";

export type DynamoDBv2Action = {
  /** The ARN of the IAM role that grants access to the DynamoDB table. */
  roleArn: string;
  putItem: PutItemInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamoDBv2ActionSchema: Schema<DynamoDBv2Action> = s.object<DynamoDBv2Action>(
  {
    roleArn: s.string(),
    putItem: putItemInputSchema,
  },
  { additionalProperties: s.json() },
);
