import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tdscdmaLocalIdSchema, type TdscdmaLocalId } from "./tdscdma-local-id.js";
import { tdscdmaNmrObjSchema, type TdscdmaNmrObj } from "./tdscdma-nmr-obj.js";

export type TdscdmaObj = {
  /** Mobile Country Code. */
  mcc: number;
  /** Mobile Network Code. */
  mnc: number;
  /** Location Area Code. */
  lac?: number;
  /** UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier. */
  utranCid: number;
  tdscdmaLocalId?: TdscdmaLocalId;
  /** TD-SCDMA Timing advance. */
  tdscdmaTimingAdvance?: number;
  /**
   * Signal power of the received signal (Received Signal Code Power), measured in
   * decibel-milliwatts (dBm).
   */
  rscp?: number;
  /**
   * Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as
   * it propagates through space.
   */
  pathLoss?: number;
  /** TD-SCDMA object for network measurement reports. */
  tdscdmaNmr?: TdscdmaNmrObj[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tdscdmaObjSchema: Schema<TdscdmaObj> = s.object<TdscdmaObj>(
  {
    mcc: s.int(),
    mnc: s.int(),
    lac: s.optional(s.int()),
    utranCid: s.int(),
    tdscdmaLocalId: s.optional(s.lazy(() => tdscdmaLocalIdSchema)),
    tdscdmaTimingAdvance: s.optional(s.int()),
    rscp: s.optional(s.int()),
    pathLoss: s.optional(s.int()),
    tdscdmaNmr: s.optional(s.array(s.lazy(() => tdscdmaNmrObjSchema))),
    _keysMap: {
      mcc: "Mcc",
      mnc: "Mnc",
      lac: "Lac",
      utranCid: "UtranCid",
      tdscdmaLocalId: "TdscdmaLocalId",
      tdscdmaTimingAdvance: "TdscdmaTimingAdvance",
      rscp: "Rscp",
      pathLoss: "PathLoss",
      tdscdmaNmr: "TdscdmaNmr",
    },
  },
  { additionalProperties: s.json() },
);
