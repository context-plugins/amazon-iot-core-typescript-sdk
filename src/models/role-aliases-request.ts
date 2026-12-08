import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type RoleAliasesRequest = {
  /** The role ARN. */
  roleArn: string;
  /**
   * How long (in seconds) the credentials will be valid. The default value is 3,600 seconds. This
   * value must be less than or equal to the maximum session duration of the IAM role that the role
   * alias references.
   */
  credentialDurationSeconds?: number;
  /**
   * Metadata which can be used to manage the role alias. For URI Request parameters use format:
   * ...key1=value1&key2=value2... For the CLI command-line parameter use format: &&tags
   * "key1=value1&key2=value2..." For the cli-input-json file use format: "tags":
   * "key1=value1&key2=value2..."
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const roleAliasesRequestSchema: Schema<RoleAliasesRequest> = s.object<RoleAliasesRequest>(
  {
    roleArn: s.string(),
    credentialDurationSeconds: s.optional(s.int()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
