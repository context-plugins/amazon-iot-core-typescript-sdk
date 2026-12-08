import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WcdmaLocalId = {
  /** WCDMA UTRA Absolute RF Channel Number downlink. */
  uarfcndl: number;
  /** Primary Scrambling Code. */
  psc: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wcdmaLocalIdSchema: Schema<WcdmaLocalId> = s.object<WcdmaLocalId>(
  {
    uarfcndl: s.int(),
    psc: s.int(),
    _keysMap: {
      uarfcndl: "Uarfcndl",
      psc: "Psc",
    },
  },
  { additionalProperties: s.json() },
);
