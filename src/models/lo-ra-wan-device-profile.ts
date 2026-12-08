import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanDeviceProfile = {
  /** The SupportsClassB value. */
  supportsClassB?: boolean;
  /** The ClassBTimeout value. */
  classBTimeout?: number;
  /** The PingSlotPeriod value. */
  pingSlotPeriod?: number;
  /** The PingSlotDR value. */
  pingSlotDr?: number;
  /** The PingSlotFreq value. */
  pingSlotFreq?: number;
  /** The SupportsClassC value. */
  supportsClassC?: boolean;
  /** The ClassCTimeout value. */
  classCTimeout?: number;
  /** The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile. */
  macVersion?: string;
  /** The version of regional parameters. */
  regParamsRevision?: string;
  /** The RXDelay1 value. */
  rxDelay1?: number;
  /** The RXDROffset1 value. */
  rxDrOffset1?: number;
  /** The RXDataRate2 value. */
  rxDataRate2?: number;
  /** The RXFreq2 value. */
  rxFreq2?: number;
  /** The list of values that make up the FactoryPresetFreqs value. */
  factoryPresetFreqsList?: number[];
  /** The MaxEIRP value. */
  maxEirp?: number;
  /** The MaxDutyCycle value. It ranges from 0 to 15. */
  maxDutyCycle?: number;
  /** The frequency band (RFRegion) value. */
  rfRegion?: string;
  /** The SupportsJoin value. */
  supportsJoin?: boolean;
  /** The Supports32BitFCnt value. */
  supports32BitFCnt?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanDeviceProfileSchema: Schema<LoRaWanDeviceProfile> = s.object<LoRaWanDeviceProfile>(
  {
    supportsClassB: s.optional(s.boolean()),
    classBTimeout: s.optional(s.int()),
    pingSlotPeriod: s.optional(s.int()),
    pingSlotDr: s.optional(s.int()),
    pingSlotFreq: s.optional(s.int()),
    supportsClassC: s.optional(s.boolean()),
    classCTimeout: s.optional(s.int()),
    macVersion: s.optional(s.string()),
    regParamsRevision: s.optional(s.string()),
    rxDelay1: s.optional(s.int()),
    rxDrOffset1: s.optional(s.int()),
    rxDataRate2: s.optional(s.int()),
    rxFreq2: s.optional(s.int()),
    factoryPresetFreqsList: s.optional(s.array(s.int())),
    maxEirp: s.optional(s.int()),
    maxDutyCycle: s.optional(s.int()),
    rfRegion: s.optional(s.string()),
    supportsJoin: s.optional(s.boolean()),
    supports32BitFCnt: s.optional(s.boolean()),
    _keysMap: {
      supportsClassB: "SupportsClassB",
      classBTimeout: "ClassBTimeout",
      pingSlotPeriod: "PingSlotPeriod",
      pingSlotDr: "PingSlotDr",
      pingSlotFreq: "PingSlotFreq",
      supportsClassC: "SupportsClassC",
      classCTimeout: "ClassCTimeout",
      macVersion: "MacVersion",
      regParamsRevision: "RegParamsRevision",
      rxDelay1: "RxDelay1",
      rxDrOffset1: "RxDrOffset1",
      rxDataRate2: "RxDataRate2",
      rxFreq2: "RxFreq2",
      factoryPresetFreqsList: "FactoryPresetFreqsList",
      maxEirp: "MaxEirp",
      maxDutyCycle: "MaxDutyCycle",
      rfRegion: "RfRegion",
      supportsJoin: "SupportsJoin",
      supports32BitFCnt: "Supports32BitFCnt",
    },
  },
  { additionalProperties: s.json() },
);
