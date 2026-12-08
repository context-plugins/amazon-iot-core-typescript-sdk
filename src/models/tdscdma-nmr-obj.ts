import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TdscdmaNmrObj = {
  /** TD-SCDMA UTRA (Universal Terrestrial Radio Access Network) absolute RF channel number. */
  uarfcn: number;
  /** Cell parameters for TD-SCDMA network measurement reports object. */
  cellParams: number;
  /** UTRAN (UMTS Terrestrial Radio Access Network) cell global identifier. */
  utranCid?: number;
  /** Code power of the received signal, measured in decibel-milliwatts (dBm). */
  rscp?: number;
  /**
   * Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as
   * it propagates through space.
   */
  pathLoss?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tdscdmaNmrObjSchema: Schema<TdscdmaNmrObj> = s.object<TdscdmaNmrObj>(
  {
    uarfcn: s.int(),
    cellParams: s.int(),
    utranCid: s.optional(s.int()),
    rscp: s.optional(s.int()),
    pathLoss: s.optional(s.int()),
    _keysMap: {
      uarfcn: "Uarfcn",
      cellParams: "CellParams",
      utranCid: "UtranCid",
      rscp: "Rscp",
      pathLoss: "PathLoss",
    },
  },
  { additionalProperties: s.json() },
);
