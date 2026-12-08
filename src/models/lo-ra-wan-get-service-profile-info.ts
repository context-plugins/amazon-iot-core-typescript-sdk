import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanGetServiceProfileInfo = {
  /** The ULRate value. */
  ulRate?: number;
  /** The ULBucketSize value. */
  ulBucketSize?: number;
  /** The ULRatePolicy value. */
  ulRatePolicy?: string;
  /** The DLRate value. */
  dlRate?: number;
  /** The DLBucketSize value. */
  dlBucketSize?: number;
  /** The DLRatePolicy value. */
  dlRatePolicy?: string;
  /** The AddGWMetaData value. */
  addGwMetadata?: boolean;
  /** The DevStatusReqFreq value. */
  devStatusReqFreq?: number;
  /** The ReportDevStatusBattery value. */
  reportDevStatusBattery?: boolean;
  /** The ReportDevStatusMargin value. */
  reportDevStatusMargin?: boolean;
  /** The DRMin value. */
  drMin?: number;
  /** The DRMax value. */
  drMax?: number;
  /** The ChannelMask value. */
  channelMask?: string;
  /** The PRAllowed value that describes whether passive roaming is allowed. */
  prAllowed?: boolean;
  /** The HRAllowed value that describes whether handover roaming is allowed. */
  hrAllowed?: boolean;
  /** The RAAllowed value that describes whether roaming activation is allowed. */
  raAllowed?: boolean;
  /** The NwkGeoLoc value. */
  nwkGeoLoc?: boolean;
  /** The TargetPER value. */
  targetPer?: number;
  /** The MinGwDiversity value. */
  minGwDiversity?: number;
  /** The Transmit Power Index minimum value. Default: 0 */
  txPowerIndexMin?: number;
  /** The Transmit Power Index maximum value. Default: 15 */
  txPowerIndexMax?: number;
  /** The minimum number of transmissions. Default: 0 */
  nbTransMin?: number;
  /** The maximum number of transmissions. Default: 3 */
  nbTransMax?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanGetServiceProfileInfoSchema: Schema<LoRaWanGetServiceProfileInfo> =
  s.object<LoRaWanGetServiceProfileInfo>(
    {
      ulRate: s.optional(s.int()),
      ulBucketSize: s.optional(s.int()),
      ulRatePolicy: s.optional(s.string()),
      dlRate: s.optional(s.int()),
      dlBucketSize: s.optional(s.int()),
      dlRatePolicy: s.optional(s.string()),
      addGwMetadata: s.optional(s.boolean()),
      devStatusReqFreq: s.optional(s.int()),
      reportDevStatusBattery: s.optional(s.boolean()),
      reportDevStatusMargin: s.optional(s.boolean()),
      drMin: s.optional(s.int()),
      drMax: s.optional(s.int()),
      channelMask: s.optional(s.string()),
      prAllowed: s.optional(s.boolean()),
      hrAllowed: s.optional(s.boolean()),
      raAllowed: s.optional(s.boolean()),
      nwkGeoLoc: s.optional(s.boolean()),
      targetPer: s.optional(s.int()),
      minGwDiversity: s.optional(s.int()),
      txPowerIndexMin: s.optional(s.int()),
      txPowerIndexMax: s.optional(s.int()),
      nbTransMin: s.optional(s.int()),
      nbTransMax: s.optional(s.int()),
      _keysMap: {
        ulRate: "UlRate",
        ulBucketSize: "UlBucketSize",
        ulRatePolicy: "UlRatePolicy",
        dlRate: "DlRate",
        dlBucketSize: "DlBucketSize",
        dlRatePolicy: "DlRatePolicy",
        addGwMetadata: "AddGwMetadata",
        devStatusReqFreq: "DevStatusReqFreq",
        reportDevStatusBattery: "ReportDevStatusBattery",
        reportDevStatusMargin: "ReportDevStatusMargin",
        drMin: "DrMin",
        drMax: "DrMax",
        channelMask: "ChannelMask",
        prAllowed: "PrAllowed",
        hrAllowed: "HrAllowed",
        raAllowed: "RaAllowed",
        nwkGeoLoc: "NwkGeoLoc",
        targetPer: "TargetPer",
        minGwDiversity: "MinGwDiversity",
        txPowerIndexMin: "TxPowerIndexMin",
        txPowerIndexMax: "TxPowerIndexMax",
        nbTransMin: "NbTransMin",
        nbTransMax: "NbTransMax",
      },
    },
    { additionalProperties: s.json() },
  );
