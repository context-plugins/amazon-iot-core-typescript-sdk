import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRoleAliasResponse = {
  /** The role alias. */
  roleAlias?: string;
  /** The role alias ARN. */
  roleAliasArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRoleAliasResponseSchema: Schema<CreateRoleAliasResponse> =
  s.object<CreateRoleAliasResponse>(
    {
      roleAlias: s.optional(s.string()),
      roleAliasArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
