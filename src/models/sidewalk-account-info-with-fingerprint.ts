import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SidewalkAccountInfoWithFingerprint = {
  /** The Sidewalk Amazon ID. */
  amazonId?: string;
  /** The fingerprint of the Sidewalk application server private key. */
  fingerprint?: string;
  /** The Amazon Resource Name of the resource. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sidewalkAccountInfoWithFingerprintSchema: Schema<SidewalkAccountInfoWithFingerprint> =
  s.object<SidewalkAccountInfoWithFingerprint>(
    {
      amazonId: s.optional(s.string()),
      fingerprint: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        amazonId: "AmazonId",
        fingerprint: "Fingerprint",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
