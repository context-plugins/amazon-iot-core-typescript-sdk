import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticsearchAction = {
  /** The IAM role ARN that has access to OpenSearch. */
  roleArn: string;
  /** The endpoint of your OpenSearch domain. */
  endpoint: string;
  /** The index where you want to store your data. */
  index: string;
  /** The type of document you are storing. */
  type: string;
  /** The unique identifier for the document you are storing. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchActionSchema: Schema<ElasticsearchAction> = s.object<ElasticsearchAction>(
  {
    roleArn: s.string(),
    endpoint: s.string(),
    index: s.string(),
    type: s.string(),
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
