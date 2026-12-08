import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { streamSummarySchema, type StreamSummary } from "./stream-summary.js";

export type ListStreamsResponse = {
  /** A list of streams. */
  streams?: StreamSummary[];
  /** A token used to get the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStreamsResponseSchema: Schema<ListStreamsResponse> = s.object<ListStreamsResponse>(
  {
    streams: s.optional(s.array(s.lazy(() => streamSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
