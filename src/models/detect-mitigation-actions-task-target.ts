import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectMitigationActionsTaskTarget = {
  /** The unique identifiers of the violations. */
  violationIds?: string[];
  /** The name of the security profile. */
  securityProfileName?: string;
  /** The name of the behavior. */
  behaviorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectMitigationActionsTaskTargetSchema: Schema<DetectMitigationActionsTaskTarget> =
  s.object<DetectMitigationActionsTaskTarget>(
    {
      violationIds: s.optional(s.array(s.string())),
      securityProfileName: s.optional(s.string()),
      behaviorName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
