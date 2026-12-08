import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSecurityProfileResponse = {
  /** The name you gave to the security profile. */
  securityProfileName?: string;
  /** The ARN of the security profile. */
  securityProfileArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSecurityProfileResponseSchema: Schema<CreateSecurityProfileResponse> =
  s.object<CreateSecurityProfileResponse>(
    {
      securityProfileName: s.optional(s.string()),
      securityProfileArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
