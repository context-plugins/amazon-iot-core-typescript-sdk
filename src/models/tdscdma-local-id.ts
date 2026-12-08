import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TdscdmaLocalId = {
  /**
   * TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number (UARFCN).
   */
  uarfcn: number;
  /** Cell parameters for TD-SCDMA. */
  cellParams: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tdscdmaLocalIdSchema: Schema<TdscdmaLocalId> = s.object<TdscdmaLocalId>(
  {
    uarfcn: s.int(),
    cellParams: s.int(),
    _keysMap: {
      uarfcn: "Uarfcn",
      cellParams: "CellParams",
    },
  },
  { additionalProperties: s.json() },
);
