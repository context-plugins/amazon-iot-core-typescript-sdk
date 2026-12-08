import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { wcdmaLocalIdSchema, type WcdmaLocalId } from "./wcdma-local-id.js";
import { wcdmaNmrObjSchema, type WcdmaNmrObj } from "./wcdma-nmr-obj.js";

export type WcdmaObj = {
  /** Mobile Country Code. */
  mcc: number;
  /** Mobile Network Code. */
  mnc: number;
  /** Location Area Code. */
  lac?: number;
  /** UTRAN (UMTS Terrestrial Radio Access Network) Cell Global Identifier. */
  utranCid: number;
  wcdmaLocalId?: WcdmaLocalId;
  /** Received Signal Code Power (signal power) (dBm). */
  rscp?: number;
  /**
   * Path loss, or path attenuation, is the reduction in power density of an electromagnetic wave as
   * it propagates through space.
   */
  pathLoss?: number;
  /** WCDMA object for network measurement reports. */
  wcdmaNmr?: WcdmaNmrObj[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const wcdmaObjSchema: Schema<WcdmaObj> = s.object<WcdmaObj>(
  {
    mcc: s.int(),
    mnc: s.int(),
    lac: s.optional(s.int()),
    utranCid: s.int(),
    wcdmaLocalId: s.optional(s.lazy(() => wcdmaLocalIdSchema)),
    rscp: s.optional(s.int()),
    pathLoss: s.optional(s.int()),
    wcdmaNmr: s.optional(s.array(s.lazy(() => wcdmaNmrObjSchema))),
    _keysMap: {
      mcc: "Mcc",
      mnc: "Mnc",
      lac: "Lac",
      utranCid: "UtranCid",
      wcdmaLocalId: "WcdmaLocalId",
      rscp: "Rscp",
      pathLoss: "PathLoss",
      wcdmaNmr: "WcdmaNmr",
    },
  },
  { additionalProperties: s.json() },
);
