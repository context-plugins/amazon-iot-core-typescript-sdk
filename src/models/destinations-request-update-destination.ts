import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionTypeSchema, type ExpressionType } from "./expression-type.js";

export type DestinationsRequestUpdateDestination = {
  /** The type of value in Expression. */
  expressionType?: ExpressionType;
  /** The new rule name or topic rule to send messages to. */
  expression?: string;
  /** A new description of the resource. */
  description?: string;
  /** The ARN of the IAM Role that authorizes the destination. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationsRequestUpdateDestinationSchema: Schema<DestinationsRequestUpdateDestination> =
  s.object<DestinationsRequestUpdateDestination>(
    {
      expressionType: s.optional(s.lazy(() => expressionTypeSchema)),
      expression: s.optional(s.string()),
      description: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        expressionType: "ExpressionType",
        expression: "Expression",
        description: "Description",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
