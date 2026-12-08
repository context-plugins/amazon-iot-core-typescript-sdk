import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDimensionResponse = {
  /** A unique identifier for the dimension. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the created dimension. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDimensionResponseSchema: Schema<CreateDimensionResponse> =
  s.object<CreateDimensionResponse>(
    {
      name: s.optional(s.string()),
      arn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
