import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { globalIdentitySchema, type GlobalIdentity } from "./global-identity.js";

export type GsmNmrObj = {
  /** GSM base station identity code (BSIC). */
  bsic: number;
  /** GSM broadcast control channel. */
  bcch: number;
  /** Rx level, which is the received signal power, measured in dBm (decibel-milliwatts). */
  rxLevel?: number;
  globalIdentity?: GlobalIdentity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gsmNmrObjSchema: Schema<GsmNmrObj> = s.object<GsmNmrObj>(
  {
    bsic: s.int(),
    bcch: s.int(),
    rxLevel: s.optional(s.int()),
    globalIdentity: s.optional(s.lazy(() => globalIdentitySchema)),
    _keysMap: {
      bsic: "Bsic",
      bcch: "Bcch",
      rxLevel: "RxLevel",
      globalIdentity: "GlobalIdentity",
    },
  },
  { additionalProperties: s.json() },
);
