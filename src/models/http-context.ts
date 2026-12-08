import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpContext = {
  /** The header keys and values in an HTTP authorization request. */
  headers?: Record<string, string>;
  /** The query string keys and values in an HTTP authorization request. */
  queryString?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpContextSchema: Schema<HttpContext> = s.object<HttpContext>(
  {
    headers: s.optional(s.record(s.string(), s.string())),
    queryString: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
