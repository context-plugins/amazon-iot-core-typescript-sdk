import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RoleAliasDescription = {
  /** The role alias. */
  roleAlias?: string;
  /** The ARN of the role alias. */
  roleAliasArn?: string;
  /** The role ARN. */
  roleArn?: string;
  /** The role alias owner. */
  owner?: string;
  /** The number of seconds for which the credential is valid. */
  credentialDurationSeconds?: number;
  /** The UNIX timestamp of when the role alias was created. */
  creationDate?: Date;
  /** The UNIX timestamp of when the role alias was last modified. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleAliasDescriptionSchema: Schema<RoleAliasDescription> = s.object<RoleAliasDescription>(
  {
    roleAlias: s.optional(s.string()),
    roleAliasArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    owner: s.optional(s.string()),
    credentialDurationSeconds: s.optional(s.int()),
    creationDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
