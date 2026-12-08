import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionKeysAbpV11Schema, type SessionKeysAbpV11 } from "./session-keys-abp-v11.js";

export type AbpV11 = {
  /** The DevAddr value. */
  devAddr?: string;
  sessionKeys?: SessionKeysAbpV11;
  /** The FCnt init value. */
  fCntStart?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abpV11Schema: Schema<AbpV11> = s.object<AbpV11>(
  {
    devAddr: s.optional(s.string()),
    sessionKeys: s.optional(s.lazy(() => sessionKeysAbpV11Schema)),
    fCntStart: s.optional(s.int()),
    _keysMap: {
      devAddr: "DevAddr",
      sessionKeys: "SessionKeys",
      fCntStart: "FCntStart",
    },
  },
  { additionalProperties: s.json() },
);
