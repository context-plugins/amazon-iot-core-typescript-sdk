import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CdmaLocalId = {
  /** Pseudo-noise offset, which is a characteristic of the signal from a cell on a radio tower. */
  pnOffset: number;
  /** CDMA channel information. */
  cdmaChannel: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cdmaLocalIdSchema: Schema<CdmaLocalId> = s.object<CdmaLocalId>(
  {
    pnOffset: s.int(),
    cdmaChannel: s.int(),
    _keysMap: {
      pnOffset: "PnOffset",
      cdmaChannel: "CdmaChannel",
    },
  },
  { additionalProperties: s.json() },
);
