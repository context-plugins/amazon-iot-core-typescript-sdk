import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamFileSchema, type StreamFile } from "./stream-file.js";

export type StreamsRequestUpdateStream = {
  /** The description of the stream. */
  description?: string;
  /** The files associated with the stream. */
  files?: StreamFile[];
  /** An IAM role that allows the IoT service principal assumes to access your S3 files. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamsRequestUpdateStreamSchema: Schema<StreamsRequestUpdateStream> =
  s.object<StreamsRequestUpdateStream>(
    {
      description: s.optional(s.string()),
      files: s.optional(s.array(s.lazy(() => streamFileSchema))),
      roleArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
