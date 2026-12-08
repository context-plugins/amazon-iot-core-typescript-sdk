import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KeyPair = {
  /** The public key. */
  publicKey?: string;
  /** The private key. */
  privateKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const keyPairSchema: Schema<KeyPair> = s.object<KeyPair>(
  {
    publicKey: s.optional(s.string()),
    privateKey: s.optional(s.string()),
    _keysMap: {
      publicKey: "PublicKey",
      privateKey: "PrivateKey",
    },
  },
  { additionalProperties: s.json() },
);
