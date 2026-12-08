import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultAuthorizerRequest = {
  /** The authorizer name. */
  authorizerName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultAuthorizerRequestSchema: Schema<DefaultAuthorizerRequest> =
  s.object<DefaultAuthorizerRequest>(
    {
      authorizerName: s.string(),
    },
    { additionalProperties: s.json() },
  );
