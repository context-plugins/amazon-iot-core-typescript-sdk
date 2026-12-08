import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityProfileTarget = {
  /** The ARN of the security profile. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileTargetSchema: Schema<SecurityProfileTarget> = s.object<SecurityProfileTarget>(
  {
    arn: s.string(),
  },
  { additionalProperties: s.json() },
);
