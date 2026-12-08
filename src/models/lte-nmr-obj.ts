import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LteNmrObj = {
  /** Physical cell ID. */
  pci: number;
  /**
   * E-UTRA (Evolved universal terrestrial Radio Access) absolute radio frequency channel Number
   * (EARFCN).
   */
  earfcn: number;
  /**
   * E-UTRAN (Evolved Universal Terrestrial Radio Access Network) cell global identifier
   * (EUTRANCID).
   */
  eutranCid?: number;
  /** Signal power of the reference signal received, measured in dBm (decibel-milliwatts). */
  rsrp?: number;
  /** Signal quality of the reference Signal received, measured in decibels (dB). */
  rsrq?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lteNmrObjSchema: Schema<LteNmrObj> = s.object<LteNmrObj>(
  {
    pci: s.int(),
    earfcn: s.int(),
    eutranCid: s.optional(s.int()),
    rsrp: s.optional(s.int()),
    rsrq: s.optional(s.float64()),
    _keysMap: {
      pci: "Pci",
      earfcn: "Earfcn",
      eutranCid: "EutranCid",
      rsrp: "Rsrp",
      rsrq: "Rsrq",
    },
  },
  { additionalProperties: s.json() },
);
