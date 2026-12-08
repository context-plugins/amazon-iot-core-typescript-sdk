import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionKeysAbpV10X = {
  /** The NwkSKey value. */
  nwkSKey?: string;
  /** The AppSKey value. */
  appSKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionKeysAbpV10XSchema: Schema<SessionKeysAbpV10X> = s.object<SessionKeysAbpV10X>(
  {
    nwkSKey: s.optional(s.string()),
    appSKey: s.optional(s.string()),
    _keysMap: {
      nwkSKey: "NwkSKey",
      appSKey: "AppSKey",
    },
  },
  { additionalProperties: s.json() },
);
