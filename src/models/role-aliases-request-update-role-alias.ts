import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleAliasesRequestUpdateRoleAlias = {
  /** The role ARN. */
  roleArn?: string;
  /**
   * The number of seconds the credential will be valid. This value must be less than or equal to
   * the maximum session duration of the IAM role that the role alias references.
   */
  credentialDurationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleAliasesRequestUpdateRoleAliasSchema: Schema<RoleAliasesRequestUpdateRoleAlias> =
  s.object<RoleAliasesRequestUpdateRoleAlias>(
    {
      roleArn: s.optional(s.string()),
      credentialDurationSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
