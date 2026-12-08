import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { beaconingSchema, type Beaconing } from "./beaconing.js";

export type LoRaWanGateway = {
  /** The gateway's EUI value. */
  gatewayEui?: string;
  /** The frequency band (RFRegion) value. */
  rfRegion?: string;
  joinEuiFilters?: string[][];
  netIdFilters?: string[];
  subBands?: number[];
  beaconing?: Beaconing;
  /** The MaxEIRP value. */
  maxEirp?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanGatewaySchema: Schema<LoRaWanGateway> = s.object<LoRaWanGateway>(
  {
    gatewayEui: s.optional(s.string()),
    rfRegion: s.optional(s.string()),
    joinEuiFilters: s.optional(s.array(s.array(s.string()))),
    netIdFilters: s.optional(s.array(s.string())),
    subBands: s.optional(s.array(s.int())),
    beaconing: s.optional(s.lazy(() => beaconingSchema)),
    maxEirp: s.optional(s.float64()),
    _keysMap: {
      gatewayEui: "GatewayEui",
      rfRegion: "RfRegion",
      joinEuiFilters: "JoinEuiFilters",
      netIdFilters: "NetIdFilters",
      subBands: "SubBands",
      beaconing: "Beaconing",
      maxEirp: "MaxEirp",
    },
  },
  { additionalProperties: s.json() },
);
