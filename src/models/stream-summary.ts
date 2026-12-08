import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StreamSummary = {
  /** The stream ID. */
  streamId?: string;
  /** The stream ARN. */
  streamArn?: string;
  /** The stream version. */
  streamVersion?: number;
  /** A description of the stream. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const streamSummarySchema: Schema<StreamSummary> = s.object<StreamSummary>(
  {
    streamId: s.optional(s.string()),
    streamArn: s.optional(s.string()),
    streamVersion: s.optional(s.int()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
