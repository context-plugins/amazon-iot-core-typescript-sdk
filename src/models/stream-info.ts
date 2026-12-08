import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamFileSchema, type StreamFile } from "./stream-file.js";

export type StreamInfo = {
  /** The stream ID. */
  streamId?: string;
  /** The stream ARN. */
  streamArn?: string;
  /** The stream version. */
  streamVersion?: number;
  /** The description of the stream. */
  description?: string;
  /** The files to stream. */
  files?: StreamFile[];
  /** The date when the stream was created. */
  createdAt?: Date;
  /** The date when the stream was last updated. */
  lastUpdatedAt?: Date;
  /** An IAM role IoT assumes to access your S3 files. */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamInfoSchema: Schema<StreamInfo> = s.object<StreamInfo>(
  {
    streamId: s.optional(s.string()),
    streamArn: s.optional(s.string()),
    streamVersion: s.optional(s.int()),
    description: s.optional(s.string()),
    files: s.optional(s.array(s.lazy(() => streamFileSchema))),
    createdAt: s.optional(s.dateTime()),
    lastUpdatedAt: s.optional(s.dateTime()),
    roleArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
