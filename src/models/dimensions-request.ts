import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type DimensionsRequest = {
  /** Specifies the type of dimension. Supported types: TOPIC_FILTER. @default "TOPIC_FILTER" */
  type?: "TOPIC_FILTER";
  /**
   * Specifies the value or list of values for the dimension. For TOPIC_FILTER dimensions, this is a
   * pattern used to match the MQTT topic (for example, "admin/#").
   */
  stringValues: string[];
  /** Metadata that can be used to manage the dimension. */
  tags?: Tag[];
  /**
   * Each dimension must have a unique client request token. If you try to create a new dimension
   * with the same token as a dimension that already exists, an exception occurs. If you omit this
   * value, Amazon Web Services SDKs will automatically generate a unique client request.
   */
  clientRequestToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionsRequestSchema: Schema<DimensionsRequest> = s.object<DimensionsRequest>(
  {
    type: s.defaulted(s.literal("TOPIC_FILTER"), "TOPIC_FILTER"),
    stringValues: s.array(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    clientRequestToken: s.string(),
  },
  { additionalProperties: s.json() },
);
