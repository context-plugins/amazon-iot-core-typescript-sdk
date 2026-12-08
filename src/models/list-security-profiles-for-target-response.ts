import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityProfileTargetMappingSchema,
  type SecurityProfileTargetMapping,
} from "./security-profile-target-mapping.js";

export type ListSecurityProfilesForTargetResponse = {
  /** A list of security profiles and their associated targets. */
  securityProfileTargetMappings?: SecurityProfileTargetMapping[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityProfilesForTargetResponseSchema: Schema<ListSecurityProfilesForTargetResponse> =
  s.object<ListSecurityProfilesForTargetResponse>(
    {
      securityProfileTargetMappings: s.optional(s.array(s.lazy(() => securityProfileTargetMappingSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
