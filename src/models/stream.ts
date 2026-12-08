import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Stream = {
  /** The stream ID. */
  streamId?: string;
  /** The ID of a file associated with a stream. */
  fileId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSchema: Schema<Stream> = s.object<Stream>(
  {
    streamId: s.optional(s.string()),
    fileId: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
