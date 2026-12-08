import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WcdmaNmrObj = {
  /** WCDMA UTRA Absolute RF Channel Number downlink. */
  uarfcndl: number;
  /** Primary Scrambling Code. */
  psc: number;
  /** UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier. */
  utranCid: number;
  /** Received Signal Code Power (signal power) (dBm) */
  rscp?: number;
  /**
   * Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as
   * it propagates through space.
   */
  pathLoss?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wcdmaNmrObjSchema: Schema<WcdmaNmrObj> = s.object<WcdmaNmrObj>(
  {
    uarfcndl: s.int(),
    psc: s.int(),
    utranCid: s.int(),
    rscp: s.optional(s.int()),
    pathLoss: s.optional(s.int()),
    _keysMap: {
      uarfcndl: "Uarfcndl",
      psc: "Psc",
      utranCid: "UtranCid",
      rscp: "Rscp",
      pathLoss: "PathLoss",
    },
  },
  { additionalProperties: s.json() },
);
