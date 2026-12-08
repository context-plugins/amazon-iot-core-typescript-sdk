import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gsmLocalIdSchema, type GsmLocalId } from "./gsm-local-id.js";
import { gsmNmrObjSchema, type GsmNmrObj } from "./gsm-nmr-obj.js";

export type GsmObj = {
  /** Mobile Country Code. */
  mcc: number;
  /** Mobile Network Code. */
  mnc: number;
  /** Location area code. */
  lac: number;
  /** GERAN (GSM EDGE Radio Access Network) Cell Global Identifier. */
  geranCid: number;
  gsmLocalId?: GsmLocalId;
  /**
   * Timing advance value, which corresponds to the length of time a signal takes to reach the base
   * station from a mobile phone.
   */
  gsmTimingAdvance?: number;
  /** Rx level, which is the received signal power, measured in dBm (decibel-milliwatts). */
  rxLevel?: number;
  /** GSM object for network measurement reports. */
  gsmNmr?: GsmNmrObj[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gsmObjSchema: Schema<GsmObj> = s.object<GsmObj>(
  {
    mcc: s.int(),
    mnc: s.int(),
    lac: s.int(),
    geranCid: s.int(),
    gsmLocalId: s.optional(s.lazy(() => gsmLocalIdSchema)),
    gsmTimingAdvance: s.optional(s.int()),
    rxLevel: s.optional(s.int()),
    gsmNmr: s.optional(s.array(s.lazy(() => gsmNmrObjSchema))),
    _keysMap: {
      mcc: "Mcc",
      mnc: "Mnc",
      lac: "Lac",
      geranCid: "GeranCid",
      gsmLocalId: "GsmLocalId",
      gsmTimingAdvance: "GsmTimingAdvance",
      rxLevel: "RxLevel",
      gsmNmr: "GsmNmr",
    },
  },
  { additionalProperties: s.json() },
);
