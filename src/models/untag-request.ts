import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagRequest = {
  /** The ARN of the resource. */
  resourceArn: string;
  /** A list of the keys of the tags to be removed from the resource. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagRequestSchema: Schema<UntagRequest> = s.object<UntagRequest>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
