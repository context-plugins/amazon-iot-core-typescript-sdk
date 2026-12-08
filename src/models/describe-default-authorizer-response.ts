import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerDescriptionSchema, type AuthorizerDescription } from "./authorizer-description.js";

export type DescribeDefaultAuthorizerResponse = {
  authorizerDescription?: AuthorizerDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDefaultAuthorizerResponseSchema: Schema<DescribeDefaultAuthorizerResponse> =
  s.object<DescribeDefaultAuthorizerResponse>(
    {
      authorizerDescription: s.optional(s.lazy(() => authorizerDescriptionSchema)),
    },
    { additionalProperties: s.json() },
  );
