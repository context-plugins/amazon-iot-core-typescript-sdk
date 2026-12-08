import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PoliciesRequest = {
  /**
   * The JSON document that describes the policy. policyDocument must have a minimum length of 1,
   * with a maximum length of 2048, excluding whitespace.
   */
  policyDocument: string;
  /**
   * Metadata which can be used to manage the policy. For URI Request parameters use format:
   * ...key1=value1&key2=value2... For the CLI command-line parameter use format: &&tags
   * "key1=value1&key2=value2..." For the cli-input-json file use format: "tags":
   * "key1=value1&key2=value2..."
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policiesRequestSchema: Schema<PoliciesRequest> = s.object<PoliciesRequest>(
  {
    policyDocument: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
