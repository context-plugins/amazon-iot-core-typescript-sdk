import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { registrationConfigSchema, type RegistrationConfig } from "./registration-config.js";

export type CacertificateRequest = {
  registrationConfig?: RegistrationConfig;
  /** If true, removes auto registration. */
  removeAutoRegistration?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cacertificateRequestSchema: Schema<CacertificateRequest> = s.object<CacertificateRequest>(
  {
    registrationConfig: s.optional(s.lazy(() => registrationConfigSchema)),
    removeAutoRegistration: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
