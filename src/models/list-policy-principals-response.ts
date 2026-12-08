import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListPolicyPrincipalsResponse = {
  /** The descriptions of the principals. */
  principals?: string[];
  /** The marker for the next set of results, or null if there are no additional results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listPolicyPrincipalsResponseSchema: Schema<ListPolicyPrincipalsResponse> =
  s.object<ListPolicyPrincipalsResponse>(
    {
      principals: s.optional(s.array(s.string())),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
