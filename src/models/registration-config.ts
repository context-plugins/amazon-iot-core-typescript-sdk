import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegistrationConfig = {
  /** The template body. */
  templateBody?: string;
  /** The ARN of the role. */
  roleArn?: string;
  /** The name of the provisioning template. */
  templateName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registrationConfigSchema: Schema<RegistrationConfig> = s.object<RegistrationConfig>(
  {
    templateBody: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    templateName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
