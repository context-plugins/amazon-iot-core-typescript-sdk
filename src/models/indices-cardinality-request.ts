import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndicesCardinalityRequest = {
  /** The name of the index to search. */
  indexName?: string;
  /** The search query string. */
  queryString: string;
  /** The field to aggregate. */
  aggregationField?: string;
  /** The query version. */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indicesCardinalityRequestSchema: Schema<IndicesCardinalityRequest> =
  s.object<IndicesCardinalityRequest>(
    {
      indexName: s.optional(s.string()),
      queryString: s.string(),
      aggregationField: s.optional(s.string()),
      queryVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
