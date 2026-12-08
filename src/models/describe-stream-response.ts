import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamInfoSchema, type StreamInfo } from "./stream-info.js";

export type DescribeStreamResponse = {
  streamInfo?: StreamInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStreamResponseSchema: Schema<DescribeStreamResponse> = s.object<DescribeStreamResponse>(
  {
    streamInfo: s.optional(s.lazy(() => streamInfoSchema)),
  },
  { additionalProperties: s.json() },
);
