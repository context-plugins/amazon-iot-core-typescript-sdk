import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { roleAliasDescriptionSchema, type RoleAliasDescription } from "./role-alias-description.js";

export type DescribeRoleAliasResponse = {
  roleAliasDescription?: RoleAliasDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRoleAliasResponseSchema: Schema<DescribeRoleAliasResponse> =
  s.object<DescribeRoleAliasResponse>(
    {
      roleAliasDescription: s.optional(s.lazy(() => roleAliasDescriptionSchema)),
    },
    { additionalProperties: s.json() },
  );
