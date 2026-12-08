import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRoleAliasesResponse = {
  /** The role aliases. */
  roleAliases?: string[];
  /** A marker used to get the next set of results. */
  nextMarker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRoleAliasesResponseSchema: Schema<ListRoleAliasesResponse> =
  s.object<ListRoleAliasesResponse>(
    {
      roleAliases: s.optional(s.array(s.string())),
      nextMarker: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
