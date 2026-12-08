import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3LocationSchema, type S3Location } from "./s3-location.js";
import { streamSchema, type Stream } from "./stream.js";

export type FileLocation = {
  stream?: Stream;
  s3Location?: S3Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileLocationSchema: Schema<FileLocation> = s.object<FileLocation>(
  {
    stream: s.optional(s.lazy(() => streamSchema)),
    s3Location: s.optional(s.lazy(() => s3LocationSchema)),
  },
  { additionalProperties: s.json() },
);
