import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityProfileIdentifierSchema,
  type SecurityProfileIdentifier,
} from "./security-profile-identifier.js";
import { securityProfileTargetSchema, type SecurityProfileTarget } from "./security-profile-target.js";

export type SecurityProfileTargetMapping = {
  securityProfileIdentifier?: SecurityProfileIdentifier;
  target?: SecurityProfileTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityProfileTargetMappingSchema: Schema<SecurityProfileTargetMapping> =
  s.object<SecurityProfileTargetMapping>(
    {
      securityProfileIdentifier: s.optional(s.lazy(() => securityProfileIdentifierSchema)),
      target: s.optional(s.lazy(() => securityProfileTargetSchema)),
    },
    { additionalProperties: s.json() },
  );
