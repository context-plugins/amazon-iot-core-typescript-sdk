import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GsmLocalId = {
  /** GSM base station identity code (BSIC). */
  bsic: number;
  /** GSM broadcast control channel. */
  bcch: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gsmLocalIdSchema: Schema<GsmLocalId> = s.object<GsmLocalId>(
  {
    bsic: s.int(),
    bcch: s.int(),
    _keysMap: {
      bsic: "Bsic",
      bcch: "Bcch",
    },
  },
  { additionalProperties: s.json() },
);
