import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityProfileIdentifier = {
  /** The name you've given to the security profile. */
  name: string;
  /** The ARN of the security profile. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileIdentifierSchema: Schema<SecurityProfileIdentifier> =
  s.object<SecurityProfileIdentifier>(
    {
      name: s.string(),
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
