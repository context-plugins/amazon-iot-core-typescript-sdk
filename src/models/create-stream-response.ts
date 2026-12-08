import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStreamResponse = {
  /** The stream ID. */
  streamId?: string;
  /** The stream ARN. */
  streamArn?: string;
  /** A description of the stream. */
  description?: string;
  /** The version of the stream. */
  streamVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStreamResponseSchema: Schema<CreateStreamResponse> = s.object<CreateStreamResponse>(
  {
    streamId: s.optional(s.string()),
    streamArn: s.optional(s.string()),
    description: s.optional(s.string()),
    streamVersion: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
