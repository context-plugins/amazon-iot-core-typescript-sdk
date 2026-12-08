import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TlsContext = {
  /** The value of the serverName key in a TLS authorization request. */
  serverName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tlsContextSchema: Schema<TlsContext> = s.object<TlsContext>(
  {
    serverName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
