import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IndicesSearchRequest = {
  /** The search index name. */
  indexName?: string;
  /**
   * The search query string. For more information about the search query syntax, see Query syntax.
   */
  queryString: string;
  /** The token used to get the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /**
   * The maximum number of results to return per page at one time. This maximum number cannot exceed
   * 100. The response might contain fewer results but will never contain more. You can use
   * nextToken to retrieve the next set of results until nextToken returns NULL.
   */
  maxResults?: number;
  /** The query version. */
  queryVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indicesSearchRequestSchema: Schema<IndicesSearchRequest> = s.object<IndicesSearchRequest>(
  {
    indexName: s.optional(s.string()),
    queryString: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    queryVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
