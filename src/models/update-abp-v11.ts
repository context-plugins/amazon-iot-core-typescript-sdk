import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAbpV11 = {
  /** The FCnt init value. */
  fCntStart?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAbpV11Schema: Schema<UpdateAbpV11> = s.object<UpdateAbpV11>(
  {
    fCntStart: s.optional(s.int()),
    _keysMap: {
      fCntStart: "FCntStart",
    },
  },
  { additionalProperties: s.json() },
);
