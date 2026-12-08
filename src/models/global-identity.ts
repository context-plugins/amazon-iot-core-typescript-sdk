import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GlobalIdentity = {
  /** Location area code of the global identity. */
  lac: number;
  /** GERAN (GSM EDGE Radio Access Network) cell global identifier. */
  geranCid: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalIdentitySchema: Schema<GlobalIdentity> = s.object<GlobalIdentity>(
  {
    lac: s.int(),
    geranCid: s.int(),
    _keysMap: {
      lac: "Lac",
      geranCid: "GeranCid",
    },
  },
  { additionalProperties: s.json() },
);
