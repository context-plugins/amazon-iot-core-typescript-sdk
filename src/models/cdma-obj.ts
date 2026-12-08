import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cdmaLocalIdSchema, type CdmaLocalId } from "./cdma-local-id.js";
import { cdmaNmrObjSchema, type CdmaNmrObj } from "./cdma-nmr-obj.js";

export type CdmaObj = {
  /** CDMA system ID (SID). */
  systemId: number;
  /** CDMA network ID (NID). */
  networkId: number;
  /** CDMA base station ID (BSID). */
  baseStationId: number;
  /** CDMA registration zone (RZ). */
  registrationZone?: number;
  cdmaLocalId?: CdmaLocalId;
  /** Transmit power level of the pilot signal, measured in dBm (decibel-milliwatts). */
  pilotPower?: number;
  /** CDMA base station latitude in degrees. */
  baseLat?: number;
  /** CDMA base station longitude in degrees. */
  baseLng?: number;
  /** CDMA network measurement reports. */
  cdmaNmr?: CdmaNmrObj[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cdmaObjSchema: Schema<CdmaObj> = s.object<CdmaObj>(
  {
    systemId: s.int(),
    networkId: s.int(),
    baseStationId: s.int(),
    registrationZone: s.optional(s.int()),
    cdmaLocalId: s.optional(s.lazy(() => cdmaLocalIdSchema)),
    pilotPower: s.optional(s.int()),
    baseLat: s.optional(s.float64()),
    baseLng: s.optional(s.float64()),
    cdmaNmr: s.optional(s.array(s.lazy(() => cdmaNmrObjSchema))),
    _keysMap: {
      systemId: "SystemId",
      networkId: "NetworkId",
      baseStationId: "BaseStationId",
      registrationZone: "RegistrationZone",
      cdmaLocalId: "CdmaLocalId",
      pilotPower: "PilotPower",
      baseLat: "BaseLat",
      baseLng: "BaseLng",
      cdmaNmr: "CdmaNmr",
    },
  },
  { additionalProperties: s.json() },
);
