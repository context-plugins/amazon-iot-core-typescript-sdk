import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityProfileIdentifierSchema,
  type SecurityProfileIdentifier,
} from "./security-profile-identifier.js";

export type ListSecurityProfilesResponse = {
  /** A list of security profile identifiers (names and ARNs). */
  securityProfileIdentifiers?: SecurityProfileIdentifier[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityProfilesResponseSchema: Schema<ListSecurityProfilesResponse> =
  s.object<ListSecurityProfilesResponse>(
    {
      securityProfileIdentifiers: s.optional(s.array(s.lazy(() => securityProfileIdentifierSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
