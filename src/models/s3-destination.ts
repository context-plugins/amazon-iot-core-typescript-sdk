import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3Destination = {
  /** The S3 bucket that contains the updated firmware. */
  bucket?: string;
  /** The S3 prefix. */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationSchema: Schema<S3Destination> = s.object<S3Destination>(
  {
    bucket: s.optional(s.string()),
    prefix: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
