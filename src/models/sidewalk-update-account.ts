import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SidewalkUpdateAccount = {
  /** The new Sidewalk application server private key. */
  appServerPrivateKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkUpdateAccountSchema: Schema<SidewalkUpdateAccount> = s.object<SidewalkUpdateAccount>(
  {
    appServerPrivateKey: s.optional(s.string()),
    _keysMap: {
      appServerPrivateKey: "AppServerPrivateKey",
    },
  },
  { additionalProperties: s.json() },
);
