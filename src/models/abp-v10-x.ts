import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionKeysAbpV10XSchema, type SessionKeysAbpV10X } from "./session-keys-abp-v10-x.js";

export type AbpV10X = {
  /** The DevAddr value. */
  devAddr?: string;
  sessionKeys?: SessionKeysAbpV10X;
  /** The FCnt init value. */
  fCntStart?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abpV10XSchema: Schema<AbpV10X> = s.object<AbpV10X>(
  {
    devAddr: s.optional(s.string()),
    sessionKeys: s.optional(s.lazy(() => sessionKeysAbpV10XSchema)),
    fCntStart: s.optional(s.int()),
    _keysMap: {
      devAddr: "DevAddr",
      sessionKeys: "SessionKeys",
      fCntStart: "FCntStart",
    },
  },
  { additionalProperties: s.json() },
);
