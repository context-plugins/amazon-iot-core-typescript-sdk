import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaAction = {
  /** The ARN of the Lambda function. */
  functionArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaActionSchema: Schema<LambdaAction> = s.object<LambdaAction>(
  {
    functionArn: s.string(),
  },
  { additionalProperties: s.json() },
);
