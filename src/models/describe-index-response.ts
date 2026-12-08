import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { indexStatusSchema, type IndexStatus } from "./index-status.js";

export type DescribeIndexResponse = {
  /** The index name. */
  indexName?: string;
  /** The index status. */
  indexStatus?: IndexStatus;
  /**
   * Contains a value that specifies the type of indexing performed. Valid values are: REGISTRY –
   * Your thing index contains only registry data. REGISTRY_AND_SHADOW - Your thing index contains
   * registry data and shadow data. REGISTRY_AND_CONNECTIVITY_STATUS - Your thing index contains
   * registry data and thing connectivity status data. REGISTRY_AND_SHADOW_AND_CONNECTIVITY_STATUS -
   * Your thing index contains registry data, shadow data, and thing connectivity status data.
   * MULTI_INDEXING_MODE - Your thing index contains multiple data sources. For more information,
   * see GetIndexingConfiguration.
   */
  schema?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeIndexResponseSchema: Schema<DescribeIndexResponse> = s.object<DescribeIndexResponse>(
  {
    indexName: s.optional(s.string()),
    indexStatus: s.optional(s.lazy(() => indexStatusSchema)),
    schema: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
