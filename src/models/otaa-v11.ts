import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OtaaV11 = {
  /** The AppKey value. */
  appKey?: string;
  /** The NwkKey value. */
  nwkKey?: string;
  /** The JoinEUI value. */
  joinEui?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const otaaV11Schema: Schema<OtaaV11> = s.object<OtaaV11>(
  {
    appKey: s.optional(s.string()),
    nwkKey: s.optional(s.string()),
    joinEui: s.optional(s.string()),
    _keysMap: {
      appKey: "AppKey",
      nwkKey: "NwkKey",
      joinEui: "JoinEui",
    },
  },
  { additionalProperties: s.json() },
);
