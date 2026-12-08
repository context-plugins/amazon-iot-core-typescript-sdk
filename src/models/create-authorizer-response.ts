import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAuthorizerResponse = {
  /** The authorizer's name. */
  authorizerName?: string;
  /** The authorizer ARN. */
  authorizerArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAuthorizerResponseSchema: Schema<CreateAuthorizerResponse> =
  s.object<CreateAuthorizerResponse>(
    {
      authorizerName: s.optional(s.string()),
      authorizerArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
