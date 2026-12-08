import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sigV4AuthorizationSchema, type SigV4Authorization } from "./sig-v4-authorization.js";

export type HttpAuthorization = {
  sigv4?: SigV4Authorization;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpAuthorizationSchema: Schema<HttpAuthorization> = s.object<HttpAuthorization>(
  {
    sigv4: s.optional(s.lazy(() => sigV4AuthorizationSchema)),
  },
  { additionalProperties: s.json() },
);
