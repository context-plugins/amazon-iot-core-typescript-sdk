import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionKeysAbpV11 = {
  /** The FNwkSIntKey value. */
  fNwkSIntKey?: string;
  /** The SNwkSIntKey value. */
  sNwkSIntKey?: string;
  /** The NwkSEncKey value. */
  nwkSEncKey?: string;
  /** The AppSKey value. */
  appSKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionKeysAbpV11Schema: Schema<SessionKeysAbpV11> = s.object<SessionKeysAbpV11>(
  {
    fNwkSIntKey: s.optional(s.string()),
    sNwkSIntKey: s.optional(s.string()),
    nwkSEncKey: s.optional(s.string()),
    appSKey: s.optional(s.string()),
    _keysMap: {
      fNwkSIntKey: "FNwkSIntKey",
      sNwkSIntKey: "SNwkSIntKey",
      nwkSEncKey: "NwkSEncKey",
      appSKey: "AppSKey",
    },
  },
  { additionalProperties: s.json() },
);
