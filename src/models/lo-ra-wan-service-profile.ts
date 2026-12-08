import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoRaWanServiceProfile = {
  /** The AddGWMetaData value. */
  addGwMetadata?: boolean;
  /** The DrMin value. */
  drMin?: number;
  /** The DrMax value. */
  drMax?: number;
  /** The PRAllowed value that describes whether passive roaming is allowed. */
  prAllowed?: boolean;
  /** The RAAllowed value that describes whether roaming activation is allowed. */
  raAllowed?: boolean;
  /** The Transmit Power Index minimum. Default: 0 */
  txPowerIndexMin?: number;
  /** The Transmit Power Index maximum. Default: 15 */
  txPowerIndexMax?: number;
  /** The minimum number of transmissions. Default: 0 */
  nbTransMin?: number;
  /** The maximum number of transmissions. Default: 3 */
  nbTransMax?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loRaWanServiceProfileSchema: Schema<LoRaWanServiceProfile> = s.object<LoRaWanServiceProfile>(
  {
    addGwMetadata: s.optional(s.boolean()),
    drMin: s.optional(s.int()),
    drMax: s.optional(s.int()),
    prAllowed: s.optional(s.boolean()),
    raAllowed: s.optional(s.boolean()),
    txPowerIndexMin: s.optional(s.int()),
    txPowerIndexMax: s.optional(s.int()),
    nbTransMin: s.optional(s.int()),
    nbTransMax: s.optional(s.int()),
    _keysMap: {
      addGwMetadata: "AddGwMetadata",
      drMin: "DrMin",
      drMax: "DrMax",
      prAllowed: "PrAllowed",
      raAllowed: "RaAllowed",
      txPowerIndexMin: "TxPowerIndexMin",
      txPowerIndexMax: "TxPowerIndexMax",
      nbTransMin: "NbTransMin",
      nbTransMax: "NbTransMax",
    },
  },
  { additionalProperties: s.json() },
);
