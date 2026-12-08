import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerDescriptionSchema, type AuthorizerDescription } from "./authorizer-description.js";

export type DescribeAuthorizerResponse = {
  authorizerDescription?: AuthorizerDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAuthorizerResponseSchema: Schema<DescribeAuthorizerResponse> =
  s.object<DescribeAuthorizerResponse>(
    {
      authorizerDescription: s.optional(s.lazy(() => authorizerDescriptionSchema)),
    },
    { additionalProperties: s.json() },
  );
