import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DefaultSessionParametersMulticast = {
  dlDr?: number;
  dlFreq?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const defaultSessionParametersMulticastSchema: Schema<DefaultSessionParametersMulticast> =
  s.object<DefaultSessionParametersMulticast>(
    {
      dlDr: s.optional(s.int()),
      dlFreq: s.optional(s.int()),
      _keysMap: {
        dlDr: "DlDr",
        dlFreq: "DlFreq",
      },
    },
    { additionalProperties: s.json() },
  );
