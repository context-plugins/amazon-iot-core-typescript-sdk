import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetJobDocumentResponse = {
  /** The job document content. */
  document?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getJobDocumentResponseSchema: Schema<GetJobDocumentResponse> = s.object<GetJobDocumentResponse>(
  {
    document: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
