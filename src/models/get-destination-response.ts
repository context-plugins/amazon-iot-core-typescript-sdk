import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionTypeSchema, type ExpressionType } from "./expression-type.js";

export type GetDestinationResponse = {
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** The name of the resource. */
  name?: string;
  /** The rule name or topic rule to send messages to. */
  expression?: string;
  /** The type of value in Expression. */
  expressionType?: ExpressionType;
  /** The description of the resource. */
  description?: string;
  /** The ARN of the IAM Role that authorizes the destination. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDestinationResponseSchema: Schema<GetDestinationResponse> = s.object<GetDestinationResponse>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    expression: s.optional(s.string()),
    expressionType: s.optional(s.lazy(() => expressionTypeSchema)),
    description: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
      name: "Name",
      expression: "Expression",
      expressionType: "ExpressionType",
      description: "Description",
      roleArn: "RoleArn",
    },
  },
  { additionalProperties: s.json() },
);
