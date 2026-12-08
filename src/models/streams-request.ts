import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamFileSchema, type StreamFile } from "./stream-file.js";
import { tagSchema, type Tag } from "./tag.js";

export type StreamsRequest = {
  /** A description of the stream. */
  description?: string;
  /** The files to stream. */
  files: StreamFile[];
  /** An IAM role that allows the IoT service principal to access your S3 files. */
  roleArn: string;
  /** Metadata which can be used to manage streams. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamsRequestSchema: Schema<StreamsRequest> = s.object<StreamsRequest>(
  {
    description: s.optional(s.string()),
    files: s.array(s.lazy(() => streamFileSchema)),
    roleArn: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
  },
  { additionalProperties: s.json() },
);
