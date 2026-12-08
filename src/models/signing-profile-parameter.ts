import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SigningProfileParameter = {
  /** Certificate ARN. */
  certificateArn?: string;
  /** The hardware platform of your device. */
  platform?: string;
  /** The location of the code-signing certificate on your device. */
  certificatePathOnDevice?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const signingProfileParameterSchema: Schema<SigningProfileParameter> =
  s.object<SigningProfileParameter>(
    {
      certificateArn: s.optional(s.string()),
      platform: s.optional(s.string()),
      certificatePathOnDevice: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
