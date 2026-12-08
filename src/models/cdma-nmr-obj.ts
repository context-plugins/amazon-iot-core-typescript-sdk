import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CdmaNmrObj = {
  /** Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower. */
  pnOffset: number;
  /** CDMA channel information. */
  cdmaChannel: number;
  /** Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts). */
  pilotPower?: number;
  /** CDMA base station ID (BSID). */
  baseStationId?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cdmaNmrObjSchema: Schema<CdmaNmrObj> = s.object<CdmaNmrObj>(
  {
    pnOffset: s.int(),
    cdmaChannel: s.int(),
    pilotPower: s.optional(s.int()),
    baseStationId: s.optional(s.int()),
    _keysMap: {
      pnOffset: "PnOffset",
      cdmaChannel: "CdmaChannel",
      pilotPower: "PilotPower",
      baseStationId: "BaseStationId",
    },
  },
  { additionalProperties: s.json() },
);
