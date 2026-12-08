import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cdmaObjSchema, type CdmaObj } from "./cdma-obj.js";
import { gsmObjSchema, type GsmObj } from "./gsm-obj.js";
import { lteObjSchema, type LteObj } from "./lte-obj.js";
import { tdscdmaObjSchema, type TdscdmaObj } from "./tdscdma-obj.js";
import { wcdmaObjSchema, type WcdmaObj } from "./wcdma-obj.js";

export type CellTowers = {
  /** GSM object information. */
  gsm?: GsmObj[];
  /** WCDMA object information. */
  wcdma?: WcdmaObj[];
  /** TD-SCDMA object information. */
  tdscdma?: TdscdmaObj[];
  /** LTE object information. */
  lte?: LteObj[];
  /** CDMA object information. */
  cdma?: CdmaObj[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cellTowersSchema: Schema<CellTowers> = s.object<CellTowers>(
  {
    gsm: s.optional(s.array(s.lazy(() => gsmObjSchema))),
    wcdma: s.optional(s.array(s.lazy(() => wcdmaObjSchema))),
    tdscdma: s.optional(s.array(s.lazy(() => tdscdmaObjSchema))),
    lte: s.optional(s.array(s.lazy(() => lteObjSchema))),
    cdma: s.optional(s.array(s.lazy(() => cdmaObjSchema))),
    _keysMap: {
      gsm: "Gsm",
      wcdma: "Wcdma",
      tdscdma: "Tdscdma",
      lte: "Lte",
      cdma: "Cdma",
    },
  },
  { additionalProperties: s.json() },
);
