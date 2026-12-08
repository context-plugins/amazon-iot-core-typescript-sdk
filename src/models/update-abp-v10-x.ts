import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAbpV10X = {
  /** The FCnt init value. */
  fCntStart?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAbpV10XSchema: Schema<UpdateAbpV10X> = s.object<UpdateAbpV10X>(
  {
    fCntStart: s.optional(s.int()),
    _keysMap: {
      fCntStart: "FCntStart",
    },
  },
  { additionalProperties: s.json() },
);
