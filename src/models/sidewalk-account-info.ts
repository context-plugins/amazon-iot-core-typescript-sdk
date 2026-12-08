import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SidewalkAccountInfo = {
  /** The Sidewalk Amazon ID. */
  amazonId?: string;
  /** The Sidewalk application server private key. */
  appServerPrivateKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkAccountInfoSchema: Schema<SidewalkAccountInfo> = s.object<SidewalkAccountInfo>(
  {
    amazonId: s.optional(s.string()),
    appServerPrivateKey: s.optional(s.string()),
    _keysMap: {
      amazonId: "AmazonId",
      appServerPrivateKey: "AppServerPrivateKey",
    },
  },
  { additionalProperties: s.json() },
);
