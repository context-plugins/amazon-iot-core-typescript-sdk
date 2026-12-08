import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OtaaV10X = {
  /** The AppKey value. */
  appKey?: string;
  /** The AppEUI value. You specify this value when using LoRaWAN versions v1.0.2 or v1.0.3. */
  appEui?: string;
  /**
   * The JoinEUI value. You specify this value instead of the AppEUI when using LoRaWAN version
   * v1.0.4.
   */
  joinEui?: string;
  /** The GenAppKey value. */
  genAppKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const otaaV10XSchema: Schema<OtaaV10X> = s.object<OtaaV10X>(
  {
    appKey: s.optional(s.string()),
    appEui: s.optional(s.string()),
    joinEui: s.optional(s.string()),
    genAppKey: s.optional(s.string()),
    _keysMap: {
      appKey: "AppKey",
      appEui: "AppEui",
      joinEui: "JoinEui",
      genAppKey: "GenAppKey",
    },
  },
  { additionalProperties: s.json() },
);
