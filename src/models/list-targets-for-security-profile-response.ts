import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityProfileTargetSchema, type SecurityProfileTarget } from "./security-profile-target.js";

export type ListTargetsForSecurityProfileResponse = {
  /** The thing groups to which the security profile is attached. */
  securityProfileTargets?: SecurityProfileTarget[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTargetsForSecurityProfileResponseSchema: Schema<ListTargetsForSecurityProfileResponse> =
  s.object<ListTargetsForSecurityProfileResponse>(
    {
      securityProfileTargets: s.optional(s.array(s.lazy(() => securityProfileTargetSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
