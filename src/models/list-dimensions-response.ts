import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDimensionsResponse = {
  /**
   * A list of the names of the defined dimensions. Use DescribeDimension to get details for a
   * dimension.
   */
  dimensionNames?: string[];
  /**
   * A token that can be used to retrieve the next set of results, or null if there are no
   * additional results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDimensionsResponseSchema: Schema<ListDimensionsResponse> = s.object<ListDimensionsResponse>(
  {
    dimensionNames: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
