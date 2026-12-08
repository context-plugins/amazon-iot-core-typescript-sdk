import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Bucket = {
  /** The value counted for the particular bucket. */
  keyValue?: string;
  /** The number of documents that have the value counted for the particular bucket. */
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bucketSchema: Schema<Bucket> = s.object<Bucket>(
  {
    keyValue: s.optional(s.string()),
    count: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
