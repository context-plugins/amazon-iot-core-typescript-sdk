import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lteLocalIdSchema, type LteLocalId } from "./lte-local-id.js";
import { lteNmrObjSchema, type LteNmrObj } from "./lte-nmr-obj.js";

export type LteObj = {
  /** Mobile Country Code. */
  mcc: number;
  /** Mobile Network Code. */
  mnc: number;
  /** E-UTRAN (Evolved Universal Terrestrial Radio Access Network) Cell Global Identifier. */
  eutranCid: number;
  /** LTE tracking area code. */
  tac?: number;
  lteLocalId?: LteLocalId;
  /** LTE timing advance. */
  lteTimingAdvance?: number;
  /** Signal power of the reference signal received, measured in dBm (decibel-milliwatts). */
  rsrp?: number;
  /** Signal quality of the reference Signal received, measured in decibels (dB). */
  rsrq?: number;
  /** Parameter that determines whether the LTE object is capable of supporting NR (new radio). */
  nrCapable?: boolean;
  /** LTE object for network measurement reports. */
  lteNmr?: LteNmrObj[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lteObjSchema: Schema<LteObj> = s.object<LteObj>(
  {
    mcc: s.int(),
    mnc: s.int(),
    eutranCid: s.int(),
    tac: s.optional(s.int()),
    lteLocalId: s.optional(s.lazy(() => lteLocalIdSchema)),
    lteTimingAdvance: s.optional(s.int()),
    rsrp: s.optional(s.int()),
    rsrq: s.optional(s.float64()),
    nrCapable: s.optional(s.boolean()),
    lteNmr: s.optional(s.array(s.lazy(() => lteNmrObjSchema))),
    _keysMap: {
      mcc: "Mcc",
      mnc: "Mnc",
      eutranCid: "EutranCid",
      tac: "Tac",
      lteLocalId: "LteLocalId",
      lteTimingAdvance: "LteTimingAdvance",
      rsrp: "Rsrp",
      rsrq: "Rsrq",
      nrCapable: "NrCapable",
      lteNmr: "LteNmr",
    },
  },
  { additionalProperties: s.json() },
);
