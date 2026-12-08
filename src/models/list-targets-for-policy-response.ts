import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTargetsForPolicyResponse = {
  /** The policy targets. */
  targets?: string[];
  /** A marker used to get the next set of results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTargetsForPolicyResponseSchema: Schema<ListTargetsForPolicyResponse> =
  s.object<ListTargetsForPolicyResponse>(
    {
      targets: s.optional(s.array(s.string())),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
