import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIndicesResponse = {
  /** The index names. */
  indexNames?: string[];
  /** The token used to get the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIndicesResponseSchema: Schema<ListIndicesResponse> = s.object<ListIndicesResponse>(
  {
    indexNames: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
